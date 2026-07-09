"""
Core translation service.

Wraps `deep-translator` (Google Translate engine) for text translation
and `langdetect` for standalone language detection. All business logic
for talking to the underlying translation provider lives here so that
routes stay thin and testable.
"""

from deep_translator import GoogleTranslator
from deep_translator.exceptions import (
    LanguageNotSupportedException,
    NotValidPayload,
    TranslationNotFound,
)
from langdetect import detect_langs, LangDetectException

from config.settings import settings
from utils.exceptions import (
    EmptyTextError,
    TextTooLongError,
    InvalidLanguageError,
    TranslationServiceError,
    LanguageDetectionError,
)
from utils.language_data import is_supported_language


# langdetect codes that don't line up 1:1 with our Google-Translate-style
# codes get normalized here.
_LANGDETECT_TO_APP_CODE = {
    "zh-cn": "zh-CN",
    "zh-tw": "zh-TW",
}


def _validate_text(text: str) -> str:
    stripped = text.strip()
    if not stripped:
        raise EmptyTextError()
    if len(stripped) > settings.MAX_TEXT_LENGTH:
        raise TextTooLongError(settings.MAX_TEXT_LENGTH)
    return stripped


def _validate_language(code: str, allow_auto: bool = False) -> None:
    if code == "auto":
        if allow_auto:
            return
        raise InvalidLanguageError(code)
    if not is_supported_language(code):
        raise InvalidLanguageError(code)


def translate_text(text: str, source: str, target: str) -> dict:
    """
    Translate `text` from `source` to `target`.

    Returns a dict with the translated text and, when the source
    language was 'auto', the detected source language.
    """
    clean_text = _validate_text(text)
    _validate_language(source, allow_auto=True)
    _validate_language(target, allow_auto=False)

    detected_language = None

    try:
        if source == "auto":
            detected_language = detect_language(clean_text)

        translator = GoogleTranslator(source=source, target=target)
        result = translator.translate(clean_text)

        if result is None:
            raise TranslationServiceError("The translation provider returned an empty result.")

        return {
            "translated": result,
            "detected_language": detected_language,
        }

    except (LanguageNotSupportedException, NotValidPayload) as exc:
        raise InvalidLanguageError(str(exc)) from exc
    except TranslationNotFound as exc:
        raise TranslationServiceError(
            "No translation could be found for the given text."
        ) from exc
    except (EmptyTextError, TextTooLongError, InvalidLanguageError):
        raise
    except Exception as exc:  # noqa: BLE001
        raise TranslationServiceError(
            f"Translation failed unexpectedly: {str(exc)}"
        ) from exc


def detect_language(text: str) -> str:
    """
    Detect the most likely language of `text` and return its code
    normalized to the app's language code format.
    """
    clean_text = _validate_text(text)

    try:
        results = detect_langs(clean_text)
        if not results:
            raise LanguageDetectionError()

        best = results[0]
        code = best.lang
        return _LANGDETECT_TO_APP_CODE.get(code, code)

    except LangDetectException as exc:
        raise LanguageDetectionError(
            "Unable to detect language from the provided text."
        ) from exc


def detect_language_with_confidence(text: str) -> dict:
    """Detect language and return both the code and confidence score."""
    clean_text = _validate_text(text)

    try:
        results = detect_langs(clean_text)
        if not results:
            raise LanguageDetectionError()

        best = results[0]
        code = _LANGDETECT_TO_APP_CODE.get(best.lang, best.lang)
        return {"detected_language": code, "confidence": round(best.prob, 4)}

    except LangDetectException as exc:
        raise LanguageDetectionError(
            "Unable to detect language from the provided text."
        ) from exc
