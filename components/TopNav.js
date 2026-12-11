
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function TopNav({ activeScreen, onNavigate }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.tab}
        onPress={() => onNavigate("entries")}
      >
        <Text style={[
          styles.text,
          activeScreen === "entries" && styles.activeText
        ]}>
          Entries
        </Text>

        {activeScreen === "entries" && <View style={styles.activeLine} />}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tab}
        onPress={() => onNavigate("diary")}
      >
        <Text style={[
          styles.text,
          activeScreen === "diary" && styles.activeText
        ]}>
          Diary
        </Text>

        {activeScreen === "diary" && <View style={styles.activeLine} />}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#333",
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
  },

  text: {
    color: "#777",
    fontSize: 16,
    fontWeight: "500",
  },

  activeText: {
    color: "#fff",
    fontWeight: "bold",
  },

  activeLine: {
    height: 3,
    width: "65%",
    backgroundColor: "#fff",
    borderRadius: 5,
    position: "absolute",
    bottom: 0,
  },
});
