import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function RecorderCard() {
  return (
    <LinearGradient
      colors={["#6C63FF", "#8B5CF6"]}
      style={styles.card}
    >
      <TouchableOpacity style={styles.mic}>
        <Ionicons
          name="mic"
          size={48}
          color="#6C63FF"
        />
      </TouchableOpacity>

      <Text style={styles.title}>
        Tap to Start Recording
      </Text>

      <Text style={styles.subtitle}>
        Speak naturally and TakAI will convert
        your voice into tasks.
      </Text>

      <View style={styles.wave}>
        {[...Array(15)].map((_, i) => (
          <View
            key={i}
            style={[
              styles.bar,
              {
                height:
                  10 +
                  Math.random() * 35,
              },
            ]}
          />
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 30,
    paddingVertical: 35,
    alignItems: "center",
    marginBottom: 25,
  },

  mic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#fff",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 20,

    elevation: 8,
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },

  subtitle: {
    color: "#E5E7EB",
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 30,
    lineHeight: 22,
  },

  wave: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 30,
    height: 50,
  },

  bar: {
    width: 5,
    backgroundColor: "white",
    marginHorizontal: 2,
    borderRadius: 5,
  },
});