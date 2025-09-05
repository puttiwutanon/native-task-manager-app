import { View, Text, Image, TouchableOpacity} from 'react-native'
import React, { useState, useEffect } from 'react'
import { styles } from '../styles'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Update_profile from './updateProfile';
import { doc, collection, onSnapshot } from "firebase/firestore";
import { db } from '../firebaseConfig';

const Profile_items = () => {
    const [username, setUsername] = useState('ผู้ใช้')
    const [ShowUpdateUsername, setShowUpdateUsername] = useState(false);

    useEffect(() => {
        // listen to Firestore document in real-time
        const unsub = onSnapshot(doc(db, "profile", "profile"), (snap) => {
        if (snap.exists()) {
            setUsername(snap.data().username);
        }
        });

        return () => unsub(); // cleanup listener when component unmounts
    }, []);
  return (
    <View>
        <View style={styles.profile_items}>
            <View style={{flexDirection: 'row', alignSelf: 'center'}}>
                <Image
                source={require('../assets/Sample_User_Icon.png')}
                style={[styles.profile_image, {resizeMode: 'cover'}]}
                ></Image>
                <TouchableOpacity style={styles.update_profile_pic} onPress={() => setShowUpdateUsername(true)}>
                    <FontAwesome name="pencil-square-o" size={24} color="white" />
                </TouchableOpacity>
            </View>
            
            <View style={{flexDirection: 'row', alignSelf: 'center'}}>
                <Text style={styles.profile_name}>{username}</Text>
            </View>


            {ShowUpdateUsername && <Update_profile onCancel={() => setShowUpdateUsername(false)}/>}

        </View>
    </View>
  )
}

export default Profile_items