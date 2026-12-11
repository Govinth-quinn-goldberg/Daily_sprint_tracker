import { useFonts } from "expo-font";
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet,PanResponder } from "react-native";
import BottomNav from "../components/BottomNav";
export default function CalendarScreen({onNavigate}) {
    const [fontload]=useFonts({
        Dune:require("../assets/Dune_Rise.ttf")
    });
    if(!fontload){
        return null;
    }
    
    const today=new Date();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());//for ur swiping date
    
    useEffect(()=>{
        const timer=setInterval(()=>{
            setCurrentTime(new Date());
        },1000);
        return()=>clearInterval(timer);
    },[])

    const panResponder = PanResponder.create({
        onMoveShouldSetPanResponder: (evt, gestureState) => {
            return Math.abs(gestureState.dx) > 30;
        },

        onPanResponderRelease: (evt, gestureState) => {
            if (gestureState.dx < -50) {
                setSelectedDate(prev => {
                    const next = new Date(prev);
                    next.setDate(next.getDate() + 1);
                    return next;
                });
            }

            if (gestureState.dx > 50) {
                setSelectedDate(prev => {
                    const previous = new Date(prev);
                    previous.setDate(previous.getDate() - 1);
                    return previous;
                });
            }
        },
    });
  return (
    <View style={styles.container}{...panResponder.panHandlers}>
        <View style={styles.dateCard}>
            <Text style={styles.day}>{selectedDate.getDate()}</Text>
            <Text style={styles.month}>{selectedDate.toLocaleDateString("en-US",{moth:"long",year:"numeric"})}</Text>
            <Text style={styles.time}>{currentTime.toLocaleDateString("en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}</Text>
        </View>
        <BottomNav onNavigate={onNavigate} />
    </View>
  );
}
const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: "#101010",
  justifyContent: "center",
  alignItems: "center",
},

dateCard: {
  backgroundColor: "#1b1b1b",
  width: 280,
  paddingVertical: 45,
  borderRadius: 24,
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#333",
},

day: {
  color: "#ffffff",
  fontSize: 76,
  fontFamily:"Dune"
  //fontWeight: "bold",
},

month: {
  color: "#cccccc",
  fontSize: 20,
  marginTop: 8,
  fontFamily:"Dune"
},

time: {
  color: "#888888",
  fontSize: 16,
  marginTop: 18,
  fontFamily:"Dune"
},
});
