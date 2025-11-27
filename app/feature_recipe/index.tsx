import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/Constants/Color";
import { Href, useRouter } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get("window");

interface FeaturedRecipe {
  id: string;
  title: string;
  time: string;
  rating: number;
  image: string;
  chef: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

const featuredRecipes: FeaturedRecipe[] = [
  {
    id: "1",
    title: "Spicy Paneer Tikka",
    time: "35 mins",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
    chef: "Chef Sanjeev Kapoor",
    category: "Snack",
    difficulty: "Medium",
  },
  {
    id: "2",
    title: "Classic Margherita Pizza",
    time: "50 mins",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop",
    chef: "Chef Vikas Khanna",
    category: "Lunch",
    difficulty: "Easy",
  },
  {
    id: "3",
    title: "Chocolate Lava Cake",
    time: "40 mins",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop",
    chef: "Chef Ranveer Brar",
    category: "Dessert",
    difficulty: "Hard",
  },
  {
    id: "4",
    title: "Thai Green Curry with Vegetables",
    time: "55 mins",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
    chef: "Chef Sanjeev Kapoor",
    category: "Dinner",
    difficulty: "Medium",
  },
  {
    id: "5",
    title: "Blueberry Pancakes",
    time: "25 mins",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
    chef: "Chef Vikas Khanna",
    category: "Breakfast",
    difficulty: "Easy",
  },
];

const ViewAllFeatured: React.FC = () => {
  const router = useRouter();
  const [favoriteRecipes, setFavoriteRecipes] = useState<FeaturedRecipe[]>([]);

  // Load favorites on component mount
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const recipesJson = await AsyncStorage.getItem('favoriteRecipes');
      if (recipesJson) {
        setFavoriteRecipes(JSON.parse(recipesJson));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  // Check if item is favorite
  const isRecipeFavorite = (id: string) => {
    return favoriteRecipes.some(recipe => recipe.id === id);
  };

  // Add to favorites
  const addRecipeToFavorites = async (recipe: FeaturedRecipe) => {
    try {
      const updatedRecipes = [...favoriteRecipes, recipe];
      setFavoriteRecipes(updatedRecipes);
      await AsyncStorage.setItem('favoriteRecipes', JSON.stringify(updatedRecipes));
      Alert.alert('Added to Favorites', `${recipe.title} has been added to your favorites!`);
    } catch (error) {
      console.error('Error saving recipe:', error);
    }
  };

  // Remove from favorites
  const removeRecipeFromFavorites = async (id: string) => {
    try {
      const updatedRecipes = favoriteRecipes.filter(recipe => recipe.id !== id);
      setFavoriteRecipes(updatedRecipes);
      await AsyncStorage.setItem('favoriteRecipes', JSON.stringify(updatedRecipes));
    } catch (error) {
      console.error('Error removing recipe:', error);
    }
  };

  // Handle favorite button press
  const handleFavoritePress = (recipe: FeaturedRecipe) => {
    if (isRecipeFavorite(recipe.id)) {
      removeRecipeFromFavorites(recipe.id);
    } else {
      addRecipeToFavorites(recipe);
    }
  };

  const handleRecipePress = (recipe: FeaturedRecipe) => {
    const Id=encodeURIComponent(recipe.id);
    const Title = encodeURIComponent(recipe.title);
    const Time=encodeURIComponent(recipe.time);
    const Rating=encodeURIComponent(recipe.rating.toString());
    const Image = encodeURIComponent(recipe.image);
    const Chef=encodeURIComponent(recipe.chef);
    const Category=encodeURIComponent(recipe.category);
    const Difficulty=encodeURIComponent(recipe.difficulty);

    router.push(
      `/recipe_details/${Id}?title=${Title}&image=${Image}&time=${Time}&rating=${Rating}&chef=${Chef}&category=${Category}&difficulty=${Difficulty}`as Href
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "#4CAF50";
      case "Medium":
        return Colors.Primary;
      case "Hard":
        return "#D32F2F";
      default:
        return Colors.Primary;
    }
  };

  const renderRecipe = ({ item }: { item: FeaturedRecipe }) => {
    const isFav = isRecipeFavorite(item.id);
    
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleRecipePress(item)}
        activeOpacity={0.8}
      >
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.image }} style={styles.image} />
          
          {/* Favorite Button */}
          <TouchableOpacity 
            style={styles.favoriteButton}
            onPress={() => handleFavoritePress(item)}
          >
            <Ionicons 
              name={isFav ? "heart" : "heart-outline"} 
              size={24} 
              color={isFav ? Colors.Primary : Colors.Text} 
            />
          </TouchableOpacity>
          
          <View style={styles.difficultyBadge}>
            <Text
              style={[
                styles.difficultyText,
                { backgroundColor: getDifficultyColor(item.difficulty) },
              ]}
            >
              {item.difficulty}
            </Text>
          </View>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        
        <View style={styles.content}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.chef}>By {item.chef}</Text>
          
          <View style={styles.metaContainer}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color={Colors.Secondary} />
              <Text style={styles.metaItemText}>{item.time}</Text>
            </View>
            
            <View style={styles.metaItem}>
              <Ionicons name="restaurant-outline" size={16} color={Colors.Secondary} />
              <Text style={styles.metaItemText}>{item.category}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.Text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Featured Recipes</Text>
        <View style={styles.placeholder} />
      </View>

      <FlatList
        data={featuredRecipes}
        renderItem={renderRecipe}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.Background,
    borderBottomWidth: 1,
    borderBottomColor: `${Colors.Secondary}20`,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.Text,
  },
  placeholder: {
    width: 32,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: Colors.Background,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: `${Colors.Secondary}30`,
    shadowColor: Colors.Secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 200,
  },
  // Favorite Button Styles
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
    zIndex: 10,
  },
  difficultyBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    zIndex: 5,
  },
  difficultyText: {
    fontSize: 12,
    color: Colors.Background,
    fontWeight: "700",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: "hidden",
  },
  ratingBadge: {
    position: "absolute",
    top: 60, // Moved down to avoid overlapping with favorite button
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 5,
  },
  ratingText: {
    fontSize: 12,
    color: Colors.Background,
    fontWeight: "600",
    marginLeft: 4,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.Text,
    marginBottom: 4,
  },
  chef: {
    fontSize: 14,
    color: Colors.Secondary,
    marginBottom: 12,
    fontWeight: "500",
  },
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${Colors.Primary}15`,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 4,
    justifyContent: "center",
  },
  metaItemText: {
    fontSize: 13,
    color: Colors.Secondary,
    fontWeight: "600",
    marginLeft: 6,
  },
  separator: {
    height: 20,
  },
});

export default ViewAllFeatured;