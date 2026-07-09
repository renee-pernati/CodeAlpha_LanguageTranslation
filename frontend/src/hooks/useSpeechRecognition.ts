import { useCallback, useRef, useState } from "react";
import toast from "react-hot-toast";
import { startSpeechRecognition, isSpeechRecognitionSupported } from "@/services";

export function useSpeechRecognition(onTranscript: (text: string) => void) {
  const [isListening, setIsListening] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  const startListening = useCallback(
    (languageCode: string) => {
      if (!isSpeechRecognitionSupported()) {
        toast.error("Speech recognition isn't supported in this browser.");
        return;
      }

      const session = startSpeechRecognition(
        languageCode,
        (transcript) => onTranscript(transcript),
        (message) => {
          toast.error(message);
          setIsListening(false);
        },
        () => setIsListening(false)
      );

      if (session) {
        stopRef.current = session.stop;
        setIsListening(true);
      }
    },
    [onTranscript]
  );

  const stopListening = useCallback(() => {
    stopRef.current?.();
    setIsListening(false);
  }, []);

  const toggleListening = useCallback(
    (languageCode: string) => {
      if (isListening) {
        stopListening();
      } else {
        startListening(languageCode);
      }
    },
    [isListening, startListening, stopListening]
  );

  return { isListening, startListening, stopListening, toggleListening };
}
