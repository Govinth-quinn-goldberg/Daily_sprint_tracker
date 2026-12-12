
// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Dimensions,
// } from "react-native";
// import Svg, { Polyline, Circle, Line } from "react-native-svg";
// import { Ionicons } from "@expo/vector-icons";

// const screenWidth = Dimensions.get("window").width;

// export default function DashboardScreen() {
//   const [month, setMonth] = useState(new Date(2024, 2, 1));

//   const monthName = month.toLocaleDateString("en-US", {
//     month: "short",
//     year: "numeric",
//   });

//   // Sample dashboard data
//   const stats = [
//     { value: "307", label: "Total entries" },
//     { value: "0", label: "Current streak" },
//     { value: "27", label: "Best streak" },
//   ];

//   const moods = ["😄", "🙂", "😐", "🙁", "😠"];

//   // Mood values: 1 = great, 5 = very bad
//   const moodData = [
//     1, 2, 2, 2, 2, 2, 2, 2, 2,
//     2, 2, 2, 2, 3, 3, 1, 1, 4,
//   ];

//   const changeMonth = (amount) => {
//     setMonth(
//       new Date(month.getFullYear(), month.getMonth() + amount, 1)
//     );
//   };

//   // Convert mood values into graph coordinates
//   const graphWidth = screenWidth - 105;
//   const graphHeight = 170;

//   const points = moodData.map((mood, index) => {
//     const x = (index / (moodData.length - 1)) * graphWidth;
//     const y = ((mood - 1) / 4) * graphHeight;

//     return `${x},${y}`;
//   }).join(" ");

//   return (
//     <View style={styles.container}>
//       <ScrollView showsVerticalScrollIndicator={false}>
        
//         {/* TOP STATISTICS */}
//         <View style={styles.statsRow}>
//           {stats.map((item, index) => (
//             <View style={styles.statCard} key={index}>
//               <Text style={styles.statValue}>{item.value}</Text>
//               <Text style={styles.statLabel}>{item.label}</Text>
//             </View>
//           ))}
//         </View>

//         {/* MONTH STATS */}
//         <Text style={styles.sectionTitle}>Month stats</Text>

//         <View style={styles.monthSelector}>
//           <TouchableOpacity onPress={() => changeMonth(-1)}>
//             <Ionicons name="chevron-back" size={24} color="#fff" />
//           </TouchableOpacity>

//           <Text style={styles.monthText}>{monthName}</Text>

//           <TouchableOpacity onPress={() => changeMonth(1)}>
//             <Ionicons name="chevron-forward" size={24} color="#fff" />
//           </TouchableOpacity>
//         </View>

//         <View style={styles.statsRow}>
//           <View style={styles.monthCard}>
//             <Text style={styles.statValue}>10</Text>
//             <Text style={styles.statLabel}>Entries per month</Text>
//           </View>

//           <View style={styles.monthCard}>
//             <Text style={styles.statValue}>0.32</Text>
//             <Text style={styles.statLabel}>Entries per day</Text>
//           </View>
//         </View>

//         {/* MOOD GRAPH */}
//         <View style={styles.moodCard}>
//           <Text style={styles.cardTitle}>Mood trend</Text>
//           <Text style={styles.subtitle}>
//             Track your mood over time
//           </Text>

//           <View style={styles.graphContainer}>
//             <View style={styles.moodLabels}>
//               {moods.map((mood, index) => (
//                 <Text style={styles.moodEmoji} key={index}>
//                   {mood}
//                 </Text>
//               ))}
//             </View>

//             <View>
//               <Svg
//                 width={graphWidth}
//                 height={graphHeight + 10}
//                 viewBox={`0 0 ${graphWidth} ${graphHeight}`}
//               >
//                 {/* Horizontal grid lines */}
//                 {[0, 1, 2, 3, 4].map((i) => (
//                   <Line
//                     key={i}
//                     x1="0"
//                     y1={(i / 4) * graphHeight}
//                     x2={graphWidth}
//                     y2={(i / 4) * graphHeight}
//                     stroke="#444"
//                     strokeDasharray="5,5"
//                     strokeWidth="1"
//                   />
//                 ))}

//                 {/* Graph line */}
//                 <Polyline
//                   points={points}
//                   fill="none"
//                   stroke="#eeeeee"
//                   strokeWidth="2.5"
//                   strokeLinejoin="round"
//                   strokeLinecap="round"
//                 />

//                 {/* Graph points */}
//                 {moodData.map((mood, index) => {
//                   const x =
//                     (index / (moodData.length - 1)) * graphWidth;
//                   const y =
//                     ((mood - 1) / 4) * graphHeight;

