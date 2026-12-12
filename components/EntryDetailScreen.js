
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";

import TopNav from "./TopNav";
import BottomNav from "./BottomNav";

export default function EntryDetailScreen({ onNavigate, entry }) {
  return (
    <View style={styles.container}>

      <TopNav
        activeScreen="entries"
        onNavigate={onNavigate}
      />

      <ScrollView style={styles.content}>

        <Text style={styles.date}>
          {new Date(entry.date).toDateString()}
        </Text>

        <Text style={styles.title}>
          {entry.title}
        </Text>

        <Text style={styles.mood}>
          {entry.mood || "No mood selected"}
        </Text>

        <Text style={styles.diaryText}>
          {entry.content}
        </Text>

        <View style={styles.photoContainer}>
          {entry.photos?.map((uri, index) => (
            <Image
              key={index}
              source={{ uri }}
              style={styles.photo}
            />
          ))}
        </View>

      </ScrollView>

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

  date: {
    color: "#888",
    fontSize: 14,
    marginTop: 20,
  },

  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 15,
  },

  mood: {
    fontSize: 25,
    marginTop: 15,
  },

  diaryText: {
    color: "#ccc",
    fontSize: 16,
    lineHeight: 27,
    marginTop: 25,
  },

  photoContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 25,
    marginBottom: 25,
  },

  photo: {
    width: 140,
    height: 140,
    borderRadius: 12,
  },
});
