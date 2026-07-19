import React from "react";
import { View, Text } from "react-native";
import ScheduleCard from "./ScheduleCard";


export default function ScheduleList({ tasks }) {
  return (
    <View style={{ marginTop: 10 }}>
      <Text
        style={{
          fontSize: 22,
          fontWeight: "700",
          marginBottom: 15,
        }}
      >
        Today's Schedule
      </Text>

      {tasks.length === 0 ? (
        <Text style={{ color: "gray" }}>
          No tasks generated yet.
        </Text>
      ) : (
        tasks.map((task) => (
          <ScheduleCard
            key={task.id}
            task={task}
          />
        ))
      )}
    </View>
  );
}