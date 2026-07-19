import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function RecorderCard({ isRecording, onPress }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isRecording) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.15,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isRecording]);

  return (
    <LinearGradient
      colors={["#6C63FF", "#8B5CF6"]}
      style={styles.card}
    >
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <Animated.View
          style={[
            styles.mic,
            isRecording && styles.micActive,
            { transform: [{ scale: pulseAnim }] },
          ]}
        >
          <Ionicons
            name={isRecording ? "mic" : "mic-outline"}
            size={48}
            color="#6C63FF"
          />
        </Animated.View>
      </TouchableOpacity>

      <Text style={styles.title}>
        {isRecording
          ? "Listening..."
          : "Press the mic to start recording"}
      </Text>

      <Text style={styles.subtitle}>
        Speak naturally and TaskAI will convert
        your voice into tasks.
      </Text>

      {isRecording && (
        <View style={styles.wave}>
          {[...Array(15)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.bar,
                {
                  height: 10 + Math.random() * 35,
                },
              ]}
            />
          ))}
        </View>
      )}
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

  micActive: {
    backgroundColor: "#F3F0FF",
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