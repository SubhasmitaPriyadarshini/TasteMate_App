import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
} from "react-native";
import Colors from "@/Constants/Color";
import { Ionicons } from "@expo/vector-icons";
const { width } = Dimensions.get("window");
import { Href, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { Share } from "react-native";
import * as Print from "expo-print";







const MyRecipes = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const { recipeName, category, ingredients, steps, image } =
    useLocalSearchParams();

 



  const handleEdit = () => {
    router.push({
      pathname: "/tab/Add_Recipe",
      params: {
        recipeName,
        category,
        ingredients,
        steps,
        image,
        isEditing: "true",
      },
    });
  };

   const handleDelete = () => {
    Alert.alert(
      "Delete Recipe",
      "Are you sure you want to delete this recipe?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            Alert.alert("Success", "Recipe deleted successfully");
            router.replace({ pathname: "/tab/Home", params: { refresh: "1" } });
          },
        },
      ]
    );
  };


  const handleShare = async () => {
  try {
    const message = `🍽️ *${recipeName}*\n\n📌 Category: ${category}\n\n🛒 Ingredients:\n${ingredients}\n\n👨‍🍳 Steps:\n${steps}`;

    await Share.share({ message });
  } catch (error) {
    Alert.alert("Error", "Unable to share recipe. Please try again.");
  }
};


const handlePrint = async () => {
  try {
    const html = `
      <html>
        <body style="font-family: Arial; padding: 20px;">
          <h1 style="color: ${Colors.Primary};">${recipeName}</h1>
          <h3>Category: ${category}</h3>

          <h2>Ingredients</h2>
          <p>${String(ingredients).replace(/\n/g, "<br/>")}</p>

          <h2>Steps</h2>
          <p>${String(steps).replace(/\n/g, "<br/><br/>")}</p>
        </body>
      </html>
    `;

    await Print.printAsync({
      html,
    });
  } catch (error) {
    Alert.alert("Error", "Something went wrong while printing");
  }
};


  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.Primary} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.title}>My Recipe</Text>
          <Text style={styles.subtitle}>Your submitted recipe 🍽️</Text>
        </View>
      </View>

      {/* Recipe Card */}
      <View style={styles.card}>
        {/* Recipe Image */}
        {image && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: String(image) }} style={styles.cardImage} />
            <View style={styles.imageBadge}>
              <Text style={styles.badgeText}>{category}</Text>
            </View>
          </View>
        )}

        {/* Recipe Content */}
        <View style={styles.cardContent}>
          {/* Recipe Header */}
          <View style={styles.recipeHeader}>
            <Text style={styles.recipeName}>{recipeName}</Text>
            <View style={[styles.categoryBadge, { backgroundColor: Colors.Primary + '20' }]}>
              <Text style={[styles.categoryText, { color: Colors.Primary }]}>
                {category}
              </Text>
            </View>
          </View>

          {/* Ingredients Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="list" size={20} color={Colors.Primary} />
              <Text style={styles.sectionTitle}>Ingredients</Text>
            </View>
            <View style={styles.sectionContent}>
              <Text style={styles.description}>
                {String(ingredients).split('\n').map((line, index) => (
                  <Text key={index}>
                    {line.trim() ? `• ${line.trim()}\n` : '\n'}
                  </Text>
                ))}
              </Text>
            </View>
          </View>

          {/* Steps Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="footsteps" size={20} color={Colors.Primary} />
              <Text style={styles.sectionTitle}>Cooking Steps</Text>
            </View>
            <View style={styles.sectionContent}>
              <Text style={styles.description}>
                {String(steps).split('\n').map((line, index) => (
                  <Text key={index}>
                    {line.trim() ? `${index + 1}. ${line.trim()}\n\n` : '\n'}
                  </Text>
                ))}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, styles.editButton]}
              onPress={handleEdit}
            >
              <Ionicons name="create-outline" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Edit Recipe</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.deleteButton]}
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickAction} onPress={ handleShare}>
          <Ionicons name="share-social" size={22} color={Colors.Primary} />
          <Text style={styles.quickActionText}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickAction} onPress={handlePrint}>
          <Ionicons name="print" size={22} color={Colors.Primary} />
          <Text style={styles.quickActionText}>Print</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quickAction}>
          <Ionicons name="heart" size={22} color={Colors.Primary} />
          <Text style={styles.quickActionText}>Save</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.05)",
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.Primary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.Text,
    opacity: 0.7,
    marginTop: 2,
  },
  card: {
    margin: 20,
    borderRadius: 24,
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  imageContainer: {
    position: "relative",
  },
  cardImage: {
    width: "100%",
    height: 240,
  },
  imageBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: "rgba(255,255,255,0.95)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    elevation: 2,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.Primary,
  },
  cardContent: {
    padding: 20,
  },
  recipeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  recipeName: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.Text,
    flex: 1,
    marginRight: 12,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "700",
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.Primary,
    marginLeft: 8,
  },
  sectionContent: {
    backgroundColor: "rgba(74, 111, 161, 0.03)",
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.Primary,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.Text,
    opacity: 0.9,
  },
  actionButtons: {
    flexDirection: "row",
    marginTop: 32,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    elevation: 3,
  },
  editButton: {
    backgroundColor: Colors.Primary,
  },
  deleteButton: {
    backgroundColor: "#FF3B30",
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginTop: 16,
  },
  quickAction: {
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    minWidth: 80,
    elevation: 2,
  },
  quickActionText: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
    color: Colors.Primary,
  },
});

export default MyRecipes;