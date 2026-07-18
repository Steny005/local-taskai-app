import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../styles/colors";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TakAI</Text>
      <Text style={styles.subtitle}>
        AI Voice Task Assistant
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.text,
  },

  subtitle: {
    marginTop: 5,
    fontSize: 16,
    color: colors.subtitle,
  },
});