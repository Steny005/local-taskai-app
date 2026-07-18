import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import ScheduleList from "../components/ScheduleList";
import Header from "../components/Header";
import RecorderCard from "../components/RecorderCard";
import TranscriptCard from "../components/TranscriptCard";
import ScheduleButton from "../components/ScheduleButton";

import styles from "../styles/globalStyles";

export default function HomeScreen() {
const [tasks, setTasks] = useState([]);
  const [transcript, setTranscript] = useState("");

  
const handleGenerateSchedule = () => {
  if (transcript.trim() === "") {
    Alert.alert(
      "Transcript Empty",
      "Please record or enter some text first."
    );
    return;
  }

  // Dummy data for UI testing
  setTasks([
    {
      id: 1,
      time: "10:00 AM",
      title: "Call Alex",
      status: "Pending",
    },
    {
      id: 2,
      time: "05:00 PM",
      title: "Finish Seminar Slides",
      status: "Pending",
    },
  ]);
};


  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        <Header />

        <RecorderCard />

        <TranscriptCard
          transcript={transcript}
          setTranscript={setTranscript}
        />

        <ScheduleButton
          onPress={handleGenerateSchedule}
          disabled={false}
        />
        <ScheduleList tasks={tasks} />
      </ScrollView>
    </SafeAreaView>
  );
}