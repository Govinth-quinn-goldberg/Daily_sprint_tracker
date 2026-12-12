
import AsyncStorage from "@react-native-async-storage/async-storage";

const DIARY_KEY = "diary_entries";

// Save a new diary entry
export const saveEntry = async (entry) => {
  try {
    const existingEntries = await getEntries();

    const updatedEntries = [entry, ...existingEntries];

    await AsyncStorage.setItem(
      DIARY_KEY,
      JSON.stringify(updatedEntries)
    );

  } catch (error) {
    console.log("Error saving diary:", error);
  }
};

// Retrieve all diary entries
export const getEntries = async () => {
  try {
    const data = await AsyncStorage.getItem(DIARY_KEY);

    return data ? JSON.parse(data) : [];

  } catch (error) {
    console.log("Error retrieving diary:", error);
    return [];
  }
};
