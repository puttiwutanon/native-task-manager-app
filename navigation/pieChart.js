import React, { useEffect, useState } from "react";
import { View, Text, Dimensions, SafeAreaView } from "react-native";
import { db } from "../firebaseConfig";
import { collection, onSnapshot } from "firebase/firestore";
import { styles } from "../styles";
import { PieChart } from "react-native-gifted-charts";

const screenWidth = Dimensions.get("window").width;

const PieChartData = () => {
  const [taskCount, setTaskCount] = useState(0);
  const [finishedCount, setFinishedCount] = useState(0);

  useEffect(() => {
    const unsubTasks = onSnapshot(collection(db, "tasks"), (snapshot) => {
      setTaskCount(snapshot.size);
    });

    const unsubFinished = onSnapshot(
      collection(db, "finished-tasks"),
      (snapshot) => {
        setFinishedCount(snapshot.size);
      }
    );

    return () => {
      unsubTasks();
      unsubFinished();
    };
  }, []);

  const totalTasks = taskCount + finishedCount;

  const pieData = [
    {
      value: finishedCount,
      color: "#4CAF50", // green for finished
      label: "เสร็จแล้ว",
    },
    {
      value: taskCount,
      color: "#F44336", // red for unfinished
      label: "ค้างอยู่",
    },
  ];
  return (
    <SafeAreaView style={styles.dataChartContainer}>
      <PieChart 
      data={pieData} 
      donut 
      style={styles.pieChart}
      radius={100}
      innerRadius={80}
      centerLabelComponent={() => {
        return(
          <View style={{ alignItems: "center" }}>
            <Text style={{ fontSize: 22, fontWeight: "bold", color: "#333", fontFamily: 'Kanit', }}>
              {totalTasks === 0
                ? "0%"
                : `${Math.round((finishedCount / totalTasks) * 100)}%`}
            </Text>
            <Text style={{ fontSize: 20, color: "#555", fontFamily: 'Kanit', }}>เสร็จแล้ว</Text>
          </View>    
         );
      }}
      />

    </SafeAreaView>
  )
};

export default PieChartData