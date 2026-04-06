import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export default function HomeScreen() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "users"), (snapshot) => {
      const list = snapshot.docs.map(doc => doc.data());
      console.log("USERS:", list);
      setUsers(list);
    });

    return unsubscribe;
  }, []);

  return (
    <View style={{flex:1,backgroundColor:"#000",padding:20}}>
      <Text style={{color:"#fff",fontSize:20}}>Users</Text>

      {users.map((user, index) => (
        <TouchableOpacity
          key={index}
          style={{
            backgroundColor:"#222",
            padding:15,
            marginTop:10,
            borderRadius:10
          }}
        >
          <Text style={{color:"#fff",fontSize:16}}>
            {user.name}
          </Text>

          <Text style={{color:"#aaa"}}>
            {user.email}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}