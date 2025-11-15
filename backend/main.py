from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

from scrapers.matweb_scraper import MatWebScraper

app = FastAPI(
    title="Material Properties Scraper API",
    description="API for scraping material properties from engineering databases",
    version="1.0.0"
)

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MaterialRequest(BaseModel):
    query: str
    max_results: Optional[int] = 10

class MaterialProperty(BaseModel):
    name: str
    value: str
    unit: Optional[str] = None

class Material(BaseModel):
    name: str
    category: Optional[str] = None
    source: str
    url: str
    properties: List[MaterialProperty]

class SearchResponse(BaseModel):
    query: str
    results: List[Material]
    total_found: int

@app.get("/")
async def root():
    return {
        "message": "Material Properties Scraper API",
        "version": "1.0.0",
        "endpoints": {
            "/search": "POST - Search for materials",
            "/health": "GET - Health check"
        }
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Material Scraper API"}

@app.post("/search", response_model=SearchResponse)
async def search_materials(request: MaterialRequest):
    """
    Search for materials based on user query.

    The query can be a material type (e.g., "steel", "aluminum"),
    application (e.g., "subsea pipe"), or specific material properties.
    """
    try:
        scraper = MatWebScraper()
        results = await scraper.search(request.query, max_results=request.max_results)

        return SearchResponse(
            query=request.query,
            results=results,
            total_found=len(results)
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error scraping materials: {str(e)}"
        )

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
