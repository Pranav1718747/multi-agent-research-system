# Multi-Agent Research System

A full-stack Multi-Agent AI Research System built with **LangChain**, **FastAPI**, and **React**. Given any research topic, four specialized agents collaborate sequentially—searching the web, reading primary sources, synthesizing a structured Markdown report, and critically evaluating the output—with real-time execution progress streamed to the UI via Server-Sent Events (SSE).

## Problem Statement

Single-prompt LLM queries often produce shallow, unverified, or poorly structured summaries. By decomposing research into specialized roles—discovery, extraction, synthesis, and critique—this system grounds reports in live web sources and provides transparent quality evaluation.

## Key Features

- **4-Agent Sequential Pipeline**: Automated collaboration between Research, Reader, Writer, and Critic agents.
- **Real-Time Agent Tracking (SSE)**: Live status updates (`Pending` → `Running` → `Completed`) streamed from FastAPI to React via `EventSource`.
- **Structured Markdown Reports**: Clean document-style rendering with headings, key findings, conclusions, and source links.
- **Automated Critic Evaluation**: Generates a score out of 10, strengths, areas to improve, and a one-line verdict.
- **Demo Researches & Local History**: Includes 3 built-in demo reports for instant exploration plus `localStorage`-backed history with search and delete.

## Multi-Agent Architecture

```mermaid
flowchart TD
    UI[React Frontend] -->|GET /research/stream SSE| API[FastAPI Backend]
    API -->|Invokes| Pipe[LangChain Pipeline]
    Pipe --> R[Research Agent]
    R -->|web_search via Tavily| R
    R -->|Search Results| Re[Reader Agent]
    Re -->|scrape_url via BeautifulSoup| Re
    Re -->|Extracted Content| W[Writer Agent]
    W -->|Structured Markdown Report| C[Critic Agent]
    C -->|Evaluation & Score| API
    API -->|SSE Events & Final Result| UI
```

### Agent Responsibilities

1. **Research Agent**: Uses `web_search` (Tavily) to discover recent, relevant sources for the given topic.
2. **Reader Agent**: Selects the most relevant URL from the search results and extracts full page text using `scrape_url` (`requests` + `BeautifulSoup`).
3. **Writer Agent**: Synthesizes the search results and scraped content into a structured Markdown report (Introduction, Key Findings, Conclusion, Sources).
4. **Critic Agent**: Reviews the generated report and outputs a Score (`/10`), Strengths, Areas to Improve, and a One-line Verdict.

## Technology Stack

- **AI & Orchestration**: LangChain, `langchain-openai`, Tavily Search API, BeautifulSoup4
- **Backend**: Python, FastAPI, Uvicorn, Server-Sent Events (SSE)
- **Frontend**: React 19, Vite, `react-markdown`, CSS3 (Geist Sans & Geist Mono)

## Project Structure

```text
multi-agent-research-system/
├── backend/
│   ├── __init__.py
│   ├── main.py             # FastAPI server (POST /research, GET /research/stream)
│   ├── agents.py           # Search/Reader agents and Writer/Critic chains
│   ├── pipeline.py         # Sequential multi-agent orchestration + progress callbacks
│   ├── tools.py            # web_search (Tavily) and scrape_url (BeautifulSoup)
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       ├── api/research.js
│       ├── components/
│       │   ├── AgentProgress.jsx
│       │   └── LandingHero.jsx
│       ├── data/demoResearches.js
│       ├── utils/historyStorage.js
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
├── docs/
│   └── screenshots/
├── .env.example
├── .gitignore
└── README.md
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Pranav1718747/multi-agent-research-system.git
cd multi-agent-research-system
```

### 2. Environment Variables

Copy `.env.example` to `.env` in the project root and add your API keys:

```bash
cp .env.example .env
```

```env
OPENROUTER_API_KEY=your_openrouter_api_key
TAVILY_API_KEY=your_tavily_api_key
```

### 3. Backend (FastAPI)

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

### 4. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open `http://127.0.0.1:5173` in your browser.

## Screenshots

Screenshots can be placed in `docs/screenshots/` (e.g., landing page, live agent progress, generated report, critic evaluation, and research history).

## Future Improvements

- Export generated reports as Markdown or PDF.
- Configurable model selection from the UI.
- Support for multi-URL deep scraping in the Reader Agent.