//                   return (
//                     <Circle
//                       key={index}
//                       cx={x}
//                       cy={y}
//                       r="3.5"
//                       fill="#eeeeee"
//                     />
//                   );
//                 })}
//               </Svg>

//               <View style={styles.daysRow}>
//                 <Text style={styles.axisText}>1</Text>
//                 <Text style={styles.axisText}>4</Text>
//                 <Text style={styles.axisText}>8</Text>
//                 <Text style={styles.axisText}>12</Text>
//                 <Text style={styles.axisText}>16</Text>
//                 <Text style={styles.axisText}>18</Text>
//               </View>
//             </View>
//           </View>
//         </View>

//         {/* MONTHLY MOOD DISTRIBUTION */}
//         <View style={styles.moodCard}>
//           <Text style={styles.cardTitle}>
//             Monthly mood distribution
//           </Text>
//           <Text style={styles.subtitle}>
//             Your mood throughout the month
//           </Text>
//         </View>

//       </ScrollView>

//       {/* BOTTOM NAVIGATION */}
//       <View style={styles.bottomNav}>
//         <TouchableOpacity>
//           <Ionicons name="list" size={24} color="#aaa" />
//         </TouchableOpacity>

//         <TouchableOpacity>
//           <Ionicons name="calendar-outline" size={24} color="#aaa" />
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.addButton}>
//           <Ionicons name="add" size={30} color="#111" />
//         </TouchableOpacity>

//         <TouchableOpacity>
//           <Ionicons name="stats-chart" size={24} color="#fff" />
//         </TouchableOpacity>

//         <TouchableOpacity>
//           <Ionicons name="settings-outline" size={24} color="#aaa" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#101010",
//     paddingTop: 50,
//   },

//   statsRow: {
//     flexDirection: "row",
//     gap: 8,
//     paddingHorizontal: 5,
//     marginBottom: 14,
//   },

//   statCard: {
//     flex: 1,
//     backgroundColor: "#1b1b1b",
//     borderRadius: 12,
//     padding: 9,
//     minHeight: 67,
//     justifyContent: "center",
//   },

//   statValue: {
//     color: "#f5f5f5",
//     fontSize: 23,
//     fontWeight: "bold",
//   },

//   statLabel: {
//     color: "#ccc",
//     fontSize: 13,
//     marginTop: 4,
//   },

//   sectionTitle: {
//     color: "#fff",
//     fontSize: 19,
//     fontWeight: "bold",
//     marginHorizontal: 12,
//     marginTop: 2,
//   },

//   monthSelector: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 18,
//     paddingVertical: 13,
//   },

//   monthText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//   },

//   monthCard: {
//     flex: 1,
//     backgroundColor: "#1b1b1b",
//     padding: 10,
//     borderRadius: 12,
//     minHeight: 67,
//     justifyContent: "center",
//   },

//   moodCard: {
//     backgroundColor: "#191d1d",
//     marginHorizontal: 5,
//     marginBottom: 12,
//     padding: 15,
//     borderRadius: 14,
//   },

//   cardTitle: {
//     color: "#eee",
//     fontSize: 18,
//     fontWeight: "600",
//   },

//   subtitle: {
//     color: "#999",
//     fontSize: 13,
//     marginTop: 5,
//   },

//   graphContainer: {
//     flexDirection: "row",
//     marginTop: 18,
//     alignItems: "center",
//   },

//   moodLabels: {
//     justifyContent: "space-between",
//     height: 170,
//     marginRight: 10,
//   },

//   moodEmoji: {
//     fontSize: 23,
//   },

//   daysRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 2,
//   },

//   axisText: {
//     color: "#bbb",
//     fontSize: 11,
//   },

//   bottomNav: {
//     height: 70,
//     backgroundColor: "#1b1b1b",
//     flexDirection: "row",
//     justifyContent: "space-around",
//     alignItems: "center",
//     paddingHorizontal: 12,
//   },

//   addButton: {
//     backgroundColor: "#fff",
//     width: 49,
//     height: 49,
//     borderRadius: 16,
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });


// import React from "react";
// import { View, Text, StyleSheet } from "react-native";
// import { useFonts } from "expo-font";
// import BottomNav from "../components/BottomNav";
// export default function DashboardScreen({onNavigate}) {
//     const [fontload]=useFonts({
//         Dune:require("../assets/Dune_Rise.ttf")
//     });
//     if(!fontload){
//         return null;
//     }
//     return (
//         <View style={styles.container}>
//             <Text style={styles.title}>Chronicles</Text>
//             <Text style={styles.subtitles}>Tell Rias about your day !</Text>    
//             <View style={styles.statsRow}>
//                 <View style={styles.card}>
//                     <Text style={styles.label}>Total entries</Text>
//                 </View>

