"""
Application configuration settings.

Loads environment variables and exposes a single `settings` object
used throughout the backend for consistent configuration access.
"""

import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    """Central configuration for the LinguaFlow AI backend."""

    APP_NAME: str = "LinguaFlow AI"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = (
        "LinguaFlow AI — a premium AI-powered language translation API "
        "supporting 100+ languages."
    )

    # Server
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))
    DEBUG: bool = os.getenv("DEBUG", "False").lower() == "true"

    # CORS
    ALLOWED_ORIGINS: list[str] = [
        origin.strip()
        for origin in os.getenv(
            "ALLOWED_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173",
        ).split(",")
        if origin.strip()
    ]

    # Translation limits
    MAX_TEXT_LENGTH: int = int(os.getenv("MAX_TEXT_LENGTH", "5000"))


settings = Settings()
