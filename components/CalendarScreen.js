import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import BottomNav from "../components/BottomNav";
export default function CalendarScreen() {
  return (
    <View style={styles.container}>
        <View style={styles.dateCard}>
            <Text style={styles.day}>11</Text>
            <Text style={styles.month}>December 2026</Text>
            <Text style={styles.time}>10:55 AM</Text>
        </View>
        <BottomNav/>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
    justifyContent: "center",
    alignItems: "center",
  },
  dateCard: {
  backgroundColor: "#1b1b1b",
  paddingVertical: 40,
  width:260,
  paddingHorizontal: 60,
  borderRadius: 20,
  alignItems: "center",
},
day: {
  color: "#ffffff",
  fontSize: 64,
  fontWeight: "bold",
},
month: {
  color: "#aaaaaa",
  fontSize: 18,
  marginTop: 5,
},
time: {
  color: "#777777",
  fontSize: 15,
  marginTop: 12,
},
});