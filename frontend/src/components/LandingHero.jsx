const SUGGESTED_TOPICS = [
  {
    label: "AI & Technology",
    prompt: "Latest breakthroughs in multi-agent AI systems and autonomous reasoning",
  },
  {
    label: "Market Research",
    prompt: "Global electric vehicle market trends and competitive landscape in 2026",
  },
  {
    label: "Science & Innovation",
    prompt: "Recent advancements in solid-state batteries and clean energy storage",
  },
  {
    label: "Business & Industry",
    prompt: "How enterprise SaaS companies are adopting AI workflows for productivity",
  },
];

const ECOSYSTEM_AGENTS = [
  {
    name: "Research Agent",
    desc: "Discovers relevant information.",
    accent: "blue",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    name: "Reader Agent",
    desc: "Extracts useful source content.",
    accent: "purple",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    name: "Writer Agent",
    desc: "Creates structured research reports.",
    accent: "emerald",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    name: "Critic Agent",
    desc: "Evaluates report quality.",
    accent: "blue",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const CAPABILITIES = [
  {
    title: "Deep Research",
    description: "Discover relevant information from external sources.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    title: "Intelligent Synthesis",
    description: "Transform gathered information into structured reports.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    title: "Critical Evaluation",
    description: "Review generated reports and identify areas for improvement.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export default function LandingHero({
  topic,
  onTopicChange,
  onSubmit,
  error,
}) {
  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="ai-orb-visual" aria-hidden="true">
          <div className="orb-ring orb-ring--outer" />
          <div className="orb-ring orb-ring--inner" />
          <div className="orb-core">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
          </div>
        </div>

        <span className="hero-eyebrow">MULTI-AGENT INTELLIGENCE</span>
        <h1 className="hero-heading">Research beyond the obvious.</h1>
        <p className="hero-description">
          Turn complex questions into structured, insightful research reports.
        </p>

        <form className="search-form hero-search-form" onSubmit={onSubmit}>
          <input
            type="text"
            className="search-input"
            placeholder="Ask a research question or enter a topic..."
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
          />
          <button
            type="submit"
            className="submit-btn submit-btn--accent"
            disabled={!topic.trim()}
          >
            Research
          </button>
        </form>

        {error && <div className="error-banner">{error}</div>}

        {/* Suggested Research Topics */}
        <div className="suggestion-chips" aria-label="Suggested Research Topics">
          {SUGGESTED_TOPICS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="suggestion-chip"
              onClick={() => onTopicChange(item.prompt)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Agent Ecosystem Visualization */}
      <section className="ecosystem-section" aria-label="Agent Architecture">
        <span className="section-eyebrow">AGENT ECOSYSTEM</span>
        <div className="ecosystem-track">
          {ECOSYSTEM_AGENTS.map((agent, index) => (
            <div key={agent.name} className="ecosystem-item-group">
              <div className={`ecosystem-card ecosystem-card--${agent.accent}`}>
                <div className="ecosystem-icon">{agent.icon}</div>
                <div className="ecosystem-text">
                  <h3>{agent.name}</h3>
                  <p>{agent.desc}</p>
                </div>
              </div>
              {index < ECOSYSTEM_AGENTS.length - 1 && (
                <div className="ecosystem-connector" aria-hidden="true">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Capability Cards */}
      <section className="capabilities-section" aria-label="Capabilities">
        <div className="capabilities-grid">
          {CAPABILITIES.map((cap) => (
            <div key={cap.title} className="capability-card">
              <div className="capability-icon">{cap.icon}</div>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Information Strip */}
      <footer className="landing-footer">
        <span>4 Specialized Agents</span>
        <span className="footer-dot" aria-hidden="true">•</span>
        <span>LangChain Powered</span>
        <span className="footer-dot" aria-hidden="true">•</span>
        <span>Research Pipeline Ready</span>
      </footer>
    </div>
  );
}
