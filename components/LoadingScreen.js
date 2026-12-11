import { useFonts } from "expo-font";
import React, { useEffect, useRef } from "react";
import { View, Text, Animated, StyleSheet, useWindowDimensions } from "react-native";

export default function LoadingScreen() {
  const zoom = useRef(new Animated.Value(1)).current;
  const fade = useRef(
    "YOUR DAILY SPRINT".split("").map(() => new Animated.Value(0))
  ).current;

  const { width, height } = useWindowDimensions();
  const title = "YOUR PERSONAL DIARY";

  useEffect(() => {
    Animated.timing(zoom, {
      toValue: 1.25,
      duration: 2700,
      useNativeDriver: true,
    }).start();

    Animated.stagger(
      100,
      fade.map(letter =>
        Animated.timing(letter, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        })
      )
    ).start();
  }, []);
  const [fontload]=useFonts({
    Dune:require("../assets/Dune_Rise.ttf")
  });
  if(!fontload){
    return null;
  }
  return (
    <View style={styles.container}>

      <Animated.Image
        source={require("../assets/rias1.png")}
        resizeMode="cover"
        style={[
          styles.background,
          {
            width: height,
            height: width,
            top: (height - width) / 2+35,
            left: (width - height) / 2,
            transform: [{ rotate: "90deg" }, { scale: zoom }],
          },
        ]}
      />

      <View style={styles.overlay}>
        <View style={styles.content}>

          <View style={styles.titleRow}>
            {title.split("").map((letter, index) => (
              <Animated.Text
                key={index}
                style={[styles.title, { opacity: fade[index] }]}
              >
                {letter}
              </Animated.Text>
            ))}
          </View>

          <Text style={styles.loading}>LOADING YOUR DAY...</Text>

        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    overflow: "hidden",
  },
  background: {
    position: "absolute",
  },
  overlay: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.3)",
  justifyContent: "center",
  alignItems: "center",
},

content: {
  position: "absolute",
  top: "38%",
  left: 0,
  right: 0,
  alignItems: "center",
  transform: [{ translateY: -25 }],
},

titleRow: { 
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  flexWrap: "nowrap",
},
  title: {
    color: "#373737",
    fontSize:20,
    fontFamily:"Dune",
    textShadowColor:"rgb(192, 192, 192)",
    textShadowOffset:{width:0,height:0},
    textShadowRadius:9.5,
    // color: "black",
    // fontSize: 25,
    // fontFamily:"Dune", 
    // textShadowColor:"rgba(31, 29, 29, 0.75)",
    // textShadowOffset:{width:0,height:0},
    // textShadowRadius:9.5,
  },
  loading: {
    color: "rgb(40, 39, 39)",
    fontSize: 11,
    letterSpacing: 3,
    marginTop: 18,
    textAlign: "center",
  },
});
