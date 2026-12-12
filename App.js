// import React, { useState, useEffect } from "react";
// import LoadingScreen from "./components/LoadingScreen";
// import HomeScreen from "./components/HomeScreen";
// import DashboardScreen from "./components/DashboardScreen";
// import CalendarScreen from "./components/CalendarScreen";
// import BottomNav from "./components/BottomNav";
// import DiaryScreen from "./components/DiaryScreen";
// import EntriesScreen from "./components/EntriesScreen";


// export default function App() {
//   const [loading, setLoading] = useState(true);
//   const [screen, setScreen]=useState("dashboard");
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 2700);

//     return () => clearTimeout(timer);
//   }, []);

//   return loading ? (
//   <LoadingScreen />
// ) : screen === "calendar" ? (
//   <CalendarScreen onNavigate={setScreen} />
// ) : screen === "diary" ? (
//   <DiaryScreen onNavigate={setScreen} />
// ) : screen === "entries" ? (
//   <EntriesScreen onNavigate={setScreen} />
// ) : (
//   <DashboardScreen onNavigate={setScreen} />
// );
// }


// import React, { useState, useEffect } from "react";
// import LoadingScreen from "./components/LoadingScreen";
// import DashboardScreen from "./components/DashboardScreen";
// import CalendarScreen from "./components/CalendarScreen";
// import DiaryScreen from "./components/DiaryScreen";
// import EntriesScreen from "./components/EntriesScreen";
// import AlarmScreen from "./components/AlarmScreen";

// export default function App() {
//   const [loading, setLoading] = useState(true);
//   const [screen, setScreen] = useState("dashboard");

//   // Temporary preview time. We'll connect the actual alarm setup later.
//   const [alarmTime, setAlarmTime] = useState("07:00 AM");

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 2700);

//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) {
//     return <LoadingScreen />;
//   }
//   if (screen === "calendar") {
//     return <CalendarScreen onNavigate={setScreen} />;
//   }
//   if (screen === "diary") {
//     return <DiaryScreen onNavigate={setScreen} />;
//   }
//   if (screen === "entries") {
//     return <EntriesScreen onNavigate={setScreen} />;
//   }
//   if (screen === "alarm") {
//     return <AlarmScreen alarmTime={alarmTime} />;
//   }
//   return <DashboardScreen onNavigate={setScreen} />;
// }

import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import LoadingScreen from "./components/LoadingScreen";
import DashboardScreen from "./components/DashboardScreen";
import CalendarScreen from "./components/CalendarScreen";
import DiaryScreen from "./components/DiaryScreen";
import EntriesScreen from "./components/EntriesScreen";
import AlarmScreen from "./components/AlarmScreen";
import AlarmSetupScreen from "./components/AlarmSetupScreen";

const ALARM_KEY = "chronicles_alarm";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState("dashboard");
  const [alarmTime, setAlarmTime] = useState(null);

  // Load saved alarm
  useEffect(() => {
    let active = true;

    const loadAlarm = async () => {
      try {
        const savedAlarm = await AsyncStorage.getItem(ALARM_KEY);

        if (active && savedAlarm) {
          setAlarmTime(savedAlarm);
        }
      } catch (error) {
        console.log("Error loading alarm:", error);
      }
    };

    loadAlarm();

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2700);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  // Save alarm
  const saveAlarm = async (time) => {
    try {
      await AsyncStorage.setItem(ALARM_KEY, time);
      setAlarmTime(time);
      setScreen("alarm");
    } catch (error) {
      console.log("Error saving alarm:", error);
    }
  };

  if (loading) {
    return <LoadingScreen />;
  }

  if (screen === "alarm") {
    return (
      <AlarmScreen
        alarmTime={alarmTime}
        onAddAlarm={() => setScreen("alarmSetup")}
      />
    );
  }

  if (screen === "alarmSetup") {
    return (
      <AlarmSetupScreen
        initialTime={alarmTime}
        onSave={saveAlarm}
        onCancel={() => setScreen("alarm")}
      />
    );
  }

  if (screen === "calendar") {
    return <CalendarScreen onNavigate={setScreen} />;
  }

  if (screen === "diary") {
    return <DiaryScreen onNavigate={setScreen} />;
  }

  if (screen === "entries") {
    return <EntriesScreen onNavigate={setScreen} />;
  }

  return <DashboardScreen onNavigate={setScreen} />;
}
