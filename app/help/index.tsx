import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";

export default function HelpPage() {
    const router=useRouter();
  const handleEmailPress = () => {
    const email = "support@tastemateapp.com";
    const subject = "TasteMate Support";
    const body = "Hi TasteMate Team,\n\n";

    const mailUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    Linking.canOpenURL(mailUrl)
      .then((supported) => {
        if (!supported) {
          Alert.alert("Error", "No email client installed on device");
        } else {
          return Linking.openURL(mailUrl);
        }
      })
      .catch((err) => console.error("Error opening email:", err));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Ionicons name="help-circle-outline" size={28} color="#FF7043" />
        <Text style={styles.header}>Help & Support</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Section 1 */}
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="bookmark-outline" size={20} color="#FF7043" />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>How to save a recipe?</Text>
            <Text style={styles.cardSub}>
              Tap the heart icon on any recipe to add it to your favourites.
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="search-outline" size={20} color="#FF7043" />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>How to search recipes?</Text>
            <Text style={styles.cardSub}>
              Use the search bar on the Home screen to find any recipe instantly.
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="time-outline" size={20} color="#FF7043" />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Why recipe loading takes time?</Text>
            <Text style={styles.cardSub}>
              It depends on your internet speed & image loading time.
            </Text>
          </View>
        </TouchableOpacity>

        {/* Section 2 */}
        <Text style={styles.sectionTitle}>Account & Data</Text>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="settings-outline" size={20} color="#FF7043" />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>How to edit my profile?</Text>
            <Text style={styles.cardSub}>Go to the Profile tab → Edit Profile.</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="lock-closed-outline" size={20} color="#FF7043" />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>How secure is my data?</Text>
            <Text style={styles.cardSub}>
              TasteMate uses strong encryption to protect your personal data.
            </Text>
          </View>
        </TouchableOpacity>

        {/* Section 3 */}
        <Text style={styles.sectionTitle}>Need More Help?</Text>

        <TouchableOpacity style={styles.supportButton} onPress={()=>router.push("/contact_support"as Href)}>
          <Ionicons name="chatbubble-ellipses-outline" size={22} color="#fff" />
          <Text style={styles.supportButtonText}>Contact Support</Text>
        </TouchableOpacity>

        {/* Email Button with Linking */}
        <TouchableOpacity style={styles.mailButton} onPress={handleEmailPress}>
          <Ionicons name="mail-outline" size={22} color="#FF7043" />
          <Text style={styles.mailButtonText}>support@tastemateapp.com</Text>
        </TouchableOpacity>
      </ScrollView>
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

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },

  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FF7043",
    marginTop: 25,
    marginBottom: 10,
  },

  card: {
    flexDirection: "row",
    padding: 14,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },

  cardTextContainer: {
    marginLeft: 12,
    flex: 1,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#222",
  },

  cardSub: {
    fontSize: 13,
    color: "#666",
    lineHeight: 20,
    marginTop: 3,
  },

  supportButton: {
    flexDirection: "row",
    backgroundColor: "#FF7043",
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  supportButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 10,
  },

  mailButton: {
    flexDirection: "row",
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
    borderWidth: 1.4,
    borderColor: "#FF7043",
  },

  mailButtonText: {
    color: "#FF7043",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 8,
  },
});
