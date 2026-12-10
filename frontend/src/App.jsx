import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { streamResearch } from "./api/research";
import AgentProgress from "./components/AgentProgress";
import LandingHero from "./components/LandingHero";
import { DEMO_RESEARCHES } from "./data/demoResearches";
import {
  deleteHistoryItem,
  loadHistory,
  saveHistoryItem,
} from "./utils/historyStorage";
import "./App.css";

const INITIAL_STATUSES = {
  research: "pending",
  reader: "pending",
  writer: "pending",
  critic: "pending",
};

const COMPLETED_STATUSES = {
  research: "completed",
  reader: "completed",
  writer: "completed",
  critic: "completed",
};

function parseCriticFeedback(feedback) {
  if (!feedback) return null;

  const scoreMatch = feedback.match(/Score:\s*(.+)/i);
  const strengthsMatch = feedback.match(
    /Strengths:\s*([\s\S]*?)(?=Areas to Improve:|One[- ]line verdict:|$)/i
  );
  const improveMatch = feedback.match(
    /Areas to Improve:\s*([\s\S]*?)(?=One[- ]line verdict:|$)/i
  );
  const verdictMatch = feedback.match(/One[- ]line verdict:\s*([\s\S]*)/i);

  const parseBullets = (block) =>
    block
      ? block
          .split("\n")
          .map((line) => line.replace(/^[-*]\s*/, "").trim())
          .filter(Boolean)
      : [];

  const rawScore = scoreMatch ? scoreMatch[1].trim() : "";
  const numericMatch = rawScore.match(/(\d+(?:\.\d+)?)\s*\/\s*10/);
  const scorePercent = numericMatch
    ? Math.min(100, Math.max(0, (parseFloat(numericMatch[1]) / 10) * 100))
    : 0;

  return {
    score: rawScore,
    scorePercent,
    strengths: parseBullets(strengthsMatch?.[1]),
    improvements: parseBullets(improveMatch?.[1]),
    verdict: verdictMatch ? verdictMatch[1].trim() : "",
  };
}

const DocIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

