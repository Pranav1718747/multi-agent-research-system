from langchain.tools import tool
import requests
from bs4 import BeautifulSoup
from tavily import TavilyClient
from dotenv import load_dotenv
import os
load_dotenv()
tavily=TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))

@tool
def web_search(query : str) -> str:
    """Search the web for a query using Tavily and return formatted results."""
    result=tavily.search(query=query,max_result=5)
    out=[]
    for r in result['results']:
        out.append(
            f"""Title : {r['title']}
            url : {r['url']}
            Content : {r['content'][:300]}
            \n"""
        )
    return "\n----------\n".join(out)

@tool
def scrape_url(url: str) -> str:
    """Fetch and extract readable text content from a webpage URL."""
    try:
        headers = {
            "User-Agent": (
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/120.0.0.0 Safari/537.36"
            )
        }
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()

        soup = BeautifulSoup(response.text, "html.parser")
        for tag in soup(["script","style","nav","footer"]):
            tag.decompose()

        return soup.get_text(separator=" ", strip=True)[:3000]
    except Exception as e:
        return f"Error scraping {url}: {e}"

