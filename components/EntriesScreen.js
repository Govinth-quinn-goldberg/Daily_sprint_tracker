
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import BottomNav from "./BottomNav";
import TopNav from "./TopNav";

export default function EntriesScreen({ onNavigate }) {
  return (
    <View style={styles.container}>

      <TopNav
        activeScreen="entries"
        onNavigate={onNavigate}
      />

      <View style={styles.content}>
        <Text style={styles.title}>Your Entries</Text>
      </View>

      <BottomNav onNavigate={onNavigate} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
    paddingHorizontal: 22,
    paddingTop: 55,
  },

  content: {
    flex: 1,
  },

  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },
});
