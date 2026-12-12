
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function AlarmSetupScreen({ initialTime, onSave, onCancel }) {
  const [time, setTime] = useState(
    initialTime ? new Date(initialTime) : new Date()
  );

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel}>
          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Set Alarm</Text>

        <TouchableOpacity onPress={() => onSave(time.toISOString())}>
          <Text style={styles.save}>Save</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>ALARM TIME</Text>

        <Text style={styles.time}>
          {formatTime(time)}
        </Text>

        <View style={styles.pickerContainer}>
          <DateTimePicker
            value={time}
            mode="time"
            display="spinner"
            onChange={(event, selectedTime) => {
              if (selectedTime) {
                setTime(selectedTime);
              }
            }}
            themeVariant="dark"
            textColor="#FFFFFF"
          />
        </View>

        <Text style={styles.note}>
          Your alarm will repeat every day.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },

  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#303030",
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginTop:12,
  },

  cancel: {
    color: "#999999",
    fontSize: 15,
    marginTop:12,
  },

  save: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginTop:12
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  label: {
    color: "#888888",
    fontSize: 12,
    letterSpacing: 3,
  },

  time: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "600",
    marginTop: 15,
  },

  pickerContainer: {
    marginTop: 30,
    backgroundColor: "#191919",
    borderRadius: 20,
    padding: 10,
    width: "100%",
  },

  note: {
    color: "#777777",
    marginTop: 25,
    fontSize: 13,
  },
});
