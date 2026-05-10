"""
Seyam Infotech — FastAPI Backend
Run with:  uvicorn main:app --reload --port 8000
"""

import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.contact import router as contact_router

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s — %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Seyam Infotech API starting up…")
    yield
    logger.info("Seyam Infotech API shutting down.")


app = FastAPI(
    title="Seyam Infotech API",
    description="Backend API for Seyam Infotech ERP website — handles demo requests and lead capture.",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS — allow the Next.js dev server and production domain
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://seyaminfotech.com",
        "https://www.seyaminfotech.com",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(contact_router)


@app.get("/", tags=["health"])
async def root():
    return {"status": "ok", "service": "Seyam Infotech API", "version": "1.0.0"}


@app.get("/health", tags=["health"])
async def health():
    return {"status": "healthy"}
