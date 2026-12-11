// import { useFonts } from "expo-font";
// import React from "react";
// import { View, Text, StyleSheet, StatusBar } from "react-native";

// export default function HomeScreen() {
//     const[fontload]=useFonts({
//         Dune:require("../assets/Dune_Rise.ttf")
//     });
//     if(!fontload){
//         return null;
//     }
//     return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" />

//       <View style={styles.header}>
//         <Text style={styles.greeting}>Hello,
//             <Text style={styles.subtitle}>
//                 <Text style={styles.rias}> RIAS </Text> 
//                     Wishes You A Happy Hunt!
//                 </Text>
//         </Text>
//         <Text style={styles.names}>Govinth V Quintin!</Text>
        
//       </View>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#090A0D",
//     padding: 25,
//     textTransform:"capitalize",
//   },

//   header: {
//     marginTop: 55,
//     alignItems: "flex-start",
//   },

//   greeting: {
//     fontSize: 28,
//     fontFamily:"Dune",
//     color: "rgb(177, 175, 175)",
//     fontSize:15,
//     fontFamily:"Dune",
//     textShadowColor:"#ffffff",
//     textShadowOffset:{width:0,height:0},
//     textShadowRadius:15,
//   },
//   names: {
//     marginTop:11,
//     color: "#7d7a7a",
//     fontSize:15,
//     fontFamily:"Dune",
//     textShadowColor:"rgb(255, 255, 255)",
//     textShadowOffset:{width:0,height:0},
//     textShadowRadius:9.5,
//   },
//   rias:{
//     fontFamily:"Dune",
//     color: "#999999",
//     fontSize: 5,
//   },
//   subtitle: {
//     fontFamily:"Dune",
//     color: "#999999",
//     fontSize:5,
//     textShadowColor:"rgb(255, 255, 255)",
//     textShadowOffset:{width:0,height:0},
//     textShadowRadius:2.5,
//   },
// });
import { useFonts } from "expo-font";
import { View, Animated, StyleSheet } from "react-native";
import React, { useEffect, useRef,useState } from "react";

export default function HomeScreen() {
  const title = "RIAS wishes you a happy hunt!"; // Removed leading space so an empty row isn't rendered
  const fade = useRef(title.split("").map(() => new Animated.Value(0))).current;

  const [fontload] = useFonts({
    Dune: require("../assets/Dune_Rise.ttf"),
  });

  useEffect(() => {
    if (!fontload) return; 

    Animated.stagger(
      100,
      fade.map((letter) =>
        Animated.timing(letter, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        })
      )
    ).start();
  }, [fontload]);

  if (!fontload) {
    return null;
  }
  return (

    <View style={styles.container}>
      <View style={styles.titleColumn}>
        {title.split(" ").map((word, index) => (
          <View key={index} style={styles.wordRow}>
            {word.split("").map((letter, letterIndex) => {
              const animationIndex =
                title.split(" ").slice(0, index).join(" ").length +
                (index > 0 ? 1 : 0) +
                letterIndex;

              return (
                <Animated.Text
                  key={letterIndex}
                  style={[styles.title, { opacity: fade[animationIndex] }]}
                >
                  {letter}
                </Animated.Text>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    
  },
  titleColumn: {
    alignItems: "center",
    justifyContent: "center",
    gap:12,
  },
  wordRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#ffffff",
    fontSize:35,
    fontFamily:"Dune",
    textShadowColor:"rgb(192, 192, 192)",
    textShadowOffset:{width:0,height:0},
    textShadowRadius:9.5,
  },
});