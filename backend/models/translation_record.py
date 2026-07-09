"""
Domain model for a single translation record.

LinguaFlow AI persists translation history and favorites on the client
(so no user data ever touches the server), but this model documents the
shape of a translation event and is available for any future server-side
persistence layer (e.g. adding a database).
"""

from dataclasses import dataclass, field
from datetime import datetime, timezone


@dataclass
class TranslationRecord:
    """Represents a single translation event."""

    original_text: str
    translated_text: str
    source_language: str
    target_language: str
    detected_language: str | None = None
    created_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))

    def to_dict(self) -> dict:
        return {
            "original_text": self.original_text,
            "translated_text": self.translated_text,
            "source_language": self.source_language,
            "target_language": self.target_language,
            "detected_language": self.detected_language,
            "created_at": self.created_at.isoformat(),
        }
