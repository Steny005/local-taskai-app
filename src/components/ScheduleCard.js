import React from "react";
import { View, Text } from "react-native";

export default function ScheduleCard({ task }) {
  return (
    <View
      style={{
        backgroundColor: "#f5f5f5",
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "600" }}>
        {task.title}
      </Text>
      <Text style={{ color: "#555", marginTop: 2 }}>
        {task.time ? task.time : "No time set"}
      </Text>
      <Text style={{ color: "#888", marginTop: 2 }}>
        Priority: {task.priority}
      </Text>
      <Text style={{ color: "#aaa", marginTop: 2, fontSize: 12 }}>
        {task.status}
      </Text>
    </View>
  );
}