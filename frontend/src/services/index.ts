export { default as apiClient, ApiClientError } from "./apiClient";
export { translateText, detectLanguage, fetchSupportedLanguages } from "./translationService";
export {
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  startSpeechRecognition,
  speakText,
  stopSpeaking,
} from "./speechService";
export {
  getStoredTheme,
  setStoredTheme,
  getHistory,
  saveHistory,
  addHistoryEntry,
  removeHistoryEntry,
  toggleFavoriteEntry,
  clearHistory,
  getRecentLanguages,
  addRecentLanguage,
} from "./storageService";
