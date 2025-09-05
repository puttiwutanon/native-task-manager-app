import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import Profile_items from '../profile-items'
import { collection, onSnapshot } from "firebase/firestore";
import { db } from '../../firebaseConfig';
import PieChartData from '../pieChart';
import DataSummary from '../dataSummary';

export default function ProfileScreen() {
  return (
    <ScrollView>
     <Profile_items/>
     <PieChartData/>
     <DataSummary/>
    </ScrollView>
  )
}