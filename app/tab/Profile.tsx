import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage"; // For storing login info

interface ProfileStatsProps {
  label: string;
  value: number;
}

const ProfileStat: React.FC<ProfileStatsProps> = ({ label, value }) => {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
};

const ProfileTab = () => {
  const router = useRouter();

  const handleLogout = async () => {
    // Show confirmation alert
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            // Clear user session data (example)
            await AsyncStorage.removeItem("userToken");
            await AsyncStorage.removeItem("userData");
            // Navigate to login or welcome screen
            router.replace("/auth/signin"); // Replace with your login route
          } catch (error) {
            console.log("Logout error:", error);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 30 }}
    >
      <StatusBar backgroundColor={"#FF6347"} />
      {/* Header */}
      <View style={styles.headerBg} />

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400",
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Subhasmita Priyadarshini</Text>
        <Text style={styles.email}>subha@example.com</Text>

        <TouchableOpacity style={styles.editBtn} onPress={() => router.push("/edit_profile"as Href)}>
          <Text style={styles.editBtnText}>Edit Profile</Text>
        </TouchableOpacity>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <ProfileStat label="Saved" value={24} />
          <ProfileStat label="Favorites" value={12} />
          <ProfileStat label="Posted" value={6} />
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Settings</Text>

        <TouchableOpacity style={styles.option} onPress={() => router.push("/notification" as Href)}>
          <Ionicons name="notifications-outline" size={20} color="#555" />
          <Text style={styles.optionText}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={() => router.push("/privacy" as Href)}>
          <Ionicons name="shield-checkmark-outline" size={20} color="#555" />
          <Text style={styles.optionText}>Privacy & Security</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={() => router.push("/help" as Href)}>
          <Ionicons name="help-circle-outline" size={20} color="#555" />
          <Text style={styles.optionText}>Help & Support</Text>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="red" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ProfileTab;

// --- Styles (same as before) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  headerBg: {
    height: 160,
    backgroundColor: "#FF6347",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  profileCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: -70,
    borderRadius: 20,
    paddingVertical: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 15,
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },

  email: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },

  editBtn: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 25,
    backgroundColor: "#FF6347",
    borderRadius: 25,
  },

  editBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "90%",
    marginTop: 20,
  },

  statBox: {
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#FFF5F2",
    borderRadius: 12,
    width: 85,
  },

  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FF6347",
  },

  statLabel: {
    fontSize: 12,
    color: "#555",
    marginTop: 4,
  },

  section: {
    marginTop: 20,
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 15,
    elevation: 2,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
    marginBottom: 12,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  optionText: {
    marginLeft: 12,
    fontSize: 15,
    color: "#444",
  },

  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },

  logoutText: {
    fontSize: 15,
    marginLeft: 12,
    fontWeight: "600",
    color: "red",
  },
});
