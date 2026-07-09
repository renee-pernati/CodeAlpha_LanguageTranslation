"""
API routes for translation, language detection, and language listing.
"""

from fastapi import APIRouter

from schemas.translation import (
    TranslationRequest,
    TranslationResponse,
    DetectionRequest,
    DetectionResponse,
    LanguageItem,
    LanguagesResponse,
)
from services.translator_service import translate_text, detect_language_with_confidence
from utils.language_data import SUPPORTED_LANGUAGES

router = APIRouter()


@router.post("/translate", response_model=TranslationResponse, tags=["Translation"])
def translate(payload: TranslationRequest) -> TranslationResponse:
    """
    Translate the given text from a source language to a target language.

    If `source` is 'auto', the source language is automatically detected.
    """
    result = translate_text(
        text=payload.text,
        source=payload.source,
        target=payload.target,
    )

    return TranslationResponse(
        translated=result["translated"],
        source=payload.source,
        target=payload.target,
        detected_language=result["detected_language"],
        original_text=payload.text,
        character_count=len(payload.text),
    )


@router.post("/detect", response_model=DetectionResponse, tags=["Translation"])
def detect(payload: DetectionRequest) -> DetectionResponse:
    """Detect the language of the given text."""
    result = detect_language_with_confidence(payload.text)
    return DetectionResponse(**result)


@router.get("/languages", response_model=LanguagesResponse, tags=["Translation"])
def get_languages() -> LanguagesResponse:
    """Return the full list of supported languages."""
    languages = [
        LanguageItem(code=code, name=name)
        for code, name in SUPPORTED_LANGUAGES.items()
        if code != "auto"
    ]
    languages.sort(key=lambda item: item.name)

    return LanguagesResponse(count=len(languages), languages=languages)
