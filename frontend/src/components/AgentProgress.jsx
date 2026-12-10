const AGENTS = [
  {
    key: "research",
    name: "Research Agent",
    description: "Searching for relevant information.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    key: "reader",
    name: "Reader Agent",
    description: "Reading and extracting relevant information from sources.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    key: "writer",
    name: "Writer Agent",
    description: "Generating the research report.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    key: "critic",
    name: "Critic Agent",
    description: "Evaluating the generated research report.",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function AgentProgress({ statuses }) {
  const activeAgent = AGENTS.find((a) => statuses[a.key] === "running");

  return (
    <section className="pipeline-section" aria-label="Agent Execution Pipeline">
      <div className="pipeline-track">
        {AGENTS.map((agent, index) => {
          const state = statuses[agent.key] || "pending";
          const isCompleted = state === "completed";
          const isRunning = state === "running";

          return (
            <div key={agent.key} className="pipeline-node-group">
              <div className={`pipeline-node pipeline-node--${state}`}>
                <div className="node-icon-box">
                  {isCompleted ? <CheckIcon /> : agent.icon}
                </div>
                <div className="node-content">
                  <span className="node-name">{agent.name}</span>
                  <span className="node-status">
                    {isRunning && <span className="status-pulse" />}
                    {isRunning
                      ? "Running"
                      : isCompleted
                        ? "Completed"
                        : "Pending"}
                  </span>
                </div>
              </div>

              {index < AGENTS.length - 1 && (
                <div
                  className={`pipeline-connector ${
                    isCompleted ? "pipeline-connector--completed" : ""
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {activeAgent && (
        <div className="active-agent-bar">
          <span className="status-pulse" />
          <span>
            <strong>{activeAgent.name}</strong> — {activeAgent.description}
          </span>
        </div>
      )}
    </section>
  );
}