//                 <View style={styles.card}>
//                     <Text style={styles.label}>Current streak</Text>
//                 </View>

//                 <View style={styles.card}>
//                     <Text style={styles.label}>Best streak</Text>
//                 </View>
//             </View>
//             {/* MONTH STATS */}
//             <Text style={styles.sectionTitle}>Month stats</Text>

//             <View style={styles.monthSelector}>
//                 <Text style={styles.arrow}>‹</Text>
//                 <Text style={styles.monthText}>December 2026</Text>
//                 <Text style={styles.arrow}>›</Text>
//             </View>

//             <View style={styles.statsRow}>
//                 <View style={styles.card}>
//                     <Text style={styles.label}>Entries per month</Text>
//                 </View>

//                 <View style={styles.card}>
//                     <Text style={styles.label}>Entries per day</Text>
//                 </View>
//             </View>

//             <View style={styles.moodCard}>
//                 <Text style={styles.cardTitle}>Mood trend</Text>
//                 <Text style={styles.subtitle}>Track your mood over time</Text>

//             <View style={styles.graphContainer}>
//                 <View style={styles.moodLabels}>
//                     <Text style={styles.emoji}>😄</Text>
//                     <Text style={styles.emoji}>🙂</Text>
//                     <Text style={styles.emoji}>😐</Text>
//                     <Text style={styles.emoji}>🙁</Text>
//                     <Text style={styles.emoji}>😠</Text>
//                 </View>

//                 <View style={styles.graphArea} /></View>
//             </View>
//             <BottomNav onNavigate={onNavigate} />
//         </View>
//     );
// }

// const styles=StyleSheet.create({

//     container:{
//         flex:1,
//         backgroundColor:"#101010",
//         paddingTop:55,
//         paddingHorizontal:10,
//     },
//     subtitles:{
//         color:"#ffffff"
//     },

//   title: {
//     color: "#ffffff",
//     fontSize: 28,
//     fontWeight: "bold",
//     marginBottom: 12,
//   },

//   statsRow: {
//     flexDirection: "row",
//     gap: 8,
//     marginTop:12,
//   },

//   card: {
//     flex: 1,
//     backgroundColor: "#1b1b1b",
//     padding: 10,
//     borderRadius: 12,
//     height: 70,
//     justifyContent: "center",
//   },

//   label: {
//     color: "#cccccc",
//     fontSize: 12,
//   },
//   sectionTitle: {
//   color: "#fff",
//   fontSize: 19,
//   fontWeight: "bold",
//   marginTop: 12,
// },

// monthSelector: {
//   flexDirection: "row",
//   justifyContent: "space-between",
//   alignItems: "center",
//   paddingHorizontal: 18,
//   paddingVertical: 14,
// },

// monthText: {
//   color: "#fff",
//   fontSize: 18,
//   fontWeight: "bold",
// },

// arrow: {
//   color: "#fff",
//   fontSize: 28,
// },

// moodCard: {
//   backgroundColor: "#191d1d",
//   padding: 15,
//   borderRadius: 14,
//   marginTop: 12,
// },

// cardTitle: {
//   color: "#eee",
//   fontSize: 18,
//   fontWeight: "600",
// },

// subtitle: {
//   color: "#999",
//   fontSize: 13,
  
// },
// graphContainer: {
//   flexDirection: "row",
//   marginTop: 20,
//   gap: 12,
// },

// moodLabels: {
//   justifyContent: "space-between",
//   height: 170,
// },

// emoji: {
//   fontSize: 23,
// },

// graphArea: {
//   flex: 1,
//   height: 170,
//   borderWidth: 1,
//   borderColor: "#555",
// },
// });


import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import { useFonts } from "expo-font";
import BottomNav from "../components/BottomNav";
import { getEntries } from "../components/DiaryStorage";

const moods = ["😄", "🙂", "😐", "🙁", "😠"];

