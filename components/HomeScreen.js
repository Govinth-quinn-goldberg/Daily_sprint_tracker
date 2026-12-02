import { useFonts } from "expo-font";
import React from "react";
import { View, Text, StyleSheet, StatusBar } from "react-native";

export default function HomeScreen() {
    const[fontload]=useFonts({
        Dune:require("../assets/Dune_Rise.ttf")
    });
    if(!fontload){
        return null;
    }
    return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.greeting}>Hello,
            <Text style={styles.subtitle}>
                <Text style={styles.rias}> RIAS </Text> 
                    Wishes You A Happy Hunt!
                </Text>
        </Text>
        <Text style={styles.names}>Govinth V Quintin!</Text>
        
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#090A0D",
    padding: 25,
    textTransform:"capitalize",
  },

  header: {
    marginTop: 55,
    alignItems: "flex-start",
  },

  greeting: {
    fontSize: 28,
    fontFamily:"Dune",
    color: "rgb(177, 175, 175)",
    fontSize:15,
    fontFamily:"Dune",
    textShadowColor:"#ffffff",
    textShadowOffset:{width:0,height:0},
    textShadowRadius:15,
  },
  names: {
    marginTop:11,
    color: "#7d7a7a",
    fontSize:15,
    fontFamily:"Dune",
    textShadowColor:"rgb(255, 255, 255)",
    textShadowOffset:{width:0,height:0},
    textShadowRadius:9.5,
  },
  rias:{
    fontFamily:"Dune",
    color: "#999999",
    fontSize: 5,
  },
  subtitle: {
    fontFamily:"Dune",
    color: "#999999",
    fontSize:5,
    textShadowColor:"rgb(255, 255, 255)",
    textShadowOffset:{width:0,height:0},
    textShadowRadius:2.5,
  },
});
