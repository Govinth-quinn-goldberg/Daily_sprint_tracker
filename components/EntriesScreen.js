import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import BottomNav from "./BottomNav";
import TopNav from "./TopNav";
import { getEntries } from "./DiaryStorage";
import EntryDetailScreen from "./EntryDetailScreen";

export default function EntriesScreen({ onNavigate }) {
  const [entries, setEntries] = useState([]);
  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    const data = await getEntries();
    setEntries(data);
  };
  const [selectedEntry, setSelectedEntry] = useState(null);
  if (selectedEntry) {
  return (
    <EntryDetailScreen
      entry={selectedEntry}
      onNavigate={onNavigate}
    />
  );
}
  return (
   <ScrollView style={styles.content}> 
  
  {entries.length === 0 ? (
    <Text style={styles.emptyText}>
      No entries yet. Start writing your story.
    </Text>
  ) : (
    entries.map((entry) => (
      <TouchableOpacity key={entry.id}style={styles.entryCard}
        onPress={() => setSelectedEntry(entry)}>
        <Text style={styles.entryDate}>
          {new Date(entry.date).toDateString()}
        </Text>

        <Text style={styles.entryTitle}>
          {entry.mood}  {entry.title}
        </Text>

        <Text style={styles.entryContent} numberOfLines={2}>
          {entry.content}
        </Text>
      </TouchableOpacity>
    ))
  )}
</ScrollView>
  );
}

const styles = StyleSheet.create({
emptyText: {
  color: "#777",
  fontSize: 15,
  marginTop: 30,
},

entryCard: {
  backgroundColor: "#1b1b1b",
  padding: 18,
  borderRadius: 14,
  marginTop: 18,
},

entryDate: {
  color: "#888",
  fontSize: 13,
  marginBottom: 10,
},

entryTitle: {
  color: "#fff",
  fontSize: 19,
  fontWeight: "bold",
},

entryContent: {
  color: "#aaa",
  fontSize: 14,
  marginTop: 8,
  lineHeight: 21,
},
});
