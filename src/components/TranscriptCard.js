import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import colors from "../styles/colors";
import globalStyles from "../styles/globalStyles";

export default function TranscriptCard({
  transcript,
  setTranscript,
}) {
  return (
    <View style={globalStyles.card}>
      <Text style={styles.heading}>📝 Transcript</Text>

      <TextInput
        style={styles.input}
        placeholder="Your speech will appear here..."
        placeholderTextColor="#9CA3AF"
        multiline
        value={transcript}
        onChangeText={setTranscript}
      />

      <Text style={styles.note}>
        You can edit the transcript before generating your schedule.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 15,
  },

  input: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    color: colors.text,
    textAlignVertical: "top",
    backgroundColor: "#FAFAFA",
  },

  note: {
    marginTop: 10,
    color: colors.subtitle,
    fontSize: 13,
  },
});