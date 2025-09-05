import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import {useState} from 'react';
import { styles } from '../styles';
import { db } from '../firebaseConfig';
import { collection, onSnapshot } from "firebase/firestore";
import { deleteTask, addFinishedTask } from '../firebaseCRUD';

const EditTasks = ({ task, onCancel }) => {
    const [tasks, setTasks] = useState([]);

  return (
    <View style={styles.editTaskWrapper}>
      <View style={styles.editTaskContainer}>
        <View style={styles.buttonContainer}>

          <TouchableOpacity style={[styles.editTasksbutton, {backgroundColor: '#ffff00'}]}>
            <Text style={styles.buttonText}>แก้ไข</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.editTasksbutton, {backgroundColor: '#cc1100'}]} onPress={() => {
            deleteTask(task.id); 
            onCancel();
            }}>
            <Text style={styles.buttonText}>ลบ</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.editTasksbutton, {backgroundColor: '#90EE90'}]}
          onPress={async() => {
            try {
            await addFinishedTask(task);   // pass full task object
            await deleteTask(task.id);     // remove from active tasks
            onCancel();                    // close modal
            } catch (error) {
            console.error("Error finishing task:", error);
            }
          }}          
          >
            <Text style={styles.buttonText}>เสร็จแล้ว</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.AddCancelbutton} onPress={onCancel}>
            <Text style={styles.buttonText}>ยกเลิก</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default EditTasks;
