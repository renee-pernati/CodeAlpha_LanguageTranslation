/**
 * Thin wrappers around the browser's native Web Speech API.
 * No external dependency required — gracefully degrades when unsupported.
 */

type SpeechRecognitionResultHandler = (transcript: string, isFinal: boolean) => void;
type SpeechRecognitionErrorHandler = (message: string) => void;

interface SpeechRecognitionAlternative {
  transcript: string;
}

interface SpeechRecognitionResultItem {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResultItem;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEventLike {
  error?: string;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  const w = window as unknown as Record<string, unknown>;
  const ctor =
    (w.SpeechRecognition as (new () => SpeechRecognitionLike) | undefined) ||
    (w.webkitSpeechRecognition as (new () => SpeechRecognitionLike) | undefined);
  return ctor ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/**
 * Starts a speech-to-text session bound to a language code.
 * Returns a `stop` function the caller should invoke to end listening.
 */
export function startSpeechRecognition(
  languageCode: string,
  onResult: SpeechRecognitionResultHandler,
  onError: SpeechRecognitionErrorHandler,
  onEnd: () => void
): { stop: () => void } | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    onError("Speech recognition isn't supported in this browser.");
    return null;
  }

  const recognition = new Ctor();
  recognition.lang = languageCode === "auto" ? "en-US" : languageCode;
  recognition.continuous = false;
  recognition.interimResults = true;

  recognition.onresult = (event: SpeechRecognitionEventLike) => {
    let transcript = "";
    let isFinal = false;
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
      if (event.results[i].isFinal) isFinal = true;
    }
    onResult(transcript, isFinal);
  };

  recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
    onError(event?.error ? `Speech recognition error: ${event.error}` : "Speech recognition failed.");
  };

  recognition.onend = () => onEnd();

  recognition.start();

  return { stop: () => recognition.stop() };
}

/** Speak `text` aloud using the browser's speech synthesis engine. */
export function speakText(text: string, languageCode: string): void {
  if (!isSpeechSynthesisSupported() || !text.trim()) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageCode === "auto" ? "en-US" : languageCode;
  utterance.rate = 0.98;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}
