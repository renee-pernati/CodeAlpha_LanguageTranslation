"""
Pydantic schemas for request validation and response serialization.
"""

from pydantic import BaseModel, Field, field_validator


class TranslationRequest(BaseModel):
    """Payload for a translation request."""

    text: str = Field(..., min_length=1, description="Text to translate")
    source: str = Field(default="auto", description="Source language code, or 'auto'")
    target: str = Field(..., description="Target language code")

    @field_validator("text")
    @classmethod
    def text_must_not_be_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Text to translate cannot be empty.")
        return value

    class Config:
        json_schema_extra = {
            "example": {
                "text": "Hello, how are you?",
                "source": "en",
                "target": "fr",
            }
        }


class TranslationResponse(BaseModel):
    """Response payload for a successful translation."""

    translated: str
    source: str
    target: str
    detected_language: str | None = None
    original_text: str
    character_count: int

    class Config:
        json_schema_extra = {
            "example": {
                "translated": "Bonjour, comment ça va ?",
                "source": "en",
                "target": "fr",
                "detected_language": None,
                "original_text": "Hello, how are you?",
                "character_count": 19,
            }
        }


class DetectionRequest(BaseModel):
    """Payload for a language detection request."""

    text: str = Field(..., min_length=1, description="Text to detect the language of")

    @field_validator("text")
    @classmethod
    def text_must_not_be_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Text cannot be empty.")
        return value


class DetectionResponse(BaseModel):
    """Response payload for a language detection request."""

    detected_language: str
    confidence: float | None = None


class LanguageItem(BaseModel):
    """A single supported language entry."""

    code: str
    name: str


class LanguagesResponse(BaseModel):
    """Response payload listing all supported languages."""

    count: int
    languages: list[LanguageItem]


class ErrorResponse(BaseModel):
    """Standard error response shape."""

    error: bool = True
    message: str
    status_code: int
