import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import {useState} from 'react';
import { styles } from '../styles';
import { updateUserName } from '../firebaseCRUD';

const Update_profile = ({ onCancel }) => {
  const [userName, setUserName] = useState('');

  return (
    <View style={styles.centeredWrapper}>
      <View style={styles.updateUsernameContainer}>
        <View style={styles.updateUsernameContainer01}>
          <View>
            <Text style={{ fontFamily: 'Kanit', fontSize: 24 }}>ชื่อผู้ใช้</Text>
            <TextInput placeholder="ชื่อผู้ใช้" 
            style={styles.inputContainer01} 
            value={userName}
            onChangeText={setUserName} />
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.AddCancelbutton}
            onPress={async () => {
              if (!userName) {
                alert("กรุณากรอกชื่องาน");
                return;
              }

            await updateUserName({
            username: userName,
            updatedAt: new Date(),
            });

              // Reset form after adding
              setUserName('');
              onCancel(); // Hide the form
            }}
          >
            <Text style={styles.buttonText}>แก้ไข</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.AddCancelbutton} onPress={onCancel}>
            <Text style={styles.buttonText}>ยกเลิก</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Update_profile;
