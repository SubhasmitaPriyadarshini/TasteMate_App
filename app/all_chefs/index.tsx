import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";
import Colors from "@/Constants/Color";
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get("window");

interface Chef {
  id: string;
  name: string;
  specialty: string;
  image: string;
  recipes: number;
  rating: number;
  verified: boolean;
  followers?: string;
}

const topChefs: Chef[] = [
  {
    id: "1",
    name: "Sanjeev Kapoor",
    specialty: "North Indian Cuisine",
    image: "https://yt3.googleusercontent.com/rhslYfIZ9tly862bYj2E0teKaLx99isb-bY8QxRsAO35DMqfNHacgwMD0YYRc6ax_XH4WuAIVw%3Ds900-c-k-c0x00ffffff-no-rj",
    recipes: 456,
    rating: 4.9,
    verified: true,
    followers: "21.5k"
  },
  {
    id: "2",
    name: "Vikas Khanna",
    specialty: "Modern Indian Fusion",
    image: "https://www.cookandchefinstitute.com/sites/default/files/styles/800x800/public/vikas_0.jpg?itok=LgwF4fyW",
    recipes: 389,
    rating: 4.8,
    verified: true,
    followers: "19.2k"
  },
  {
    id: "3",
    name: "Ranveer Brar",
    specialty: "Street Food & Regional",
    image: "https://www.smartfood.org/wp-content/uploads/2019/09/Chef-ranveer-resized-891x1024.jpg",
    recipes: 312,
    rating: 4.7,
    verified: true,
    followers: "16.1k"
  },
  {
    id: "4",
    name: "Madhur Jaffrey",
    specialty: "Traditional & Authentic",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200",
    recipes: 278,
    rating: 4.8,
    verified: true,
    followers: "15.8k"
  },
  {
    id: "5",
    name: "Anahita Dhondy",
    specialty: "Parsi & Modern Indian",
    image: "https://www.grandtrunkroadinitiatives.org/wp-content/uploads/2024/02/Manish-Mehrotra-Pic.jpg",
    recipes: 156,
    rating: 4.6,
    verified: true,
    followers: "8.2k"
  }
];

const AllChefs = () => {
  const router = useRouter();
  const [favoriteChefs, setFavoriteChefs] = useState<Chef[]>([]);

  // Load favorites on component mount
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const chefsJson = await AsyncStorage.getItem('favoriteChefs');
      if (chefsJson) {
        setFavoriteChefs(JSON.parse(chefsJson));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  // Check if chef is favorite
  const isChefFavorite = (id: string) => {
    return favoriteChefs.some(chef => chef.id === id);
  };

  // Add to favorites
  const addChefToFavorites = async (chef: Chef) => {
    try {
      const updatedChefs = [...favoriteChefs, chef];
      setFavoriteChefs(updatedChefs);
      await AsyncStorage.setItem('favoriteChefs', JSON.stringify(updatedChefs));
      Alert.alert('Chef Followed', `You are now following ${chef.name}!`);
    } catch (error) {
      console.error('Error saving chef:', error);
    }
  };

  // Remove from favorites
  const removeChefFromFavorites = async (id: string) => {
    try {
      const updatedChefs = favoriteChefs.filter(chef => chef.id !== id);
      setFavoriteChefs(updatedChefs);
      await AsyncStorage.setItem('favoriteChefs', JSON.stringify(updatedChefs));
    } catch (error) {
      console.error('Error removing chef:', error);
    }
  };

  // Handle favorite button press
  const handleFavoritePress = (chef: Chef) => {
    if (isChefFavorite(chef.id)) {
      removeChefFromFavorites(chef.id);
    } else {
      addChefToFavorites(chef);
    }
  };

  const handleBack = () => {
    router.back();
  };

  const handleChefPress = (chef: Chef) => {
    router.push(
      `/chef/${chef.id}?name=${encodeURIComponent(chef.name)}&image=${encodeURIComponent(chef.image)}&specialty=${encodeURIComponent(chef.specialty)}&rating=${encodeURIComponent(chef.rating.toString())}&recipes=${encodeURIComponent(chef.recipes.toString())}&verified=${encodeURIComponent(chef.verified.toString())}&followers=${encodeURIComponent(chef.followers || '')}` as Href
    );
  };

  const renderChef = ({ item }: { item: Chef }) => {
    const isFav = isChefFavorite(item.id);
    
    return (
      <View style={styles.chefCard}>
        <TouchableOpacity 
          style={styles.chefContent}
          onPress={() => handleChefPress(item)}
        >
          <View style={styles.chefImageContainer}>
            <Image source={{ uri: item.image }} style={styles.chefImage} />
            {item.verified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark" size={12} color={Colors.Background} />
              </View>
            )}
          </View>

          <View style={styles.chefDetails}>
            <Text style={styles.chefName}>{item.name}</Text>
            <Text style={styles.chefSpecialty}>{item.specialty}</Text>
            <View style={styles.recipeRow}>
              <Ionicons name="book-outline" size={13} color={Colors.Text} />
              <Text style={styles.recipeText}>{item.recipes} recipes</Text>
            </View>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Favorite Button */}
        <TouchableOpacity 
          style={[
            styles.favoriteButton,
            isFav && styles.favoriteButtonActive
          ]}
          onPress={() => handleFavoritePress(item)}
        >
          <Ionicons 
            name={isFav ? "heart" : "heart-outline"} 
            size={20} 
            color={isFav ? Colors.Primary : Colors.Text} 
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color={Colors.Text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Top Indian Chefs</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={topChefs}
        keyExtractor={(item) => item.id}
        renderItem={renderChef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
};

export default AllChefs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
    paddingHorizontal: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.Text,
  },
  chefCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    position: "relative",
  },
  chefContent: {
    flexDirection: "row",
    flex: 1,
  },
  chefImageContainer: {
    width: 95,
    height: 95,
    borderRadius: 50,
    overflow: "hidden",
  },
  chefImage: {
    width: "100%",
    height: "100%",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 10,
    right: 12,
    backgroundColor: Colors.Primary,
    borderRadius: 10,
    padding: 3,
  },
  chefDetails: {
    marginLeft: 12,
    flex: 1,
    justifyContent: "center",
  },
  chefName: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.Text,
  },
  chefSpecialty: {
    fontSize: 13,
    marginTop: 3,
    color: "#666",
  },
  recipeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  recipeText: {
    marginLeft: 4,
    fontSize: 12,
    color: Colors.Text,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.Text,
  },
  // Favorite Button Styles
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    borderWidth: 1,
    borderColor: `${Colors.Text}20`,
  },
  favoriteButtonActive: {
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
});