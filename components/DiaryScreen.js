
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { saveEntry } from "./DiaryStorage";
import TopNav from "./TopNav";
import BottomNav from "./BottomNav";
import * as ImagePicker from "expo-image-picker";

export default function DiaryScreen({ onNavigate }) {
  const today = new Date();
  const [mood, setMood] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [photos, setPhotos] = useState([]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      setPhotos(prev => [...prev, ...result.assets]);
    }
  };
  const handleSave = async () => {
  if (!title.trim() || !content.trim()) {
    alert("Please enter a title and some content.");
    return;
  }

  const newEntry = {
    id: Date.now().toString(),
    date: today.toISOString(),
    title: title,
    mood: mood,
    content: content,
    photos: photos.map(photo => photo.uri),
  };

  await saveEntry(newEntry);

  setTitle("");
  setContent("");
  setMood("");
  setPhotos([]);

  alert("Diary entry saved!");
};

  return (
    <View style={styles.container}>
        <TopNav activeScreen="diary" onNavigate={onNavigate}/>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Today's Thoughts.</Text>

        <Text style={styles.date}>
          {today.toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </Text>

        <View style={styles.titleRow}>

  <TextInput
    style={styles.input}
    placeholder="Give this entry a title..."
    placeholderTextColor="#666"
    value={title}
    onChangeText={setTitle}
  />

  <View style={styles.moodBox}>
    {["😄", "🙂", "😐", "🙁", "😠"].map((emoji) => (
      <TouchableOpacity
        key={emoji}
        onPress={() => setMood(emoji)}
        style={[
          styles.moodOption,
          mood === emoji && styles.selectedMood,
        ]}
      >
        <Text style={styles.moodEmoji}>{emoji}</Text>
      </TouchableOpacity>
    ))}
  </View>

</View>

        <TextInput
          style={styles.diaryInput}
          placeholder="Start writing your story..."
          placeholderTextColor="#666"
          multiline
          textAlignVertical="top"
          value={content}
          onChangeText={setContent}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={pickImage}
        >
          <Text style={styles.addPhotos}>＋ Add Photos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton}onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Entry</Text>
        </TouchableOpacity>
        <View style={styles.photoContainer}>
          {photos.map((photo, index) => (
            <Image
              key={index}
              source={{ uri: photo.uri }}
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

  scrollArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
  },

  date: {
    color: "#888888",
    fontSize: 14,
    marginTop: 18,
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#333333",
    paddingBottom: 24,
  },

  input: {
    backgroundColor: "#1b1b1b",
    color: "#ffffff",
    fontSize: 18,
    marginTop: 16,
    paddingHorizontal: 15,
    paddingVertical: 17,
    borderRadius: 12,
  },

  diaryInput: {
    backgroundColor: "#1b1b1b",
    color: "#ffffff",
    fontSize: 16,
    marginTop: 16,
    minHeight: 215,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingTop: 18,
    textAlignVertical: "top",
    lineHeight: 26,
  },

  addButton: {
    alignSelf: "flex-start",
    backgroundColor: "transparent",
    paddingVertical: 12,
    marginTop: 5,
  },

  addPhotos: {
    color: "#aaaaaa",
    fontSize: 15,
  },

  photoContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 15,
    marginBottom: 20,
  },

  photo: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },
  titleRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 8,
  marginTop: 16,
},

input: {
  flex: 1,
  minWidth: 0,
  backgroundColor: "#1b1b1b",
  color: "#fff",
  fontSize: 16,
  paddingHorizontal: 12,
  paddingVertical: 17,
  borderRadius: 12,
},

moodBox: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#1b1b1b",
  borderRadius: 12,
  paddingHorizontal: 5,
  height: 58,
},

moodOption: {
  padding: 3,
  borderRadius: 8,
},

selectedMood: {
  backgroundColor: "#444",
},

moodEmoji: {
  fontSize: 19,
},
saveButton: {
  backgroundColor: "#ffffff",
  padding: 17,
  borderRadius: 12,
  alignItems: "center",
  marginTop: 20,
  marginBottom: 25,
},

saveButtonText: {
  color: "#101010",
  fontSize: 16,
  fontWeight: "bold",
},
});
