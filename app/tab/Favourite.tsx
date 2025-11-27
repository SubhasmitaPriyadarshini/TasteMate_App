import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  RefreshControl,
  Alert,
  Dimensions,
  TextInput,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useFocusEffect } from "expo-router";
import Colors from "@/Constants/Color";
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get("window");

interface FavoriteRecipe {
  id: string;
  title: string;
  time: string;
  rating: number;
  image: string;
  chef: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  savedDate: string;
  notes?: string;
}

interface FavoriteChef {
  id: string;
  name: string;
  specialty: string;
  image: string;
  recipes: number;
  rating: number;
  verified: boolean;
  followers?: string;
}

type SortOption = "newest" | "oldest" | "rating" | "name";
type CategoryFilter = string[];
type DifficultyFilter = ("Easy" | "Medium" | "Hard")[];

const Favourite = () => {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"all" | "recipes" | "chefs">("all");
  
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  
  // Filter modal state
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  
  // Filter states
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [selectedCategories, setSelectedCategories] = useState<CategoryFilter>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<DifficultyFilter>([]);
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);

  // Local state for favorites
  const [favoriteRecipes, setFavoriteRecipes] = useState<FavoriteRecipe[]>([]);
  const [favoriteChefs, setFavoriteChefs] = useState<FavoriteChef[]>([]);

  // Available categories and difficulties from current favorites
  const availableCategories = Array.from(new Set(favoriteRecipes.map(recipe => recipe.category)));
  const availableDifficulties: DifficultyFilter = ["Easy", "Medium", "Hard"];

  // Load favorites when screen focuses
  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  // Also load on initial mount
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      console.log('Loading favorites...');
      const recipesJson = await AsyncStorage.getItem('favoriteRecipes');
      const chefsJson = await AsyncStorage.getItem('favoriteChefs');
      
      console.log('Recipes from storage:', recipesJson);
      console.log('Chefs from storage:', chefsJson);
      
      if (recipesJson) {
        const parsedRecipes = JSON.parse(recipesJson);
        console.log('Parsed recipes:', parsedRecipes);
        
        // Ensure all recipes have the required structure
        const validatedRecipes = parsedRecipes.map((recipe: any) => ({
          id: recipe.id,
          title: recipe.title || 'Unknown Recipe',
          time: recipe.time || 'Unknown Time',
          rating: recipe.rating || 4.0,
          image: recipe.image || 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
          chef: recipe.chef || 'Unknown Chef',
          category: recipe.category || 'General',
          difficulty: recipe.difficulty || 'Medium',
          savedDate: recipe.savedDate || new Date().toISOString().split('T')[0],
          notes: recipe.notes || ''
        }));
        
        setFavoriteRecipes(validatedRecipes);
      } else {
        setFavoriteRecipes([]);
      }
      
      if (chefsJson) {
        const parsedChefs = JSON.parse(chefsJson);
        console.log('Parsed chefs:', parsedChefs);
        
        // Ensure all chefs have the required structure
        const validatedChefs = parsedChefs.map((chef: any) => ({
          id: chef.id,
          name: chef.name || 'Unknown Chef',
          specialty: chef.specialty || 'Indian Cuisine',
          image: chef.image || 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200',
          recipes: chef.recipes || 0,
          rating: chef.rating || 4.0,
          verified: chef.verified || false,
          followers: chef.followers || '0'
        }));
        
        setFavoriteChefs(validatedChefs);
      } else {
        setFavoriteChefs([]);
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
      Alert.alert('Error', 'Failed to load favorites');
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadFavorites().finally(() => {
      setRefreshing(false);
      Alert.alert("Refreshed!", "Your favorites are up to date.");
    });
  }, []);

  // Clear all favorites
  const clearAllFavorites = () => {
    Alert.alert(
      "Clear All Favorites",
      "Are you sure you want to remove all favorites? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('favoriteRecipes');
              await AsyncStorage.removeItem('favoriteChefs');
              setFavoriteRecipes([]);
              setFavoriteChefs([]);
              Alert.alert("Cleared", "All favorites have been removed.");
            } catch (error) {
              console.error('Error clearing favorites:', error);
              Alert.alert('Error', 'Failed to clear favorites');
            }
          },
        },
      ]
    );
  };

  // Filter and sort functions
  const sortRecipes = (recipes: FavoriteRecipe[]): FavoriteRecipe[] => {
    return [...recipes].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.savedDate).getTime() - new Date(a.savedDate).getTime();
        case "oldest":
          return new Date(a.savedDate).getTime() - new Date(b.savedDate).getTime();
        case "rating":
          return b.rating - a.rating;
        case "name":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });
  };

  const sortChefs = (chefs: FavoriteChef[]): FavoriteChef[] => {
    return [...chefs].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "name":
          return a.name.localeCompare(b.name);
        case "newest":
        case "oldest":
        default:
          return 0;
      }
    });
  };

  const filterRecipes = (recipes: FavoriteRecipe[]): FavoriteRecipe[] => {
    return recipes.filter(recipe => {
      // Search filter
      const matchesSearch = 
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.chef.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (recipe.notes && recipe.notes.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category filter
      const matchesCategory = selectedCategories.length === 0 || 
        selectedCategories.includes(recipe.category);

      // Difficulty filter
      const matchesDifficulty = selectedDifficulties.length === 0 || 
        selectedDifficulties.includes(recipe.difficulty);

      // Rating filter
      const matchesRating = recipe.rating >= minRating;

      return matchesSearch && matchesCategory && matchesDifficulty && matchesRating;
    });
  };

  const filterChefs = (chefs: FavoriteChef[]): FavoriteChef[] => {
    return chefs.filter(chef => {
      // Search filter
      const matchesSearch = 
        chef.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chef.specialty.toLowerCase().includes(searchQuery.toLowerCase());

      // Verified filter
      const matchesVerified = !showVerifiedOnly || chef.verified;

      // Rating filter
      const matchesRating = chef.rating >= minRating;

      return matchesSearch && matchesVerified && matchesRating;
    });
  };

  // Apply filters and sorting
  const filteredAndSortedRecipes = sortRecipes(filterRecipes(favoriteRecipes));
  const filteredAndSortedChefs = sortChefs(filterChefs(favoriteChefs));

  // Clear all filters
  const clearAllFilters = () => {
    setSortBy("newest");
    setSelectedCategories([]);
    setSelectedDifficulties([]);
    setShowVerifiedOnly(false);
    setMinRating(0);
    setIsFilterModalVisible(false);
  };

  // Toggle category selection
  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  // Toggle difficulty selection
  const toggleDifficulty = (difficulty: "Easy" | "Medium" | "Hard") => {
    setSelectedDifficulties(prev =>
      prev.includes(difficulty)
        ? prev.filter(d => d !== difficulty)
        : [...prev, difficulty]
    );
  };

  const handleRecipePress = (recipe: FavoriteRecipe) => {
    const params = new URLSearchParams({
      id: recipe.id,
      title: recipe.title,
      image: recipe.image,
      time: recipe.time,
      rating: recipe.rating.toString(),
      chef: recipe.chef,
      category: recipe.category,
      difficulty: recipe.difficulty,
    }).toString();

    router.push(`/recipe_details/${recipe.id}?${params}`);
  };

  const handleChefPress = (chef: FavoriteChef) => {
    const params = new URLSearchParams({
      name: chef.name,
      image: chef.image,
      specialty: chef.specialty,
      rating: chef.rating.toString(),
      recipes: chef.recipes.toString(),
      verified: chef.verified.toString(),
      followers: chef.followers || "N/A",
    }).toString();

    router.push(`/chef/${chef.id}?${params}`);
  };

  const removeRecipeFromFavorites = async (id: string) => {
    try {
      const updatedRecipes = favoriteRecipes.filter(recipe => recipe.id !== id);
      setFavoriteRecipes(updatedRecipes);
      await AsyncStorage.setItem('favoriteRecipes', JSON.stringify(updatedRecipes));
      console.log('Recipe removed, updated favorites:', updatedRecipes);
    } catch (error) {
      console.error('Error removing recipe:', error);
    }
  };

  const removeChefFromFavorites = async (id: string) => {
    try {
      const updatedChefs = favoriteChefs.filter(chef => chef.id !== id);
      setFavoriteChefs(updatedChefs);
      await AsyncStorage.setItem('favoriteChefs', JSON.stringify(updatedChefs));
      console.log('Chef removed, updated favorites:', updatedChefs);
    } catch (error) {
      console.error('Error removing chef:', error);
    }
  };

  const removeFromFavorites = (id: string, type: "recipe" | "chef") => {
    Alert.alert(
      "Remove Favorite",
      `Are you sure you want to remove this ${type} from favorites?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => {
            if (type === "recipe") {
              removeRecipeFromFavorites(id);
              Alert.alert("Removed", "Recipe removed from favorites");
            } else {
              removeChefFromFavorites(id);
              Alert.alert("Removed", "Chef removed from favorites");
            }
          },
        },
      ]
    );
  };

  const addNoteToRecipe = async (recipeId: string) => {
    const currentRecipe = favoriteRecipes.find(recipe => recipe.id === recipeId);
    
    Alert.prompt(
      "Add Note",
      "Add a personal note to this recipe:",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Save",
          onPress: async (note: any) => {
            if (note) {
              const updatedRecipes = favoriteRecipes.map(recipe =>
                recipe.id === recipeId ? { ...recipe, notes: note } : recipe
              );
              setFavoriteRecipes(updatedRecipes);
              
              // Save to AsyncStorage
              try {
                await AsyncStorage.setItem('favoriteRecipes', JSON.stringify(updatedRecipes));
                Alert.alert("Success", "Note added to recipe!");
              } catch (error) {
                console.error('Error saving note:', error);
                Alert.alert('Error', 'Failed to save note');
              }
            }
          },
        },
      ],
      "plain-text",
      currentRecipe?.notes || ''
    );
  };



  const renderRecipeItem = ({ item }: { item: FavoriteRecipe }) => (
    <TouchableOpacity 
      style={styles.recipeCard}
      onPress={() => handleRecipePress(item)}
    >
      <Image source={{ uri: item.image }} style={styles.recipeImage} />
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.8)"]}
        style={styles.recipeGradient}
      />
      
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeFromFavorites(item.id, "recipe")}
      >
        <Ionicons name="heart" size={20} color={Colors.Background} />
      </TouchableOpacity>

      <View style={styles.difficultyBadge}>
        <Text
          style={[
            styles.difficultyText,
            {
              backgroundColor:
                item.difficulty === "Easy" ? "#4CAF50" : 
                item.difficulty === "Medium" ? "#FF9800" : "#F44336",
            },
          ]}
        >
          {item.difficulty}
        </Text>
      </View>

      <View style={styles.recipeContent}>
        <Text style={styles.recipeTitle}>{item.title}</Text>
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
        
        {item.notes && (
          <View style={styles.notesContainer}>
            <Ionicons name="document-text-outline" size={12} color={Colors.Background} />
            <Text style={styles.notesText} numberOfLines={1}>{item.notes}</Text>
          </View>
        )}

        <View style={styles.recipeActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => addNoteToRecipe(item.id)}
          >
            <Ionicons name="pencil-outline" size={16} color={Colors.Background} />
          </TouchableOpacity>
          <Text style={styles.savedDate}>
            Saved on {item.savedDate ? new Date(item.savedDate).toLocaleDateString() : 'Recently'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderChefItem = ({ item }: { item: FavoriteChef }) => (
    <View style={styles.chefCard}>
      <View style={styles.chefHeader}>
        <TouchableOpacity 
          style={styles.chefInfoContainer}
          onPress={() => handleChefPress(item)}
        >
          <Image source={{ uri: item.image }} style={styles.chefImage} />
          <View style={styles.chefDetails}>
            <View style={styles.chefNameContainer}>
              <Text style={styles.chefName}>{item.name}</Text>
              {item.verified && (
                <Ionicons name="checkmark-circle" size={16} color={Colors.Primary} />
              )}
            </View>
            <Text style={styles.chefSpecialty}>{item.specialty}</Text>
            <View style={styles.chefStats}>
              <View style={styles.stat}>
                <Ionicons name="star" size={12} color="#FFD700" />
                <Text style={styles.statText}>{item.rating}</Text>
              </View>
              <View style={styles.stat}>
                <Ionicons name="book-outline" size={12} color={Colors.Text} />
                <Text style={styles.statText}>{item.recipes} recipes</Text>
              </View>
              {item.followers && (
                <View style={styles.stat}>
                  <Ionicons name="people-outline" size={12} color={Colors.Text} />
                  <Text style={styles.statText}>{item.followers}</Text>
                </View>
              )}
            </View>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.removeChefButton}
          onPress={() => removeFromFavorites(item.id, "chef")}
        >
          <Ionicons name="heart" size={20} color={Colors.Primary} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const EmptyState = ({ type }: { type: "recipes" | "chefs" | "all" }) => (
    <View style={styles.emptyState}>
      <Ionicons name="heart-outline" size={64} color={`${Colors.Text}30`} />
      <Text style={styles.emptyStateTitle}>
        No {type === "all" ? "Favorites" : type} Yet
      </Text>
      <Text style={styles.emptyStateText}>
        {type === "recipes" 
          ? "Save your favorite recipes to find them easily later!"
          : type === "chefs"
          ? "Follow your favorite chefs to see them here!"
          : "Start saving recipes and following chefs to build your collection!"
        }
      </Text>
      <TouchableOpacity 
        style={styles.exploreButton}
        onPress={() => router.push("/feature_recipe")}
      >
        <Text style={styles.exploreButtonText}>Explore Recipes</Text>
      </TouchableOpacity>
    </View>
  );

  const FilterModal = () => (
    <Modal
      visible={isFilterModalVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setIsFilterModalVisible(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Filter & Sort</Text>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => setIsFilterModalVisible(false)}
          >
            <Ionicons name="close" size={24} color={Colors.Text} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalContent}>
          {/* Sort Options */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Sort By</Text>
            <View style={styles.sortOptions}>
              {[
                { key: "newest" as SortOption, label: "Newest First" },
                { key: "oldest" as SortOption, label: "Oldest First" },
                { key: "rating" as SortOption, label: "Highest Rating" },
                { key: "name" as SortOption, label: "Name (A-Z)" },
              ].map((option) => (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.sortOption,
                    sortBy === option.key && styles.activeSortOption,
                  ]}
                  onPress={() => setSortBy(option.key)}
                >
                  <Text style={[
                    styles.sortOptionText,
                    sortBy === option.key && styles.activeSortOptionText,
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Category Filter */}
          {(activeFilter === "all" || activeFilter === "recipes") && (
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Categories</Text>
              <View style={styles.categoryGrid}>
                {availableCategories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryChip,
                      selectedCategories.includes(category) && styles.activeCategoryChip,
                    ]}
                    onPress={() => toggleCategory(category)}
                  >
                    <Text style={[
                      styles.categoryChipText,
                      selectedCategories.includes(category) && styles.activeCategoryChipText,
                    ]}>
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Difficulty Filter */}
          {(activeFilter === "all" || activeFilter === "recipes") && (
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Difficulty</Text>
              <View style={styles.difficultyOptions}>
                {availableDifficulties.map((difficulty) => (
                  <TouchableOpacity
                    key={difficulty}
                    style={[
                      styles.difficultyChip,
                      selectedDifficulties.includes(difficulty) && styles.activeDifficultyChip,
                    ]}
                    onPress={() => toggleDifficulty(difficulty)}
                  >
                    <Text style={[
                      styles.difficultyChipText,
                      selectedDifficulties.includes(difficulty) && styles.activeDifficultyChipText,
                    ]}>
                      {difficulty}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Chef-specific Filters */}
          {(activeFilter === "all" || activeFilter === "chefs") && (
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Chef Filters</Text>
              <TouchableOpacity
                style={styles.checkboxRow}
                onPress={() => setShowVerifiedOnly(!showVerifiedOnly)}
              >
                <View style={[
                  styles.checkbox,
                  showVerifiedOnly && styles.checkedCheckbox,
                ]}>
                  {showVerifiedOnly && (
                    <Ionicons name="checkmark" size={16} color={Colors.Background} />
                  )}
                </View>
                <Text style={styles.checkboxLabel}>Verified Chefs Only</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Rating Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Minimum Rating</Text>
            <View style={styles.ratingOptions}>
              {[0, 1, 2, 3, 4, 5].map((rating) => (
                <TouchableOpacity
                  key={rating}
                  style={[
                    styles.ratingChip,
                    minRating === rating && styles.activeRatingChip,
                  ]}
                  onPress={() => setMinRating(rating)}
                >
                  <Text style={[
                    styles.ratingChipText,
                    minRating === rating && styles.activeRatingChipText,
                  ]}>
                    {rating === 0 ? "Any" : `${rating}+`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        <View style={styles.modalFooter}>
          <TouchableOpacity 
            style={styles.clearFiltersButton}
            onPress={clearAllFilters}
          >
            <Text style={styles.clearFiltersText}>Clear All Filters</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.applyFiltersButton}
            onPress={() => setIsFilterModalVisible(false)}
          >
            <Text style={styles.applyFiltersText}>Apply Filters</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.Primary]}
            tintColor={Colors.Primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>My Favorites</Text>
            <Text style={styles.subtitle}>
              {favoriteRecipes.length} recipes • {favoriteChefs.length} chefs
            </Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => setIsSearchVisible(!isSearchVisible)}
            >
              <Ionicons name="search-outline" size={24} color={Colors.Text} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => setIsFilterModalVisible(true)}
            >
              <Ionicons name="filter-outline" size={24} color={Colors.Text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        {isSearchVisible && (
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={`${Colors.Text}60`} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search recipes, chefs, categories..."
              placeholderTextColor={`${Colors.Text}60`}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus={true}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity 
                style={styles.clearSearchButton}
                onPress={() => setSearchQuery('')}
              >
                <Ionicons name="close-circle" size={20} color={`${Colors.Text}60`} />
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Active Filters Indicator */}
        {(searchQuery.length > 0 || selectedCategories.length > 0 || selectedDifficulties.length > 0 || showVerifiedOnly || minRating > 0) && (
          <View style={styles.activeFiltersContainer}>
            <Text style={styles.activeFiltersText}>Active filters:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.activeFiltersScroll}>
              {searchQuery.length > 0 && (
                <View style={styles.activeFilterChip}>
                  <Text style={styles.activeFilterChipText}>Search: "{searchQuery}"</Text>
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Ionicons name="close" size={14} color={Colors.Text} />
                  </TouchableOpacity>
                </View>
              )}
              {selectedCategories.map(category => (
                <View key={category} style={styles.activeFilterChip}>
                  <Text style={styles.activeFilterChipText}>{category}</Text>
                  <TouchableOpacity onPress={() => toggleCategory(category)}>
                    <Ionicons name="close" size={14} color={Colors.Text} />
                  </TouchableOpacity>
                </View>
              ))}
              {selectedDifficulties.map(difficulty => (
                <View key={difficulty} style={styles.activeFilterChip}>
                  <Text style={styles.activeFilterChipText}>{difficulty}</Text>
                  <TouchableOpacity onPress={() => toggleDifficulty(difficulty)}>
                    <Ionicons name="close" size={14} color={Colors.Text} />
                  </TouchableOpacity>
                </View>
              ))}
              {showVerifiedOnly && (
                <View style={styles.activeFilterChip}>
                  <Text style={styles.activeFilterChipText}>Verified Only</Text>
                  <TouchableOpacity onPress={() => setShowVerifiedOnly(false)}>
                    <Ionicons name="close" size={14} color={Colors.Text} />
                  </TouchableOpacity>
                </View>
              )}
              {minRating > 0 && (
                <View style={styles.activeFilterChip}>
                  <Text style={styles.activeFilterChipText}>Rating: {minRating}+</Text>
                  <TouchableOpacity onPress={() => setMinRating(0)}>
                    <Ionicons name="close" size={14} color={Colors.Text} />
                  </TouchableOpacity>
                </View>
              )}
              <TouchableOpacity 
                style={styles.clearAllFiltersChip}
                onPress={clearAllFilters}
              >
                <Text style={styles.clearAllFiltersText}>Clear All</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          {[
            { key: "all" as const, label: "All", count: favoriteRecipes.length + favoriteChefs.length },
            { key: "recipes" as const, label: "Recipes", count: favoriteRecipes.length },
            { key: "chefs" as const, label: "Chefs", count: favoriteChefs.length },
          ].map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterTab,
                activeFilter === filter.key && styles.activeFilterTab,
              ]}
              onPress={() => setActiveFilter(filter.key)}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === filter.key && styles.activeFilterText,
                ]}
              >
                {filter.label}
              </Text>
              <View style={[
                styles.countBadge,
                activeFilter === filter.key && styles.activeCountBadge,
              ]}>
                <Text style={styles.countText}>{filter.count}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        <View style={styles.content}>
          {(activeFilter === "all" || activeFilter === "recipes") && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  Saved Recipes ({filteredAndSortedRecipes.length})
                </Text>
                {favoriteRecipes.length > 0 && (
                  <TouchableOpacity 
                    style={styles.clearSectionButton}
                    onPress={() => {
                      Alert.alert(
                        "Clear All Recipes",
                        "Remove all saved recipes?",
                        [
                          { text: "Cancel", style: "cancel" },
                          {
                            text: "Clear",
                            style: "destructive",
                            onPress: async () => {
                              await AsyncStorage.removeItem('favoriteRecipes');
                              setFavoriteRecipes([]);
                            }
                          }
                        ]
                      );
                    }}
                  >
                    <Text style={styles.clearSectionText}>Clear All</Text>
                  </TouchableOpacity>
                )}
              </View>
              {filteredAndSortedRecipes.length > 0 ? (
                <FlatList
                  data={filteredAndSortedRecipes}
                  renderItem={renderRecipeItem}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.recipesList}
                />
              ) : favoriteRecipes.length > 0 ? (
                <View style={styles.noResults}>
                  <Ionicons name="search-outline" size={48} color={`${Colors.Text}30`} />
                  <Text style={styles.noResultsText}>No recipes match your search and filters</Text>
                </View>
              ) : (
                <EmptyState type="recipes" />
              )}
            </View>
          )}

          {(activeFilter === "all" || activeFilter === "chefs") && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  Favorite Chefs ({filteredAndSortedChefs.length})
                </Text>
                {favoriteChefs.length > 0 && (
                  <TouchableOpacity 
                    style={styles.clearSectionButton}
                    onPress={() => {
                      Alert.alert(
                        "Clear All Chefs",
                        "Remove all followed chefs?",
                        [
                          { text: "Cancel", style: "cancel" },
                          {
                            text: "Clear",
                            style: "destructive",
                            onPress: async () => {
                              await AsyncStorage.removeItem('favoriteChefs');
                              setFavoriteChefs([]);
                            }
                          }
                        ]
                      );
                    }}
                  >
                    <Text style={styles.clearSectionText}>Clear All</Text>
                  </TouchableOpacity>
                )}
              </View>
              {filteredAndSortedChefs.length > 0 ? (
                <FlatList
                  data={filteredAndSortedChefs}
                  renderItem={renderChefItem}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.chefsList}
                />
              ) : favoriteChefs.length > 0 ? (
                <View style={styles.noResults}>
                  <Ionicons name="search-outline" size={48} color={`${Colors.Text}30`} />
                  <Text style={styles.noResultsText}>No chefs match your search and filters</Text>
                </View>
              ) : (
                <EmptyState type="chefs" />
              )}
            </View>
          )}

          {activeFilter === "all" && favoriteRecipes.length === 0 && favoriteChefs.length === 0 && (
            <EmptyState type="all" />
          )}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Filter Modal */}
      <FilterModal />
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.Text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.Text,
    opacity: 0.7,
  },
  headerIcons: {
    flexDirection: "row",
    gap: 12,
  },
  iconButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: `${Colors.Text}08`,
  },
  // Search Styles
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${Colors.Text}08`,
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: `${Colors.Text}15`,
  },
  searchIcon: {
    // marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.Text,
  },
  clearSearchButton: {
    padding: 4,
  },
  // Active Filters Styles
  activeFiltersContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  activeFiltersText: {
    fontSize: 14,
    color: Colors.Text,
    opacity: 0.7,
    marginBottom: 8,
  },
  activeFiltersScroll: {
    flexDirection: "row",
  },
  activeFilterChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${Colors.Primary}15`,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    gap: 6,
  },
  activeFilterChipText: {
    fontSize: 12,
    color: Colors.Primary,
    fontWeight: "500",
  },
  clearAllFiltersChip: {
    backgroundColor: `${Colors.Text}15`,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  clearAllFiltersText: {
    fontSize: 12,
    color: Colors.Text,
    fontWeight: "500",
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 8,
  },
  filterTab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: `${Colors.Text}08`,
    gap: 8,
  },
  activeFilterTab: {
    backgroundColor: Colors.Primary,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.Text,
  },
  activeFilterText: {
    color: Colors.Background,
  },
  countBadge: {
    backgroundColor: `${Colors.Text}15`,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  activeCountBadge: {
    backgroundColor: `${Colors.Background}30`,
  },
  countText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.Text,
  },
  content: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.Text,
  },
  clearSectionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: `${Colors.Primary}10`,
    borderRadius: 8,
  },
  clearSectionText: {
    fontSize: 12,
    color: Colors.Primary,
    fontWeight: "600",
  },
  recipesList: {
    gap: 16,
  },
  chefsList: {
    gap: 12,
  },
  recipeCard: {
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
    height: 200,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  recipeImage: {
    width: "100%",
    height: "100%",
  },
  recipeGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "70%",
  },
  removeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: Colors.Primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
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
  recipeContent: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.Background,
    marginBottom: 8,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  recipeInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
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
    marginBottom: 6,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  notesContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  notesText: {
    fontSize: 12,
    color: Colors.Background,
    marginLeft: 6,
    fontStyle: "italic",
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  recipeActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionButton: {
    padding: 6,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 8,
  },
  savedDate: {
    fontSize: 11,
    color: Colors.Background,
    opacity: 0.8,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  chefCard: {
    backgroundColor: Colors.Background,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: `${Colors.Text}10`,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  chefHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  chefInfoContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  chefImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  chefDetails: {
    flex: 1,
  },
  chefNameContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  chefName: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.Text,
  },
  chefSpecialty: {
    fontSize: 14,
    color: Colors.Text,
    opacity: 0.7,
    marginBottom: 8,
  },
  chefStats: {
    flexDirection: "row",
    gap: 12,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: Colors.Text,
    opacity: 0.8,
  },
  removeChefButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: `${Colors.Primary}10`,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.Text,
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
  },
  emptyStateText: {
    fontSize: 14,
    color: Colors.Text,
    opacity: 0.7,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
  },
  exploreButton: {
    backgroundColor: Colors.Primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.Background,
  },
  noResults: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 16,
    color: Colors.Text,
    opacity: 0.7,
    marginTop: 12,
    textAlign: "center",
  },
  bottomSpacer: {
    height: 30,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.Background,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: `${Colors.Text}10`,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.Text,
  },
  closeButton: {
    padding: 4,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: `${Colors.Text}10`,
    gap: 12,
  },
  clearFiltersButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: `${Colors.Text}08`,
    borderRadius: 12,
    alignItems: "center",
  },
  clearFiltersText: {
    fontSize: 16,
    color: Colors.Text,
    fontWeight: "600",
  },
  applyFiltersButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: Colors.Primary,
    borderRadius: 12,
    alignItems: "center",
  },
  applyFiltersText: {
    fontSize: 16,
    color: Colors.Background,
    fontWeight: "600",
  },
  // Filter Section Styles
  filterSection: {
    marginBottom: 24,
  },
  filterSectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.Text,
    marginBottom: 12,
  },
  sortOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  sortOption: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: `${Colors.Text}08`,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
  },
  activeSortOption: {
    backgroundColor: Colors.Primary,
    borderColor: Colors.Primary,
  },
  sortOptionText: {
    fontSize: 14,
    color: Colors.Text,
    fontWeight: "500",
  },
  activeSortOptionText: {
    color: Colors.Background,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: `${Colors.Text}08`,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
  },
  activeCategoryChip: {
    backgroundColor: Colors.Primary,
    borderColor: Colors.Primary,
  },
  categoryChipText: {
    fontSize: 14,
    color: Colors.Text,
    fontWeight: "500",
  },
  activeCategoryChipText: {
    color: Colors.Background,
  },
  difficultyOptions: {
    flexDirection: "row",
    gap: 8,
  },
  difficultyChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: `${Colors.Text}08`,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
  },
  activeDifficultyChip: {
    backgroundColor: Colors.Primary,
    borderColor: Colors.Primary,
  },
  difficultyChipText: {
    fontSize: 14,
    color: Colors.Text,
    fontWeight: "500",
  },
  activeDifficultyChipText: {
    color: Colors.Background,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: `${Colors.Text}40`,
    justifyContent: "center",
    alignItems: "center",
  },
  checkedCheckbox: {
    backgroundColor: Colors.Primary,
    borderColor: Colors.Primary,
  },
  checkboxLabel: {
    fontSize: 16,
    color: Colors.Text,
  },
  ratingOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  ratingChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: `${Colors.Text}08`,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
  },
  activeRatingChip: {
    backgroundColor: Colors.Primary,
    borderColor: Colors.Primary,
  },
  ratingChipText: {
    fontSize: 14,
    color: Colors.Text,
    fontWeight: "500",
  },
  activeRatingChipText: {
    color: Colors.Background,
  },
});

export default Favourite;