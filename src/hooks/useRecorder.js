import { useState, useRef } from "react";
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";

export default function useRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const finalizedTextRef = useRef("");

  useSpeechRecognitionEvent("start", () => {
    setIsRecording(true);
    finalizedTextRef.current = "";
    setTranscript("");
  });

  useSpeechRecognitionEvent("end", () => {
    setIsRecording(false);
    // Lock in whatever was last finalized
    setTranscript(finalizedTextRef.current.trim());
  });

  useSpeechRecognitionEvent("result", (event) => {
    const result = event.results[0];
    if (!result?.transcript) return;

    if (event.isFinal) {
      // This chunk is done — permanently add it
      finalizedTextRef.current = (finalizedTextRef.current + " " + result.transcript).trim();
      setTranscript(finalizedTextRef.current);
    } else {
      // Still-speaking chunk — show it live, but don't lock it in yet
      setTranscript((finalizedTextRef.current + " " + result.transcript).trim());
    }
  });

  useSpeechRecognitionEvent("error", (event) => {
    console.error("Speech recognition error:", event.error, event.message);
    setIsRecording(false);
  });

  const startRecording = async () => {
    const permission = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    if (!permission.granted) {
      console.warn("Microphone/speech permission not granted");
      return;
    }

    ExpoSpeechRecognitionModule.start({
      lang: "en-US",
      interimResults: true,
      continuous: true,
    });
  };

  const stopRecording = () => {
    ExpoSpeechRecognitionModule.stop();
  };

  return {
    isRecording,
    transcript,
    startRecording,
    stopRecording,
  };
}