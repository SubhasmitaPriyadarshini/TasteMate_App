import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/Constants/Color";

const RecipePage = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const { title, time, rating, image, chef, difficulty } = params;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Image */}
      <View>
        <Image source={{ uri: image as string }} style={styles.bannerImage} />
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color={Colors.Background} />
        </TouchableOpacity>
      </View>

      {/* Recipe Details */}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={18} color={Colors.Primary} />
          <Text style={styles.infoText}>{time}</Text>

          <Ionicons name="star" size={18} color="#FFD700" />
          <Text style={styles.infoText}>{rating}</Text>

          <Ionicons name="flame" size={18} color={Colors.Secondary} />
          <Text style={styles.infoText}>{difficulty}</Text>
        </View>

        {/* Chef */}
        <View style={styles.chefCard}>
          <Ionicons name="person-circle-outline" size={32} color={Colors.Primary} />
          <Text style={styles.chefText}>By {chef}</Text>
        </View>

        {/* Ingredients */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🛒 Ingredients</Text>
          {[
            "2 tbsp butter",
            "1 cup tomato puree",
            "½ cup fresh cream",
            "300g marinated chicken",
            "1 tbsp garam masala",
            "1 tbsp ginger garlic paste",
          ].map((item, index) => (
            <Text key={index} style={styles.listItem}>• {item}</Text>
          ))}
        </View>

        {/* Preparation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👨‍🍳 Preparation Steps</Text>
          {[
            "Heat butter in a pan and sauté ginger garlic paste.",
            "Add tomato puree and cook on medium flame.",
            "Add marinated chicken and spices, cook 15 minutes.",
            "Pour fresh cream and slow cook for 5 minutes.",
            "Serve hot with naan or rice."
          ].map((step, index) => (
            <Text key={index} style={styles.listItem}>
              {index + 1}. {step}
            </Text>
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.startBtn}>
          <Text style={styles.startBtnText}>Start Cooking 🍽️</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default RecipePage;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.Background },
  bannerImage: { width: "100%", height: 280, borderBottomLeftRadius: 25, borderBottomRightRadius: 25 },
  backBtn: { position: "absolute", top: 10, left: 10, padding: 6, backgroundColor: "#00000050", borderRadius: 50 },
  content: { padding: 20 },

  title: { fontSize: 24, fontWeight: "700", color: Colors.Text, marginBottom: 10 },

  infoRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 18 },
  infoText: { fontSize: 15, fontWeight: "600", color: Colors.Text },

  chefCard: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: Colors.Primary + "15", padding: 12, borderRadius: 12, marginBottom: 18 },
  chefText: { fontSize: 15, fontWeight: "600", color: Colors.Primary },

  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: Colors.Text, marginBottom: 12 },
  listItem: { fontSize: 15, color: Colors.Text + "DD", marginBottom: 8, lineHeight: 22 },

  startBtn: { backgroundColor: Colors.Primary, paddingVertical: 16, borderRadius: 14, alignItems: "center", marginBottom: 25 },
  startBtnText: { color: Colors.Background, fontSize: 17, fontWeight: "700" },
});
