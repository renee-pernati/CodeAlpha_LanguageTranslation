"""
LinguaFlow AI — Backend Entrypoint

A FastAPI service that powers the LinguaFlow AI translation platform,
exposing endpoints for text translation, language detection, and the
list of supported languages.

Run locally:
    uvicorn main:app --reload --host 0.0.0.0 --port 8000
"""

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from config.settings import settings
from routes.translate import router as translate_router
from utils.exceptions import LinguaFlowException

app = FastAPI(
    title=settings.APP_NAME,
    description=settings.APP_DESCRIPTION,
    version=settings.APP_VERSION,
    debug=settings.DEBUG,
)

# ---------------------------------------------------------------------------
# CORS
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------
app.include_router(translate_router, prefix="/api", tags=["Translation"])


@app.get("/", tags=["Health"])
def root() -> dict:
    """Root health-check endpoint."""
    return {
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "online",
    }


@app.get("/api/health", tags=["Health"])
def health() -> dict:
    """Health-check endpoint used by uptime monitors and deploy platforms."""
    return {"status": "healthy"}


# ---------------------------------------------------------------------------
# Global error handling
# ---------------------------------------------------------------------------
@app.exception_handler(LinguaFlowException)
async def linguaflow_exception_handler(request: Request, exc: LinguaFlowException) -> JSONResponse:
    """Convert domain exceptions into consistent JSON error responses."""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": True,
            "message": exc.message,
            "status_code": exc.status_code,
        },
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    """Catch-all handler so the API never leaks raw stack traces."""
    return JSONResponse(
        status_code=500,
        content={
            "error": True,
            "message": "An unexpected server error occurred. Please try again.",
            "status_code": 500,
        },
    )
