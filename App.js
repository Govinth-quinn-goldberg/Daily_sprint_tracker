// import LoadingScreen from "./components/LoadingScreen";
// import React from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   StatusBar,
//   Image
// } from "react-native";
// import {useFonts} from "expo-font";

// export default function App() {
//   const[fontsloaded]=useFonts({
//     Dune:require("./assets/Dune_Rise.ttf"),
//   });
//   if(!fontsloaded){
//     return null;
//   }
//   return (
//     <View>
//       <LoadingScreen/>
//       <View style={styles.container}>

//         <StatusBar barStyle="light-content" />

//         {/* Text in foreground */}
//         <View style={styles.content}>
//           <Text style={styles.title}>Daily sprint</Text>

//           <Text style={styles.subtitle}>
//             Plan Your Day. Own Your Progress
//           </Text>
//         </View>

//       </View>
//     </View>
    
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#090A0D",
//   },

//   content: {
//     padding: 20,
//     paddingTop: 70,
//     alignSelf: "stretch",
//   },

//   title: {
//   fontSize: 30,
//   right:35,
//   fontFamily: "Dune",
//   color: "#FFFFFF",
//   letterSpacing: -1.5,
//   transform: [{ scaleX: 0.85 }],
// },

//   subtitle: {
//     fontSize: 15,
//     color: "#999999",
//     marginTop: 8,
//   },
// });


import React, { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import HomeScreen from "./components/HomeScreen";
import DashboardScreen from "./components/DashboardScreen";
import CalendarScreen from "./components/CalendarScreen";
import BottomNav from "./components/BottomNav";
import DiaryScreen from "./components/DiaryScreen";
import EntriesScreen from "./components/EntriesScreen";


export default function App() {
  const [loading, setLoading] = useState(true);
  const [screen, setScreen]=useState("dashboard");
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2700);

    return () => clearTimeout(timer);
  }, []);

  return loading ? (
  <LoadingScreen />
) : screen === "calendar" ? (
  <CalendarScreen onNavigate={setScreen} />
) : screen === "diary" ? (
  <DiaryScreen onNavigate={setScreen} />
) : screen === "entries" ? (
  <EntriesScreen onNavigate={setScreen} />
) : (
  <DashboardScreen onNavigate={setScreen} />
);
}