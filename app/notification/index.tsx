import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const notifications = [
  {
    id: "1",
    title: "New Recipe Added!",
    message: "Try the latest Spicy Paneer Tikka – trending right now!",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=200",
    time: "10 mins ago",
    unread: true,
  },
  {
    id: "2",
    title: "Your Favourite Recipe Updated",
    message: "Chicken Biryani has been updated with new cooking tips.",
    image: "https://images.unsplash.com/photo-1604908177522-432f8b0a7e92?w=200",
    time: "1 hr ago",
    unread: false,
  },
  {
    id: "3",
    title: "Rate Your Tried Recipe",
    message: "Share your experience with Veg Masala Pasta!",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200",
    time: "Yesterday",
    unread: true,
  },
  {
    id: "4",
    title: "New Chef Joined!",
    message: "Chef Ananya added 5 new dessert recipes.",
    image: "https://images.unsplash.com/photo-1528715471579-d1bcf0c6b1f8?w=200",
    time: "2 days ago",
    unread: false,
  },
  {
    id: "5",
    title: "Weekly Picks",
    message: "Top 5 recipes selected based on your cooking style.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200",
    time: "3 days ago",
    unread: false,
  },
  {
    id: "6",
    title: "New Dessert Alert!",
    message: "Chocolate Lava Cake just dropped – must try!",
    image: "https://images.unsplash.com/photo-1542826438-73ca8d8a6569?w=200",
    time: "1 week ago",
    unread: true,
  },
];

export default function Notifications() {
  return (
    <View style={styles.container}>
        <StatusBar backgroundColor={"white"}/>
      {/* Header */}
      <Text style={styles.header}>Notifications</Text>

      {/* Notification List */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            {/* Unread Dot */}
            {item.unread && <View style={styles.unreadDot} />}

            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.message}>{item.message}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#bbb" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#222",
    marginBottom: 15,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 16,
    marginBottom: 16,

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },

    elevation: 3,
    position: "relative",
  },

  unreadDot: {
    width: 10,
    height: 10,
    backgroundColor: "#FF453A",
    borderRadius: 5,
    position: "absolute",
    right: 14,
    top: 14,
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 14,
    marginRight: 12,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  message: {
    fontSize: 13,
    color: "#666",
    marginTop: 3,
  },

  time: {
    fontSize: 12,
    color: "#999",
    marginTop: 5,
  },
});
