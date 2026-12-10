from typing import Callable, Optional
from backend.agents import build_reader_agent,build_search_agent,writer_chain,critic_chain

def run_research_pipeline(topic: str, on_progress: Optional[Callable[[dict], None]] = None) -> dict:
    def emit(event: dict):
        if on_progress:
            on_progress(event)

    state={}
    emit({"type": "agent_start", "agent": "research"})
    search_agent=build_search_agent()
    search_result=search_agent.invoke({"messages" :[("user",f"find recent relaible and detailed information about : {topic} ")]})

    state["search_results"]=search_result["messages"][-1].content
    emit({"type": "agent_complete", "agent": "research"})

    emit({"type": "agent_start", "agent": "reader"})
    reader_agent=build_reader_agent()
    
   
    reader_result=reader_agent.invoke({
        "messages": [("user",
            f"Based on the following search results about '{topic}', "
            f"pick the most relevant URL and scrape it for deeper content.\n\n"
            f"Search Results:\n{state['search_results'][:800]}"
        )]
    })
    
    state["scraped_content"]=reader_result["messages"][-1].content
    emit({"type": "agent_complete", "agent": "reader"})

    research_combined=(
        f"Search Results:\n{state['search_results']}\n\n"
        f"Scraped Content:\n{state['scraped_content']}"
    )

    emit({"type": "agent_start", "agent": "writer"})
    state["report"]=writer_chain.invoke({
        "topic" : topic,
        "research" : research_combined
    })
    emit({"type": "agent_complete", "agent": "writer"})

    #critic_report

    emit({"type": "agent_start", "agent": "critic"})
    state["feedback"]=critic_chain.invoke({
        "report":state["report"]
    })
    emit({"type": "agent_complete", "agent": "critic"})

    return state

if __name__ == "__main__":
    topic=input("Enter the topic you want to research about : ")
    state=run_research_pipeline(topic)
    
    print()

    
    