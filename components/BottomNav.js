import React from "react";
import{View,Text,StyleSheet,TouchableOpacity}from "react-native";
import { Ionicons } from "@expo/vector-icons";
export default function BottomNav({onNavigate}){
    return(
        <View style={styles.container}>
            <TouchableOpacity>
                <Ionicons name="list" size={24} color="#aaa" />
            </TouchableOpacity>

            <TouchableOpacity onPress={()=>onNavigate("calendar")}>
                <Ionicons name="calendar-outline" size={24} color="#aaa" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.addButton}>
                <Ionicons name="add" size={30} color="#111" />
            </TouchableOpacity>

            <TouchableOpacity>
                <Ionicons name="stats-chart" size={24} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity>
                <Ionicons name="settings-outline" size={24} color="#aaa" />
            </TouchableOpacity>
        </View>
    );
}
const styles = StyleSheet.create({
  container: {
    height: 70,
    backgroundColor: "#1b1b1b",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius:25,
    marginTop:40
  },

  addButton: {
    backgroundColor: "#fff",
    width: 49,
    height: 49,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
});