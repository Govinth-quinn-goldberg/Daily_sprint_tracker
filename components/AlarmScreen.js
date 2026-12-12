import BottomNav from "./BottomNav";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";

export default function AlarmScreen({
  alarmTime,
  onAddAlarm,
  onDismissAlarm,
  onNavigate,
}) {
  const [keyword, setKeyword] = useState("");

  const formattedTime = alarmTime
    ? new Date(alarmTime).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    : null;

  const handleEnter = () => {
    if (!keyword.trim()) {
      Alert.alert("Enter keyword", "Please type your keyword.");
      return;
    }

    if (onDismissAlarm) {
      onDismissAlarm(keyword.trim());
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>Alarm</Text>

        <TouchableOpacity onPress={onAddAlarm}>
          <Text style={styles.plus}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Alarm Content */}
      {alarmTime && (
        <View style={styles.content}>
          <View style={styles.clockCircle}>
            <Text style={styles.time}>{formattedTime}</Text>
            <Text style={styles.clockLabel}>ALARM</Text>
          </View>

          <Text style={styles.instruction}>
            Enter your keyword to stop the alarm
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Type your keyword..."
            placeholderTextColor="#777"
            value={keyword}
            onChangeText={setKeyword}
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={handleEnter}
          />

          <TouchableOpacity
            style={styles.enterButton}
            onPress={handleEnter}
          >
            <Text style={styles.enterText}>ENTER</Text>
          </TouchableOpacity>
          <BottomNav onNavigate={onNavigate} />
        </View>
      )}
    </SafeAreaView>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },

  header: {
    height: 60,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#292929",
  },

  heading: {
    fontSize: 23,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  plus: {
    fontSize: 32,
    color: "#FFFFFF",
    fontWeight: "300",
  },

  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  clockCircle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#191919",
    borderWidth: 2,
    borderColor: "#383838",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 45,
  },

  time: {
    fontSize: 40,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  clockLabel: {
    fontSize: 12,
    letterSpacing: 3,
    color: "#888888",
    marginTop: 8,
  },

  instruction: {
    fontSize: 14,
    color: "#AAAAAA",
    marginBottom: 18,
    textAlign: "center",
  },

  input: {
    width: "100%",
    height: 55,
    backgroundColor: "#202020",
    borderRadius: 12,
    paddingHorizontal: 18,
    fontSize: 15,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#353535",
  },

  enterButton: {
    width: "100%",
    height: 52,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
  },

  enterText: {
    color: "#111111",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 1,
  },
});
