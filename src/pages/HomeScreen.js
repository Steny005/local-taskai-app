import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
} from "react-native";
import ScheduleList from "../components/ScheduleList";
import Header from "../components/Header";
import RecorderCard from "../components/RecorderCard";
import TranscriptCard from "../components/TranscriptCard";
import ScheduleButton from "../components/ScheduleButton";
import useRecorder from "../hooks/useRecorder";
import styles from "../styles/globalStyles";
import { parseTranscriptToTasks } from '../services/geminiService';
import { saveTasks, loadTasks } from '../services/storageServices';

export default function HomeScreen() {
  const [tasks, setTasks] = useState([]);
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const {
    isRecording,
    transcript: voiceTranscript,
    startRecording,
    stopRecording,
  } = useRecorder();

  // Push voice text into the box only when new speech comes in — typing edits transcript
  // directly and never touches voiceTranscript, so it won't get overwritten
  useEffect(() => {
    if (voiceTranscript) {
      setTranscript(voiceTranscript);
    }
  }, [voiceTranscript]);

  useEffect(() => {
    (async () => {
      const savedTasks = await loadTasks();
      setTasks(savedTasks);
    })();
  }, []);

  const handleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  // ...rest of file (handleGenerateSchedule, JSX) stays exactly as you have it

  const handleGenerateSchedule = async () => {
    if (!transcript.trim()) {
      setErrorMessage("Type or say something first.");
      return;
    }

    try {
      setLoading(true);
      setErrorMessage(null);
      const parsedTasks = await parseTranscriptToTasks(transcript);

      const newTasks = parsedTasks.map((t, i) => ({
        id: i + 1,
        time: t.time,
        title: t.title,
        priority: t.priority,
        status: "Pending",
      }));

      setTasks(newTasks);
      await saveTasks(newTasks);
    } catch (err) {
      console.error("Failed to parse tasks:", err);
      setErrorMessage("Couldn't generate your schedule. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header />

        <RecorderCard isRecording={isRecording} onPress={handleRecording} />

        <TranscriptCard
          transcript={transcript}
          setTranscript={setTranscript}
        />

        <ScheduleButton
          onPress={handleGenerateSchedule}
          disabled={loading}
          loading={loading}
        />

        {errorMessage && (
          <Text style={{ color: "#d33", marginTop: 8, marginHorizontal: 4 }}>
            {errorMessage}
          </Text>
        )}

        <ScheduleList tasks={tasks} />
      </ScrollView>
    </SafeAreaView>
  );
}