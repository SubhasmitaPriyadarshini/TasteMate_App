import React, { useState, useCallback, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  Dimensions,
  ListRenderItem,
  RefreshControl,
  Alert,
  Animated,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Href, useLocalSearchParams, useRouter } from "expo-router";
import Colors from "@/Constants/Color";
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

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

interface QuickRecipe {
  id: string;
  title: string;
  time: string;
  image: string;
  calories: number;
}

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

const Home = () => {
  const router = useRouter();
  const { id, name, description } = useLocalSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "Butter Chicken",
    "Biryani",
    "Paneer Tikka",
  ]);
  
  // Local state for favorites
  const [favoriteRecipes, setFavoriteRecipes] = useState<FeaturedRecipe[]>([]);
  const [favoriteChefs, setFavoriteChefs] = useState<Chef[]>([]);

  const searchInputRef = useRef<TextInput | null>(null);
  const searchAnim = useRef(new Animated.Value(0)).current;

  // Load favorites on component mount
  React.useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const recipesJson = await AsyncStorage.getItem('favoriteRecipes');
      const chefsJson = await AsyncStorage.getItem('favoriteChefs');
      
      if (recipesJson) {
        setFavoriteRecipes(JSON.parse(recipesJson));
      }
      if (chefsJson) {
        setFavoriteChefs(JSON.parse(chefsJson));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  // Check if item is favorite
  const isRecipeFavorite = (id: string) => {
    return favoriteRecipes.some(recipe => recipe.id === id);
  };

  const isChefFavorite = (id: string) => {
    return favoriteChefs.some(chef => chef.id === id);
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
  const removeRecipeFromFavorites = async (id: string) => {
    try {
      const updatedRecipes = favoriteRecipes.filter(recipe => recipe.id !== id);
      setFavoriteRecipes(updatedRecipes);
      await AsyncStorage.setItem('favoriteRecipes', JSON.stringify(updatedRecipes));
    } catch (error) {
      console.error('Error removing recipe:', error);
    }
  };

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
  const handleRecipeFavoritePress = (recipe: FeaturedRecipe) => {
    if (isRecipeFavorite(recipe.id)) {
      removeRecipeFromFavorites(recipe.id);
    } else {
      addRecipeToFavorites(recipe);
    }
  };

  const handleChefFavoritePress = (chef: Chef) => {
    if (isChefFavorite(chef.id)) {
      removeChefFromFavorites(chef.id);
    } else {
      addChefToFavorites(chef);
    }
  };

  // Mock Data
  const featuredRecipes: FeaturedRecipe[] = [
    {
      id: "1",
      title: "Butter Chicken Masala",
      time: "45 mins",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format",
      chef: "Chef Sanjeev Kapoor",
      category: "Dinner",
      difficulty: "Medium",
    },
    {
      id: "2",
      title: "Masala Dosa with Coconut Chutney",
      time: "30 mins",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&auto=format",
      chef: "Chef Vikas Khanna",
      category: "Breakfast",
      difficulty: "Easy",
    },
    {
      id: "3",
      title: "Rogan Josh - Kashmiri Lamb Curry",
      time: "60 mins",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format",
      chef: "Chef Ranveer Brar",
      category: "Dinner",
      difficulty: "Hard",
    },
  ];

  const categories: Category[] = [
    {
      id: "1",
      name: "Breakfast",
      icon: "cafe-outline",
      color: "#FF6B6B",
      description: "Healthy morning recipes",
    },
    {
      id: "2",
      name: "Lunch",
      icon: "restaurant-outline",
      color: "#4ECDC4",
      description: "Quick midday meals",
    },
    {
      id: "3",
      name: "Dinner",
      icon: "moon-outline",
      color: "#45B7D1",
      description: "Hearty evening dishes",
    },
    {
      id: "4",
      name: "Snacks",
      icon: "fast-food-outline",
      color: "#FFA07A",
      description: "Light bites & appetizers",
    },
    {
      id: "5",
      name: "Desserts",
      icon: "ice-cream-outline",
      color: "#BA68C8",
      description: "Sweet treats & desserts",
    },
    {
      id: "6",
      name: "Vegetarian",
      icon: "leaf-outline",
      color: "#78C850",
      description: "Plant-based delights",
    },
  ];

  const quickRecipes: QuickRecipe[] = [
    {
      id: "1",
      title: "Vegetable Pulao",
      time: "20 mins",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&fit=crop&auto=format",
      calories: 350,
    },
    {
      id: "2",
      title: "Samosa",
      time: "25 mins",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&fit=crop&auto=format",
      calories: 260,
    },
    {
      id: "3",
      title: "Fruit Chaat",
      time: "10 mins",
      image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=300&auto=format",
      calories: 150,
    },
    {
      id: "4",
      title: "Masala Chai",
      time: "6 mins",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&auto=format",
      calories: 80,
    },
  ];

  const trendingSearches = [
    "Biryani Recipe",
    "Butter Chicken",
    "Samosa",
    "Gulab Jamun",
    "Paneer Tikka",
    "Dal Makhani",
    "Naan Bread",
    "Chole Bhature",
    "Rasgulla",
    "Tandoori Chicken",
  ];

  const topChefs: Chef[] = [
    {
      id: "1",
      name: "Sanjeev Kapoor",
      specialty: "North Indian Cuisine",
      image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=200&auto=format",
      recipes: 456,
      rating: 4.9,
      verified: true,
      followers: "21.5k",
    },
    {
      id: "2",
      name: "Vikas Khanna",
      specialty: "Modern Indian Fusion",
      image: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=200&auto=format",
      recipes: 389,
      rating: 4.8,
      verified: true,
      followers: "19.2k",
    },
    {
      id: "3",
      name: "Ranveer Brar",
      specialty: "Street Food & Regional",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&auto=format",
      recipes: 312,
      rating: 4.7,
      verified: true,
      followers: "16.1k",
    },
    {
      id: "4",
      name: "Madhur Jaffrey",
      specialty: "Traditional & Authentic",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&auto=format",
      recipes: 278,
      rating: 4.8,
      verified: true,
      followers: "15.8k",
    },
  ];

  // Enhanced functionality
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert("Refreshed!", "Latest recipes loaded.");
    }, 1200);
  }, []);

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
    Animated.timing(searchAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const handleSearchBlur = () => {
    setIsSearchFocused(false);
    Animated.timing(searchAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      if (!recentSearches.includes(searchQuery)) {
        setRecentSearches((prev) => [searchQuery, ...prev.slice(0, 4)]);
      }
      Keyboard.dismiss();
      Alert.alert("Search", `Searching for: ${searchQuery}`);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    searchInputRef.current?.focus();
  };

  const handleRecentSearch = (search: string) => {
    setSearchQuery(search);
    setTimeout(handleSearch, 120);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    Alert.alert("Cleared", "Recent searches cleared.");
  };

  const handleRecipePress = (recipe: FeaturedRecipe) => {
    const Id = encodeURIComponent(recipe.id);
    const Title = encodeURIComponent(recipe.title);
    const Time = encodeURIComponent(recipe.time);
    const Rating = encodeURIComponent(recipe.rating.toString());
    const Image = encodeURIComponent(recipe.image);
    const Chef = encodeURIComponent(recipe.chef);
    const Category = encodeURIComponent(recipe.category);
    const Difficulty = encodeURIComponent(recipe.difficulty);

    router.push(
      `/recipe_details/${Id}?title=${Title}&image=${Image}&time=${Time}&rating=${Rating}&chef=${Chef}&category=${Category}&difficulty=${Difficulty}`
    );
  };

  const handleChefPress = (chef: Chef) => {
    router.push(
      `/chef/${chef.id}?name=${encodeURIComponent(
        chef.name
      )}&image=${encodeURIComponent(chef.image)}&specialty=${encodeURIComponent(
        chef.specialty
      )}&rating=${encodeURIComponent(chef.rating.toString())}&recipes=${encodeURIComponent(
        chef.recipes.toString()
      )}&verified=${encodeURIComponent(chef.verified.toString())}&followers=${encodeURIComponent(
        chef.followers || "N/A"
      )}`
    );
  };

  const handleCategoryPress = (category: Category) => {
    setActiveCategory(category.id);
    router.push(
      `/category/${category.id}?name=${encodeURIComponent(
        category.name
      )}&description=${encodeURIComponent(category.description)}`
    );
  };

  const handleTrendingSearch = (search: string) => {
    setSearchQuery(search);
    setTimeout(handleSearch, 120);
  };

  const handleSeeAllRecipes = () => {
    Alert.alert("All Recipes", "Opening all recipes");
    router.push("/feature_recipe");
  };

  const handleSeeAllChefs = () => {
    router.push("/all_chefs");
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning! 🌅";
    if (hour < 17) return "Good afternoon! ☀️";
    return "Good evening! 🌙";
  };

  // Animated styles for search container
  const searchContainerStyle = {
    ...styles.searchContainer,
    borderColor: searchAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [`${Colors.Text}20`, Colors.Primary],
    }),
    shadowOpacity: searchAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0.1, 0.3],
    }),
    transform: [
      {
        scale: searchAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.02],
        }),
      },
    ],
  };

  const renderFeaturedRecipe: ListRenderItem<FeaturedRecipe> = ({ item }) => {
    const isFav = isRecipeFavorite(item.id);
    
    return (
      <TouchableOpacity style={styles.featuredCard} onPress={() => handleRecipePress(item)}>
        <Image source={{ uri: item.image }} style={styles.featuredImage} />
        <LinearGradient colors={["transparent", "rgba(0,0,0,0.8)"]} style={styles.featuredGradient} />
        
        {/* Favorite Button */}
        <TouchableOpacity 
          style={styles.favoriteButton}
          onPress={() => handleRecipeFavoritePress(item)}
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
              {
                backgroundColor:
                  item.difficulty === "Easy" ? "#4CAF50" : item.difficulty === "Medium" ? "#FF9800" : "#F44336",
              },
            ]}
          >
            {item.difficulty}
          </Text>
        </View>
        <View style={styles.featuredContent}>
          <Text style={styles.featuredTitle}>{item.title}</Text>
          <View style={styles.recipeInfo}>
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={14} color={Colors.Background} />
              <Text style={styles.infoText}>{item.time}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.infoText}>{item.rating}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="restaurant" size={14} color={Colors.Background} />
              <Text style={styles.infoText}>{item.category}</Text>
            </View>
          </View>
          <Text style={styles.chefText}>By {item.chef}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderCategory: ListRenderItem<Category> = ({ item }) => (
    <TouchableOpacity
      style={[styles.categoryCard, activeCategory === item.id && styles.activeCategoryCard]}
      onPress={() => handleCategoryPress(item)}
    >
      <View style={[styles.categoryIcon, { backgroundColor: `${item.color}20` }]}>
        <Ionicons name={item.icon as any} size={24} color={item.color} />
      </View>
      <Text style={styles.categoryText}>{item.name}</Text>
      <Text style={styles.categoryDescription}>{item.description}</Text>
    </TouchableOpacity>
  );

  const renderQuickRecipe: ListRenderItem<QuickRecipe> = ({ item }) => {
    const isFav = isRecipeFavorite(item.id);
    const quickRecipeData: FeaturedRecipe = {
      id: item.id,
      title: item.title,
      time: item.time,
      rating: 4.5,
      image: item.image,
      chef: "TasteMate Chef",
      category: "Quick",
      difficulty: "Easy",
    };
    
    return (
      <TouchableOpacity
        style={styles.quickRecipeCard}
        onPress={() => handleRecipePress(quickRecipeData)}
      >
        <Image source={{ uri: item.image }} style={styles.quickRecipeImage} />
        
        {/* Favorite Button for Quick Recipes */}
        <TouchableOpacity 
          style={styles.quickFavoriteButton}
          onPress={() => handleRecipeFavoritePress(quickRecipeData)}
        >
          <Ionicons 
            name={isFav ? "heart" : "heart-outline"} 
            size={20} 
            color={isFav ? Colors.Primary :Colors.Text} 
          />
        </TouchableOpacity>
        
        <View style={styles.quickRecipeContent}>
          <Text style={styles.quickRecipeTitle}>{item.title}</Text>
          <View style={styles.recipeMeta}>
            <View style={styles.timeBadge}>
              <Ionicons name="time-outline" size={12} color={Colors.Primary} />
              <Text style={styles.timeText}>{item.time}</Text>
            </View>
            <View style={styles.calorieBadge}>
              <Ionicons name="flame-outline" size={12} color="#FF6B6B" />
              <Text style={styles.calorieText}>{item.calories} cal</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderChef: ListRenderItem<Chef> = ({ item }) => {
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
          
          <View style={styles.chefInfo}>
            <View style={styles.chefHeader}>
              <Text style={styles.chefName}>{item.name}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={12} color="#FFD700" />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
            </View>
            <Text style={styles.chefSpecialty}>{item.specialty}</Text>
            <View style={styles.recipeCount}>
              <Ionicons name="book-outline" size={12} color={Colors.Text} />
              <Text style={styles.recipeCountText}>{item.recipes} recipes</Text>
            </View>
          </View>
        </TouchableOpacity>
        
        {/* Favorite Button for Chefs - Now positioned properly */}
        <TouchableOpacity 
          style={[
            styles.chefFavoriteButton,
            isFav && styles.chefFavoriteButtonActive
          ]}
          onPress={() => handleChefFavoritePress(item)}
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.Primary]} tintColor={Colors.Primary} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.subGreeting}>Discover authentic Indian recipes and cooking inspiration</Text>
          </View>
          <TouchableOpacity style={styles.notificationBtn}onPress={()=>router.push('/notification'as Href)}>
            <Ionicons name="notifications-outline" size={24} color={Colors.Text} />
          </TouchableOpacity>
        </View>

        {/* Enhanced Search Bar */}
        <Animated.View style={searchContainerStyle as any}>
          <Ionicons name="search" size={20} color={isSearchFocused ? Colors.Primary : Colors.Text} style={styles.searchIcon} />
          <TextInput
            ref={searchInputRef}
            style={styles.searchInput}
            placeholder="Search Indian recipes, ingredients, chefs..."
            placeholderTextColor={Colors.Text + "60"}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 ? (
            <TouchableOpacity onPress={handleClearSearch} style={{ marginLeft: 8 }}>
              <Ionicons name="close-circle" size={20} color={`${Colors.Text}80`} />
            </TouchableOpacity>
          ) : null}
        </Animated.View>

        {/* Recent Searches */}
        {isSearchFocused && recentSearches.length > 0 && (
          <View style={styles.recentSearchesContainer}>
            <View style={styles.recentSearchesHeader}>
              <Text style={styles.recentSearchesTitle}>Recent Searches</Text>
              <TouchableOpacity onPress={clearRecentSearches}>
                <Text style={styles.clearText}>Clear</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.recentSearchesList}>
              {recentSearches.map((search, index) => (
                <TouchableOpacity key={index} style={styles.recentSearchItem} onPress={() => handleRecentSearch(search)}>
                  <Ionicons name="time-outline" size={16} color={Colors.Text} />
                  <Text style={styles.recentSearchText}>{search}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Featured Recipes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>🍛 Featured Indian Recipes</Text>
              <Text style={styles.sectionSubtitle}>Handpicked traditional and modern Indian dishes</Text>
            </View>
            <TouchableOpacity style={styles.seeAllButton} onPress={handleSeeAllRecipes}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList data={featuredRecipes} renderItem={renderFeaturedRecipe} keyExtractor={(item) => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredList} />
        </View>

        {/* Quick Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>📚 Recipe Categories</Text>
              <Text style={styles.sectionSubtitle}>Browse by meal type and dietary preferences</Text>
            </View>
          </View>
          <FlatList data={categories} renderItem={renderCategory} keyExtractor={(item) => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesList} />
        </View>

        {/* Quick Recipes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>⚡ Quick & Easy Recipes</Text>
              <Text style={styles.sectionSubtitle}>Perfect for busy days - ready in 15 minutes or less</Text>
            </View>
            <TouchableOpacity style={styles.seeAllButton} onPress={handleSeeAllRecipes}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList data={quickRecipes} renderItem={renderQuickRecipe} keyExtractor={(item) => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickRecipesList} />
        </View>

        {/* Trending Searches */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>🔥 Trending Indian Recipes</Text>
              <Text style={styles.sectionSubtitle}>Most searched recipes in TasteMate</Text>
            </View>
          </View>
          <View style={styles.trendingContainer}>
            {trendingSearches.map((search, index) => (
              <TouchableOpacity key={index} style={styles.trendingTag} onPress={() => handleTrendingSearch(search)}>
                <Text style={styles.trendingText}>{search}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Top Indian Chefs */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>👨‍🍳 Top Indian Chefs</Text>
              <Text style={styles.sectionSubtitle}>Learn from the masters of Indian cuisine</Text>
            </View>
            <TouchableOpacity style={styles.seeAllButton} onPress={handleSeeAllChefs}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList data={topChefs} renderItem={renderChef} keyExtractor={(item) => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chefsList} />
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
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
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerContent: {
    flex: 1,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.Text,
    marginBottom: 6,
  },
  subGreeting: {
    fontSize: 16,
    color: Colors.Text,
    opacity: 0.7,
    lineHeight: 22,
  },
  notificationBtn: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: `${Colors.Text}08`,
    marginLeft: 12,
  },
  // Enhanced Search Styles
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.Background,
    marginHorizontal: 16,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 2,
    marginBottom: 24,
    shadowColor: Colors.Primary,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 5,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.Text,
    fontWeight: "500",
    paddingVertical: 2,
  },
  // Favorite Button Styles
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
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
  },
  quickFavoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  // Recent Searches
  recentSearchesContainer: {
    marginHorizontal: 14,
    marginBottom: 24,
    backgroundColor: Colors.Background,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  recentSearchesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  recentSearchesTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.Text,
  },
  clearText: {
    fontSize: 14,
    color: Colors.Primary,
    fontWeight: "500",
  },
  recentSearchesList: {
    gap: 8,
  },
  recentSearchItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: `${Colors.Text}08`,
    borderRadius: 12,
    gap: 12,
  },
  recentSearchText: {
    fontSize: 14,
    color: Colors.Text,
    fontWeight: "500",
  },
  // Section Styles
  section: {
    marginBottom: 36,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitleContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.Text,
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.Text,
    opacity: 0.7,
    lineHeight: 20,
  },
  seeAllButton: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: `${Colors.Primary}10`,
    borderWidth: 1,
    borderColor: `${Colors.Primary}20`,
    minWidth: 80,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.Primary,
    fontWeight: "600",
  },
  // Featured Recipes
  featuredList: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  featuredCard: {
    width: width * 0.78,
    height: 240,
    borderRadius: 20,
    marginRight: 16,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  featuredImage: {
    width: "100%",
    height: "100%",
  },
  featuredGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "70%",
  },
  difficultyBadge: {
    position: "absolute",
    top: 16,
    left: 16,
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: "bold",
    color: Colors.Background,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  featuredContent: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.Background,
    marginBottom: 10,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  recipeInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    flexWrap: "wrap",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: Colors.Background,
    marginLeft: 6,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  chefText: {
    fontSize: 13,
    color: Colors.Background,
    opacity: 0.9,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  // Categories
  categoriesList: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  categoryCard: {
    alignItems: "center",
    marginRight: 16,
    padding: 16,
    borderRadius: 18,
    backgroundColor: Colors.Background,
    borderWidth: 1.5,
    borderColor: `${Colors.Text}15`,
    width: 110,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  activeCategoryCard: {
    borderColor: Colors.Primary,
    shadowColor: Colors.Primary,
    shadowOpacity: 0.15,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.Text,
    marginBottom: 6,
    textAlign: "center",
  },
  categoryDescription: {
    fontSize: 11,
    color: Colors.Text,
    opacity: 0.6,
    textAlign: "center",
    lineHeight: 14,
  },
  // Quick Recipes
  quickRecipesList: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  quickRecipeCard: {
    width: 170,
    marginRight: 16,
    borderRadius: 18,
    backgroundColor: Colors.Background,
    borderWidth: 1.5,
    borderColor: `${Colors.Text}10`,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  quickRecipeImage: {
    width: "100%",
    height: 130,
  },
  quickRecipeContent: {
    padding: 14,
  },
  quickRecipeTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.Text,
    marginBottom: 10,
  },
  recipeMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${Colors.Primary}15`,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  timeText: {
    fontSize: 11,
    color: Colors.Primary,
    fontWeight: "700",
    marginLeft: 4,
  },
  calorieBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${Colors.Secondary}15`,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  calorieText: {
    fontSize: 11,
    color: Colors.Secondary,
    fontWeight: "700",
    marginLeft: 4,
  },
  // Trending Searches
  trendingContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 12,
  },
  trendingTag: {
    backgroundColor: `${Colors.Primary}10`,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: `${Colors.Primary}20`,
  },
  trendingText: {
    fontSize: 13,
    color: Colors.Primary,
    fontWeight: "600",
  },
  // Chefs - Updated styles for better heart icon positioning
  chefsList: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  chefCard: {
    backgroundColor: Colors.Background,
    padding: 16,
    borderRadius: 18,
    marginRight: 16,
    borderWidth: 1.5,
    borderColor: `${Colors.Text}10`,
    width: 300,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
    position: 'relative', // Added for proper positioning
  },
  chefContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  chefImageContainer: {
    position: "relative",
  },
  chefImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 14,
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 0,
    right: 10,
    backgroundColor: Colors.Primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.Background,
  },
  chefInfo: {
    flex: 1,
    marginRight: 40, // Added space for the heart icon
  },
  chefHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  chefName: {
    fontSize: 17,
    fontWeight: "bold",
    color: Colors.Text,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${Colors.Primary}15`,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  ratingText: {
    fontSize: 11,
    color: Colors.Primary,
    fontWeight: "700",
    marginLeft: 3,
  },
  chefSpecialty: {
    fontSize: 13,
    color: Colors.Text,
    opacity: 0.7,
    marginBottom: 8,
  },
  recipeCount: {
    flexDirection: "row",
    alignItems: "center",
  },
  recipeCountText: {
    fontSize: 12,
    color: Colors.Text,
    opacity: 0.6,
    marginLeft: 5,
    fontWeight: "500",
  },
  // Updated Chef Favorite Button
  chefFavoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 1,
    borderColor: `${Colors.Text}20`,
  },
  chefFavoriteButtonActive: {
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  bottomSpacer: {
    height: 30,
  },
});

export default Home;