export default function App() {
  const [topic, setTopic] = useState("");
  const [submittedTopic, setSubmittedTopic] = useState("");
  const [agentStatuses, setAgentStatuses] = useState(INITIAL_STATUSES);
  const [result, setResult] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState(() => loadHistory());
  const [historyQuery, setHistoryQuery] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const closeStreamRef = useRef(null);

  useEffect(() => {
    return () => {
      if (closeStreamRef.current) {
        closeStreamRef.current();
      }
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = () => setOpenMenuId(null);
    if (openMenuId) {
      window.addEventListener("click", handleOutsideClick);
      return () => window.removeEventListener("click", handleOutsideClick);
    }
  }, [openMenuId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = topic.trim();
    if (!trimmed || loading) return;

    if (closeStreamRef.current) {
      closeStreamRef.current();
    }

    setSubmittedTopic(trimmed);
    setActiveId(null);
    setLoading(true);
    setError("");
    setResult(null);
    setAgentStatuses({ ...INITIAL_STATUSES });

    closeStreamRef.current = streamResearch(trimmed, {
      onEvent: (event) => {
        if (event.type === "agent_start") {
          setAgentStatuses((prev) => ({
            ...prev,
            [event.agent]: "running",
          }));
        } else if (event.type === "agent_complete") {
          setAgentStatuses((prev) => ({
            ...prev,
            [event.agent]: "completed",
          }));
        } else if (event.type === "result") {
          const newItem = {
            id: `res-${Date.now()}`,
            topic: event.topic,
            report: event.report,
            feedback: event.feedback,
            createdAt: new Date().toISOString(),
            isDemo: false,
          };
          setHistory(saveHistoryItem(newItem));
          setActiveId(newItem.id);
          setResult(newItem);
          setLoading(false);
          closeStreamRef.current = null;
        } else if (event.type === "error") {
          setError(event.detail || "Research pipeline failed.");
          setLoading(false);
          closeStreamRef.current = null;
        }
      },
      onError: (message) => {
        setError(message);
        setLoading(false);
        closeStreamRef.current = null;
      },
    });
  };

  const handleReset = () => {
    if (closeStreamRef.current) {
      closeStreamRef.current();
      closeStreamRef.current = null;
    }
    setTopic("");
    setSubmittedTopic("");
    setActiveId(null);
    setAgentStatuses({ ...INITIAL_STATUSES });
    setResult(null);
    setLoading(false);
    setError("");
  };

  const handleSelectDemo = (demo) => {
    if (closeStreamRef.current) {
      closeStreamRef.current();
      closeStreamRef.current = null;
    }
    setLoading(false);
    setError("");
    setSubmittedTopic(demo.topic);
    setActiveId(demo.id);
    setAgentStatuses({ ...COMPLETED_STATUSES });
    setResult(demo);
  };

  const handleSelectHistory = (item) => {
    if (closeStreamRef.current) {
      closeStreamRef.current();
      closeStreamRef.current = null;
    }
    setLoading(false);
    setError("");
    setSubmittedTopic(item.topic);
    setActiveId(item.id);
    setAgentStatuses({ ...COMPLETED_STATUSES });
    setResult(item);
  };

  const handleDeleteHistory = (e, item) => {
    e.stopPropagation();
    setOpenMenuId(null);
    const confirmed = window.confirm(
      `Delete research "${item.topic}"? This cannot be undone.`
    );
    if (!confirmed) return;

    const updated = deleteHistoryItem(item.id);
    setHistory(updated);
    if (activeId === item.id) {
      handleReset();
    }
  };

  const filteredHistory = history.filter((item) =>
    item.topic.toLowerCase().includes(historyQuery.trim().toLowerCase())
  );

  const critic = result ? parseCriticFeedback(result.feedback) : null;
  const showWorkspace = !loading && !result;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <div className="brand-logo" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </div>
            <span className="brand-name">Research System</span>
          </div>

          <button className="new-research-btn" onClick={handleReset}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>New Research</span>
          </button>
        </div>

        <div className="sidebar-scroll">
          {/* DEMO RESEARCHES */}
          <div className="sidebar-section">
            <span className="sidebar-section-label">DEMO RESEARCHES</span>
            <ul className="sidebar-list">
              {DEMO_RESEARCHES.map((demo) => (
                <li key={demo.id}>
                  <button
                    type="button"
                    className={`sidebar-item ${
                      activeId === demo.id ? "sidebar-item--active" : ""
                    }`}
                    onClick={() => handleSelectDemo(demo)}
                    title={demo.topic}
                  >
                    <span className="sidebar-item-icon">
                      <DocIcon />
                    </span>
                    <span className="sidebar-item-title">{demo.topic}</span>
                    <span className="demo-badge">DEMO</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-divider" />

          {/* RECENT RESEARCH */}
          <div className="sidebar-section">
            <span className="sidebar-section-label">RECENT RESEARCH</span>
            {history.length > 0 && (
              <input
                type="text"
                className="history-search-input"
                placeholder="Search history..."
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
                aria-label="Search recent research"
              />
            )}

            {filteredHistory.length === 0 ? (
              <p className="sidebar-empty">
                {history.length === 0
                  ? "No completed research yet."
                  : "No matching results."}
              </p>
            ) : (
              <ul className="sidebar-list">
                {filteredHistory.map((item) => (
                  <li key={item.id} className="sidebar-history-row">
                    <button
                      type="button"
                      className={`sidebar-item ${
                        activeId === item.id ? "sidebar-item--active" : ""
                      }`}
                      onClick={() => handleSelectHistory(item)}
                      title={item.topic}
                    >
                      <span className="sidebar-item-icon">
                        <DocIcon />
                      </span>
                      <span className="sidebar-item-title">{item.topic}</span>
                    </button>

                    <button
                      type="button"
                      className="item-menu-btn"
                      aria-label="Research options"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenuId(openMenuId === item.id ? null : item.id);
                      }}
                    >
                      ⋯
                    </button>

                    {openMenuId === item.id && (
                      <div
                        className="item-context-menu"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          className="context-delete-btn"
                          onClick={(e) => handleDeleteHistory(e, item)}
                        >
                          Delete research
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </aside>

      <main className="main-workspace">
        {showWorkspace ? (
          <LandingHero
            topic={topic}
            onTopicChange={setTopic}
            onSubmit={handleSubmit}
            error={error}
          />
        ) : (
          <div className="workspace-inner">
            <header className="research-header">
              <div className="research-header-top">
                <span className="section-eyebrow">Research Topic</span>
                {result?.isDemo && (
                  <span className="sample-data-badge">DEMO / SAMPLE DATA</span>
                )}
              </div>
              <h1 className="research-topic-title">
                {result ? result.topic : submittedTopic}
              </h1>
            </header>

            <AgentProgress statuses={agentStatuses} />

            {error && <div className="error-banner">{error}</div>}

            {result && (
              <>
                <article className="report-document">
                  <span className="section-eyebrow">Generated Research Report</span>
                  <div className="markdown-document">
                    <ReactMarkdown>{result.report}</ReactMarkdown>
                  </div>
                </article>

                <section className="critic-section">
                  <div className="critic-top-row">
                    <div>
                      <span className="section-eyebrow">Quality Review</span>
                      <h2 className="critic-title">Critic Evaluation</h2>
                    </div>

                    {critic?.score && (
                      <div className="score-pill">
                        <div className="score-bar-track">
                          <div
                            className="score-bar-fill"
                            style={{ width: `${critic.scorePercent}%` }}
                          />
                        </div>
                        <span className="score-text">{critic.score}</span>
                      </div>
                    )}
                  </div>

                  {critic &&
                  (critic.strengths.length > 0 ||
                    critic.improvements.length > 0 ||
                    critic.verdict) ? (
                    <>
                      <div className="critic-columns">
                        {critic.strengths.length > 0 && (
                          <div className="critic-panel">
                            <span className="section-eyebrow">Strengths</span>
                            <ul>
                              {critic.strengths.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {critic.improvements.length > 0 && (
                          <div className="critic-panel">
                            <span className="section-eyebrow">Areas to Improve</span>
                            <ul>
                              {critic.improvements.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {critic.verdict && (
                        <div className="verdict-banner">
                          <span className="section-eyebrow">One-line Verdict</span>
                          <p>{critic.verdict}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="markdown-document">
                      <ReactMarkdown>{result.feedback}</ReactMarkdown>
                    </div>
                  )}
                </section>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