export default function DashboardScreen({ onNavigate }) {

  const [fontload] = useFonts({
    Dune: require("../assets/Dune_Rise.ttf"),
  });

  const [entries, setEntries] = useState([]);

  // Load saved diary entries
  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const data = await getEntries();
    setEntries(data);
  };

  // Count how many times each mood was selected
  const moodCounts = moods.map((mood) => ({
    mood,
    count: entries.filter((entry) => entry.mood === mood).length,
  }));

  const maxMoodCount = Math.max(
    ...moodCounts.map((item) => item.count),
    1
  );

  if (!fontload) {
    return null;
  }

  return (
    <View style={styles.container}>

      <ScrollView
        style={styles.scrollArea}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.title}>Chronicles</Text>
        <Text style={styles.subtitles}>Tell Rias about your day!</Text>

        {/* GENERAL STATS */}

        <View style={styles.statsRow}>

          <View style={styles.card}>
            <Text style={styles.label}>Total entries</Text>
            <Text style={styles.value}>{entries.length}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Current streak</Text>
            <Text style={styles.value}>-</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Best streak</Text>
            <Text style={styles.value}>-</Text>
          </View>

        </View>

        {/* MONTH STATS */}

        <Text style={styles.sectionTitle}>Month stats</Text>

        <View style={styles.monthSelector}>
          <Text style={styles.arrow}>‹</Text>
          <Text style={styles.monthText}>December 2026</Text>
          <Text style={styles.arrow}>›</Text>
        </View>

        <View style={styles.statsRow}>

          <View style={styles.card}>
            <Text style={styles.label}>Entries per month</Text>
            <Text style={styles.value}>
              {entries.filter((entry) => {
                const date = new Date(entry.date);
                const now = new Date();

                return (
                  date.getMonth() === now.getMonth() &&
                  date.getFullYear() === now.getFullYear()
                );
              }).length}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Entries per day</Text>
            <Text style={styles.value}>
              {entries.length > 0
                ? (
                    entries.length /
                    Math.max(
                      1,
                      new Set(
                        entries.map((entry) =>
                          new Date(entry.date).toDateString()
                        )
                      ).size
                    )
                  ).toFixed(1)
                : "0"}
            </Text>
          </View>

        </View>

        {/* MOOD GRAPH */}

        <View style={styles.moodCard}>

          <Text style={styles.cardTitle}>Mood trend</Text>

          <Text style={styles.subtitle}>
            Your mood distribution across all entries
          </Text>

          {entries.length === 0 ? (

            <Text style={styles.emptyText}>
              Your mood graph will appear once you add diary entries.
            </Text>

          ) : (

            <View style={styles.graphContainer}>

              {moodCounts.map((item) => (

                <View key={item.mood} style={styles.moodRow}>

                  <Text style={styles.emoji}>
                    {item.mood}
                  </Text>

                  <View style={styles.barBackground}>
                    <View
                      style={[
                        styles.bar,
                        {
                          width: `${(item.count / maxMoodCount) * 100}%`,
                        },
                      ]}
                    />
                  </View>

                  <Text style={styles.moodCount}>
                    {item.count}
                  </Text>

                </View>

              ))}

            </View>

          )}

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
    paddingTop: 55,
    paddingHorizontal: 10,
  },

  scrollArea: {
    flex: 1,
  },

  subtitles: {
    color: "#ffffff",
  },

  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 12,
  },

  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },

  card: {
    flex: 1,
    backgroundColor: "#1b1b1b",
    padding: 10,
    borderRadius: 12,
    height: 75,
    justifyContent: "center",
  },

  label: {
    color: "#cccccc",
    fontSize: 12,
  },

  value: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 5,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 12,
  },

  monthSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 14,
  },

  monthText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  arrow: {
    color: "#fff",
    fontSize: 28,
  },

  moodCard: {
    backgroundColor: "#191d1d",
    padding: 15,
    borderRadius: 14,
    marginTop: 12,
    marginBottom: 20,
  },

  cardTitle: {
    color: "#eee",
    fontSize: 18,
    fontWeight: "600",
  },

  subtitle: {
    color: "#999",
    fontSize: 13,
    marginTop: 5,
  },

  graphContainer: {
    marginTop: 22,
    gap: 17,
  },

  moodRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  emoji: {
    fontSize: 23,
    width: 30,
  },

  barBackground: {
    flex: 1,
    height: 12,
    backgroundColor: "#303030",
    borderRadius: 10,
    overflow: "hidden",
  },

  bar: {
    height: "100%",
    backgroundColor: "#aaaaaa",
    borderRadius: 10,
  },

  moodCount: {
    color: "#fff",
    fontSize: 13,
    width: 20,
    textAlign: "right",
  },

  emptyText: {
    color: "#777",
    fontSize: 14,
    marginTop: 25,
    marginBottom: 15,
    textAlign: "center",
  },

});
