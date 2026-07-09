"""
Custom exception types used across the LinguaFlow AI backend.

Keeping exceptions centralized allows consistent error responses
and easier maintenance as the API grows.
"""


class LinguaFlowException(Exception):
    """Base exception for all LinguaFlow AI application errors."""

    def __init__(self, message: str, status_code: int = 400):
        self.message = message
        self.status_code = status_code
        super().__init__(self.message)


class EmptyTextError(LinguaFlowException):
    """Raised when the text to translate is empty or whitespace only."""

    def __init__(self):
        super().__init__("Text to translate cannot be empty.", status_code=422)


class TextTooLongError(LinguaFlowException):
    """Raised when the input text exceeds the maximum allowed length."""

    def __init__(self, max_length: int):
        super().__init__(
            f"Text exceeds the maximum allowed length of {max_length} characters.",
            status_code=422,
        )


class InvalidLanguageError(LinguaFlowException):
    """Raised when a source or target language code is not supported."""

    def __init__(self, language_code: str):
        super().__init__(
            f"Language code '{language_code}' is not supported.",
            status_code=422,
        )


class TranslationServiceError(LinguaFlowException):
    """Raised when the underlying translation provider fails."""

    def __init__(self, detail: str = "Translation service is currently unavailable."):
        super().__init__(detail, status_code=502)


class LanguageDetectionError(LinguaFlowException):
    """Raised when automatic language detection fails."""

    def __init__(self, detail: str = "Could not automatically detect the language."):
        super().__init__(detail, status_code=422)
