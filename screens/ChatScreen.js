import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import { auth, db } from "../firebase";

import {
  addDoc,
  collection,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";

export default function ChatScreen() {
  const { userId, name } = useLocalSearchParams();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const currentUser = auth.currentUser.uid;

  const chatId =
    currentUser > userId
      ? currentUser + "_" + userId
      : userId + "_" + currentUser;

  useEffect(() => {
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => doc.data());
      setMessages(list);
    });

    return unsubscribe;
  }, []);

  const sendMessage = async () => {
    if (message.trim() === "") return;

    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: message,
      sender: currentUser,
      createdAt: serverTimestamp()
    });

    setMessage("");
  };

  const renderItem = ({ item }) => {
    const isMe = item.sender === currentUser;

    return (
      <View
        style={[
          styles.messageBox,
          isMe ? styles.myMessage : styles.otherMessage
        ]}
      >
        <Text style={styles.messageText}>{item.text}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{name}</Text>

      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(_, i) => i.toString()}
        contentContainerStyle={{ padding: 10 }}
      />

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Type message..."
          placeholderTextColor="#aaa"
          style={styles.input}
          value={message}
          onChangeText={setMessage}
        />

        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={{ color: "#fff" }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a"
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    padding: 15,
    backgroundColor: "#020617",
    color: "#fff"
  },
  messageBox: {
    padding: 12,
    marginVertical: 5,
    borderRadius: 12,
    maxWidth: "75%"
  },
  myMessage: {
    backgroundColor: "#2563eb",
    alignSelf: "flex-end"
  },
  otherMessage: {
    backgroundColor: "#1e293b",
    alignSelf: "flex-start"
  },
  messageText: {
    color: "#fff"
  },
  inputRow: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#1e293b",
    backgroundColor: "#020617"
  },
  input: {
    flex: 1,
    backgroundColor: "#1e293b",
    color: "#fff",
    borderRadius: 20,
    paddingHorizontal: 15
  },
  sendBtn: {
    backgroundColor: "#2563eb",
    marginLeft: 10,
    paddingHorizontal: 20,
    justifyContent: "center",
    borderRadius: 20
  }
});