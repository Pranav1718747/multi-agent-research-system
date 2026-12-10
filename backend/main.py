import asyncio
import json
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from backend.pipeline import run_research_pipeline

app = FastAPI(title="Multi-Agent Research System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://multi-agent-research-system-two.vercel.app",
        "https://multi-agent-research-system-henna.vercel.app",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ResearchRequest(BaseModel):
    topic: str


@app.post("/research")
def research(request: ResearchRequest):
    topic = request.topic.strip()
    if not topic:
        raise HTTPException(status_code=400, detail="Research topic cannot be empty.")

    try:
        state = run_research_pipeline(topic)
        return {
            "topic": topic,
            "report": state.get("report", ""),
            "feedback": state.get("feedback", ""),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/research/stream")
async def research_stream(topic: str = Query(..., min_length=1)):
    cleaned_topic = topic.strip()
    if not cleaned_topic:
        raise HTTPException(status_code=400, detail="Research topic cannot be empty.")

    queue: asyncio.Queue = asyncio.Queue()
    loop = asyncio.get_running_loop()

    def on_progress(event: dict):
        loop.call_soon_threadsafe(queue.put_nowait, event)

    async def run_pipeline():
        try:
            state = await asyncio.to_thread(
                run_research_pipeline, cleaned_topic, on_progress
            )
            await queue.put(
                {
                    "type": "result",
                    "topic": cleaned_topic,
                    "report": state.get("report", ""),
                    "feedback": state.get("feedback", ""),
                }
            )
        except Exception as e:
            await queue.put({"type": "error", "detail": str(e)})
        finally:
            await queue.put(None)

    async def event_generator():
        task = asyncio.create_task(run_pipeline())
        try:
            while True:
                event = await queue.get()
                if event is None:
                    break
                yield f"data: {json.dumps(event)}\n\n"
        finally:
            if not task.done():
                task.cancel()

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        },
    )
