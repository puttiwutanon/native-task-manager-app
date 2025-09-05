import { View, Text, SafeAreaView } from 'react-native'
import {useState, useEffect} from 'react'
import { styles } from '../styles'
import { db } from '../firebaseConfig';
import { collection, onSnapshot, getDocs } from "firebase/firestore";

const DataSummary = () => {
    const [taskCount, setTaskCount] = useState(0);
    const [finishedCount, setFinishedCount] = useState(0);
    const [todayTasks, setTodayTasks] = useState([]);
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

  useEffect(() => {
    const fetchTodayTasks = async () => {
      const now = new Date();
      const todayDay = now.getDate();
      const todayMonth = now.getMonth() + 1;
      const todayYear = now.getFullYear();

      try {
        const querySnapshot = await getDocs(collection(db, "tasks"));
        const filtered = [];

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          const taskDate = data.date;

          if (
            parseInt(taskDate?.day) === todayDay &&
            parseInt(taskDate?.month) === todayMonth &&
            parseInt(taskDate?.year) === todayYear
          ) {
            filtered.push({ id: doc.id, ...data });
          }
        });

        setTodayTasks(filtered);
      } catch (error) {
        console.error("Error fetching tasks: ", error);
      }
    };

    fetchTodayTasks();
  }, []);

    const totalTasks = taskCount + finishedCount;

  return (
    <SafeAreaView style={{top: '10%'}}>
        <View>
            <Text style={styles.dataSummaryContainer}>คุณมีงานทั้งหมดที่ต้องทำ {taskCount} งาน</Text>
            <Text style={styles.dataSummaryContainer}>คุณมีงานเสร็จไปแล้วทั้งหมด {finishedCount} งาน</Text>
            <Text style={styles.dataSummaryContainer}>คุณมีงานที่ต้องส่งภายในวันนี้ทั้งหมด {todayTasks.length === 0 ? 0 : todayTasks.length} งาน</Text>
        </View>
    </SafeAreaView>
  )
}

export default DataSummary;