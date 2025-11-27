// import React, { useState, useCallback, useRef } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   TextInput,
//   FlatList,
//   Dimensions,
//   ListRenderItem,
//   RefreshControl,
//   Alert,
//   Animated,
//   Keyboard,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import { useRouter } from "expo-router";
// import Colors from "@/Constants/Color";

// const { width } = Dimensions.get("window");

// interface Recipe {
//   id: string;
//   title: string;
//   time: string;
//   rating: number;
//   image: string;
//   chef: string;
//   category: string;
//   difficulty: "Easy" | "Medium" | "Hard";
//   likes: number;
//   isBookmarked: boolean;
// }

// interface Cuisine {
//   id: string;
//   name: string;
//   image: string;
//   recipeCount: number;
//   color: string;
// }

// interface DietPreference {
//   id: string;
//   name: string;
//   icon: string;
//   description: string;
//   recipeCount: number;
// }

// interface FilterOption {
//   id: string;
//   name: string;
//   type: "difficulty" | "time" | "category";
// }

// const Explore = () => {
//   const router = useRouter();
//   const [searchQuery, setSearchQuery] = useState("");
//   const [refreshing, setRefreshing] = useState(false);
//   const [activeFilter, setActiveFilter] = useState("all");
//   const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);
//   const [selectedDiet, setSelectedDiet] = useState<string | null>(null);
//   const [isSearchFocused, setIsSearchFocused] = useState(false);
  
//   const searchAnim = useRef(new Animated.Value(0)).current;

//   // Mock Data for Explore Tab
//   const allRecipes: Recipe[] = [
//     {
//       id: "1",
//       title: "Hyderabadi Biryani",
//       time: "60 mins",
//       rating: 4.9,
//       image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400",
//       chef: "Chef Sanjeev Kapoor",
//       category: "Main Course",
//       difficulty: "Hard",
//       likes: 1247,
//       isBookmarked: false
//     },
//     {
//       id: "2",
//       title: "Masala Dosa",
//       time: "30 mins",
//       rating: 4.8,
//       image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400",
//       chef: "Chef Vikas Khanna",
//       category: "Breakfast",
//       difficulty: "Medium",
//       likes: 892,
//       isBookmarked: true
//     },
//     {
//       id: "3",
//       title: "Butter Chicken",
//       time: "45 mins",
//       rating: 4.9,
//       image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
//       chef: "Chef Ranveer Brar",
//       category: "Main Course",
//       difficulty: "Medium",
//       likes: 1563,
//       isBookmarked: false
//     },
//     {
//       id: "4",
//       title: "Chole Bhature",
//       time: "40 mins",
//       rating: 4.7,
//       image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400",
//       chef: "Chef Kunal Kapur",
//       category: "Lunch",
//       difficulty: "Medium",
//       likes: 734,
//       isBookmarked: false
//     },
//     {
//       id: "5",
//       title: "Gulab Jamun",
//       time: "35 mins",
//       rating: 4.8,
//       image: "https://images.unsplash.com/photo-1609957735508-58bb01d09615?w=400",
//       chef: "Chef Sanjay Thumma",
//       category: "Dessert",
//       difficulty: "Easy",
//       likes: 567,
//       isBookmarked: true
//     },
//     {
//       id: "6",
//       title: "Paneer Tikka",
//       time: "25 mins",
//       rating: 4.6,
//       image: "https://images.unsplash.com/photo-1606499336078-d1589661c421?w=400",
//       chef: "Chef Harpal Singh",
//       category: "Appetizer",
//       difficulty: "Easy",
//       likes: 923,
//       isBookmarked: false
//     },
//   ];

//   const cuisines: Cuisine[] = [
//     {
//       id: "1",
//       name: "North Indian",
//       image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300",
//       recipeCount: 234,
//       color: "#FF6B6B"
//     },
//     {
//       id: "2",
//       name: "South Indian",
//       image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300",
//       recipeCount: 187,
//       color: "#4ECDC4"
//     },
//     {
//       id: "3",
//       name: "Mughlai",
//       image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=300",
//       recipeCount: 156,
//       color: "#45B7D1"
//     },
//     {
//       id: "4",
//       name: "Street Food",
//       image: "https://images.unsplash.com/photo-1606499336078-d1589661c421?w=300",
//       recipeCount: 278,
//       color: "#FFA07A"
//     },
//     {
//       id: "5",
//       name: "Coastal",
//       image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300",
//       recipeCount: 134,
//       color: "#BA68C8"
//     },
//     {
//       id: "6",
//       name: "Rajasthani",
//       image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300",
//       recipeCount: 98,
//       color: "#78C850"
//     },
//   ];

//   const dietPreferences: DietPreference[] = [
//     {
//       id: "1",
//       name: "Vegetarian",
//       icon: "leaf-outline",
//       description: "Plant-based recipes",
//       recipeCount: 456
//     },
//     {
//       id: "2",
//       name: "Vegan",
//       icon: "flower-outline",
//       description: "No animal products",
//       recipeCount: 234
//     },
//     {
//       id: "3",
//       name: "Gluten-Free",
//       icon: "nutrition-outline",
//       description: "No gluten ingredients",
//       recipeCount: 187
//     },
//     {
//       id: "4",
//       name: "Dairy-Free",
//       icon: "water-outline",
//       description: "No dairy products",
//       recipeCount: 156
//     },
//     {
//       id: "5",
//       name: "Low Carb",
//       icon: "barbell-outline",
//       description: "Reduced carbohydrates",
//       recipeCount: 278
//     },
//     {
//       id: "6",
//       name: "High Protein",
//       icon: "fitness-outline",
//       description: "Protein-rich meals",
//       recipeCount: 189
//     },
//   ];

//   const filterOptions: FilterOption[] = [
//     { id: "all", name: "All", type: "category" },
//     { id: "easy", name: "Easy", type: "difficulty" },
//     { id: "medium", name: "Medium", type: "difficulty" },
//     { id: "hard", name: "Expert", type: "difficulty" },
//     { id: "quick", name: "Under 30min", type: "time" },
//     { id: "popular", name: "Most Liked", type: "category" },
//     { id: "breakfast", name: "Breakfast", type: "category" },
//     { id: "lunch", name: "Lunch", type: "category" },
//     { id: "dinner", name: "Dinner", type: "category" },
//   ];

//   const trendingCollections = [
//     {
//       id: "1",
//       title: "Festive Specials",
//       subtitle: "Diwali & Festival Recipes",
//       image: "https://images.unsplash.com/photo-1609957735508-58bb01d09615?w=400",
//       recipes: 24
//     },
//     {
//       id: "2",
//       title: "Healthy Week",
//       subtitle: "Nutritious Daily Meals",
//       image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400",
//       recipes: 18
//     },
//     {
//       id: "3",
//       title: "Quick Bites",
//       subtitle: "15-min Recipes",
//       image: "https://images.unsplash.com/photo-1606499336078-d1589661c421?w=400",
//       recipes: 32
//     },
//   ];

//   // Enhanced functionality
//   const onRefresh = useCallback(() => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setRefreshing(false);
//       Alert.alert("Refreshed!", "New recipes loaded.");
//     }, 2000);
//   }, []);

//   const handleSearchFocus = () => {
//     setIsSearchFocused(true);
//     Animated.timing(searchAnim, {
//       toValue: 1,
//       duration: 300,
//       useNativeDriver: false,
//     }).start();
//   };

//   const handleSearchBlur = () => {
//     setIsSearchFocused(false);
//     Animated.timing(searchAnim, {
//       toValue: 0,
//       duration: 300,
//       useNativeDriver: false,
//     }).start();
//   };

//   const handleSearch = () => {
//     if (searchQuery.trim()) {
//       Keyboard.dismiss();
//       Alert.alert("Search", `Searching for: ${searchQuery}`);
//     }
//   };

//   const handleRecipePress = (recipe: Recipe) => {
//     Alert.alert("Recipe Selected", `Opening: ${recipe.title}`);
//   };

//   const handleCuisinePress = (cuisine: Cuisine) => {
//     setSelectedCuisine(cuisine.id);
//     Alert.alert("Cuisine Selected", `Exploring: ${cuisine.name}`);
//   };

//   const handleDietPress = (diet: DietPreference) => {
//     setSelectedDiet(diet.id);
//     Alert.alert("Diet Preference", `Filtering: ${diet.name}`);
//   };

//   const handleFilterPress = (filterId: string) => {
//     setActiveFilter(filterId);
//   };

//   const handleCollectionPress = (collection: any) => {
//     Alert.alert("Collection", `Opening: ${collection.title}`);
//   };

//   const toggleBookmark = (recipeId: string) => {
//     Alert.alert("Bookmark", "Recipe bookmarked!");
//   };

//   const clearFilters = () => {
//     setActiveFilter("all");
//     setSelectedCuisine(null);
//     setSelectedDiet(null);
//     setSearchQuery("");
//   };

//   // Animated styles for search container
//   const searchContainerStyle = {
//     ...styles.searchContainer,
//     borderColor: searchAnim.interpolate({
//       inputRange: [0, 1],
//       outputRange: [`${Colors.Text}20`, Colors.Primary],
//     }),
//     shadowOpacity: searchAnim.interpolate({
//       inputRange: [0, 1],
//       outputRange: [0.1, 0.3],
//     }),
//     transform: [
//       {
//         scale: searchAnim.interpolate({
//           inputRange: [0, 1],
//           outputRange: [1, 1.02],
//         }),
//       },
//     ],
//   };

//   const renderRecipe: ListRenderItem<Recipe> = ({ item }) => (
//     <TouchableOpacity 
//       style={styles.recipeCard}
//       onPress={() => handleRecipePress(item)}
//     >
//       <Image source={{ uri: item.image }} style={styles.recipeImage} />
//       <View style={styles.recipeContent}>
//         <View style={styles.recipeHeader}>
//           <Text style={styles.recipeTitle}>{item.title}</Text>
//           <TouchableOpacity onPress={() => toggleBookmark(item.id)}>
//             <Ionicons 
//               name={item.isBookmarked ? "bookmark" : "bookmark-outline"} 
//               size={20} 
//               color={item.isBookmarked ? Colors.Primary : Colors.Text} 
//             />
//           </TouchableOpacity>
//         </View>
//         <Text style={styles.recipeChef}>By {item.chef}</Text>
        
//         <View style={styles.recipeMeta}>
//           <View style={styles.metaItem}>
//             <Ionicons name="time-outline" size={14} color={Colors.Text} />
//             <Text style={styles.metaText}>{item.time}</Text>
//           </View>
//           <View style={styles.metaItem}>
//             <Ionicons name="star" size={14} color="#FFD700" />
//             <Text style={styles.metaText}>{item.rating}</Text>
//           </View>
//           <View style={styles.metaItem}>
//             <Ionicons name="flame-outline" size={14} color="#FF6B6B" />
//             <Text style={styles.metaText}>{item.likes}</Text>
//           </View>
//         </View>
        
//         <View style={styles.recipeFooter}>
//           <View style={[
//             styles.difficultyBadge,
//             { 
//               backgroundColor: 
//                 item.difficulty === "Easy" ? "#4CAF5020" :
//                 item.difficulty === "Medium" ? "#FF980020" : "#F4433620"
//             }
//           ]}>
//             <Text style={[
//               styles.difficultyText,
//               { 
//                 color: 
//                   item.difficulty === "Easy" ? "#4CAF50" :
//                   item.difficulty === "Medium" ? "#FF9800" : "#F44336"
//               }
//             ]}>
//               {item.difficulty}
//             </Text>
//           </View>
//           <Text style={styles.recipeCategory}>{item.category}</Text>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   const renderCuisine: ListRenderItem<Cuisine> = ({ item }) => (
//     <TouchableOpacity 
//       style={[
//         styles.cuisineCard,
//         selectedCuisine === item.id && styles.selectedCuisineCard
//       ]}
//       onPress={() => handleCuisinePress(item)}
//     >
//       <Image source={{ uri: item.image }} style={styles.cuisineImage} />
//       <LinearGradient
//         colors={['transparent', 'rgba(0,0,0,0.7)']}
//         style={styles.cuisineGradient}
//       />
//       <View style={styles.cuisineContent}>
//         <Text style={styles.cuisineName}>{item.name}</Text>
//         <Text style={styles.cuisineCount}>{item.recipeCount} recipes</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   const renderDiet: ListRenderItem<DietPreference> = ({ item }) => (
//     <TouchableOpacity 
//       style={[
//         styles.dietCard,
//         selectedDiet === item.id && styles.selectedDietCard
//       ]}
//       onPress={() => handleDietPress(item)}
//     >
//       <View style={styles.dietIconContainer}>
//         <Ionicons name={item.icon as any} size={24} color={Colors.Primary} />
//       </View>
//       <Text style={styles.dietName}>{item.name}</Text>
//       <Text style={styles.dietDescription}>{item.description}</Text>
//       <Text style={styles.dietCount}>{item.recipeCount}+ recipes</Text>
//     </TouchableOpacity>
//   );

//   const renderCollection: ListRenderItem<any> = ({ item }) => (
//     <TouchableOpacity 
//       style={styles.collectionCard}
//       onPress={() => handleCollectionPress(item)}
//     >
//       <Image source={{ uri: item.image }} style={styles.collectionImage} />
//       <LinearGradient
//         colors={['transparent', 'rgba(0,0,0,0.8)']}
//         style={styles.collectionGradient}
//       />
//       <View style={styles.collectionContent}>
//         <Text style={styles.collectionTitle}>{item.title}</Text>
//         <Text style={styles.collectionSubtitle}>{item.subtitle}</Text>
//         <View style={styles.recipeCountBadge}>
//           <Ionicons name="book-outline" size={12} color={Colors.Background} />
//           <Text style={styles.recipeCountText}>{item.recipes} recipes</Text>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <ScrollView 
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             colors={[Colors.Primary]}
//             tintColor={Colors.Primary}
//           />
//         }
//       >
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={styles.headerContent}>
//             <Text style={styles.title}>Explore Recipes</Text>
//             <Text style={styles.subtitle}>
//               Discover new flavors and cooking inspiration
//             </Text>
//           </View>
//           <TouchableOpacity style={styles.filterBtn}>
//             <Ionicons name="options-outline" size={24} color={Colors.Text} />
//           </TouchableOpacity>
//         </View>

//         {/* Search Bar */}
//         <Animated.View style={searchContainerStyle}>
//           <Ionicons 
//             name="search" 
//             size={20} 
//             color={isSearchFocused ? Colors.Primary : Colors.Text} 
//             style={styles.searchIcon} 
//           />
//           <TextInput
//             style={styles.searchInput}
//             placeholder="Search recipes, ingredients, cuisines..."
//             placeholderTextColor={Colors.Text + "60"}
//             value={searchQuery}
//             onChangeText={setSearchQuery}
//             onSubmitEditing={handleSearch}
//             onFocus={handleSearchFocus}
//             onBlur={handleSearchBlur}
//             returnKeyType="search"
//           />
//           {searchQuery.length > 0 && (
//             <TouchableOpacity onPress={() => setSearchQuery("")}>
//               <Ionicons name="close-circle" size={20} color={Colors.Text} />
//             </TouchableOpacity>
//           )}
//         </Animated.View>

//         {/* Quick Filters */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>Quick Filters</Text>
//             <TouchableOpacity onPress={clearFilters}>
//               <Text style={styles.clearText}>Clear All</Text>
//             </TouchableOpacity>
//           </View>
//           <ScrollView 
//             horizontal 
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.filtersContainer}
//           >
//             {filterOptions.map((filter) => (
//               <TouchableOpacity
//                 key={filter.id}
//                 style={[
//                   styles.filterChip,
//                   activeFilter === filter.id && styles.activeFilterChip
//                 ]}
//                 onPress={() => handleFilterPress(filter.id)}
//               >
//                 <Text style={[
//                   styles.filterText,
//                   activeFilter === filter.id && styles.activeFilterText
//                 ]}>
//                   {filter.name}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </ScrollView>
//         </View>

//         {/* Cuisines */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>🍛 Indian Cuisines</Text>
//             <TouchableOpacity>
//               <Text style={styles.seeAllText}>View All</Text>
//             </TouchableOpacity>
//           </View>
//           <FlatList
//             data={cuisines}
//             renderItem={renderCuisine}
//             keyExtractor={item => item.id}
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.cuisinesList}
//           />
//         </View>

//         {/* Diet Preferences */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>🥗 Dietary Preferences</Text>
//             <TouchableOpacity>
//               <Text style={styles.seeAllText}>View All</Text>
//             </TouchableOpacity>
//           </View>
//           <FlatList
//             data={dietPreferences}
//             renderItem={renderDiet}
//             keyExtractor={item => item.id}
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.dietsList}
//           />
//         </View>

//         {/* Trending Collections */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>📚 Trending Collections</Text>
//             <TouchableOpacity>
//               <Text style={styles.seeAllText}>View All</Text>
//             </TouchableOpacity>
//           </View>
//           <FlatList
//             data={trendingCollections}
//             renderItem={renderCollection}
//             keyExtractor={item => item.id}
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.collectionsList}
//           />
//         </View>

//         {/* All Recipes */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>👨‍🍳 All Recipes</Text>
//             <Text style={styles.recipeCount}>
//               {allRecipes.length} recipes
//             </Text>
//           </View>
//           <View style={styles.recipesGrid}>
//             {allRecipes.map((recipe) => (
//               <View key={recipe.id} style={styles.recipeGridItem}>
//                 {renderRecipe({ item: recipe, index: 0 } as any)}
//               </View>
//             ))}
//           </View>
//         </View>

//         <View style={styles.bottomSpacer} />
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.Background,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "flex-start",
//     paddingHorizontal: 20,
//     paddingTop: 20,
//     paddingBottom: 16,
//   },
//   headerContent: {
//     flex: 1,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     color: Colors.Text,
//     marginBottom: 6,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: Colors.Text,
//     opacity: 0.7,
//     lineHeight: 22,
//   },
//   filterBtn: {
//     padding: 10,
//     borderRadius: 12,
//     backgroundColor: `${Colors.Text}08`,
//     marginLeft: 12,
//   },
//   // Search Styles
//   searchContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: Colors.Background,
//     marginHorizontal: 20,
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderRadius: 16,
//     borderWidth: 2,
//     marginBottom: 24,
//     shadowColor: Colors.Primary,
//     shadowOffset: { width: 0, height: 4 },
//     shadowRadius: 12,
//     elevation: 5,
//   },
//   searchIcon: {
//     marginRight: 12,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//     color: Colors.Text,
//     fontWeight: '500',
//     paddingVertical: 2,
//   },
//   // Section Styles
//   section: {
//     marginBottom: 32,
//   },
//   sectionHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     marginBottom: 16,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: Colors.Text,
//   },
//   seeAllText: {
//     fontSize: 14,
//     color: Colors.Primary,
//     fontWeight: "600",
//   },
//   clearText: {
//     fontSize: 14,
//     color: Colors.Text,
//     opacity: 0.6,
//     fontWeight: "500",
//   },
//   // Quick Filters
//   filtersContainer: {
//     paddingHorizontal: 20,
//     gap: 12,
//   },
//   filterChip: {
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 20,
//     backgroundColor: `${Colors.Text}08`,
//     borderWidth: 1.5,
//     borderColor: `${Colors.Text}15`,
//   },
//   activeFilterChip: {
//     backgroundColor: Colors.Primary,
//     borderColor: Colors.Primary,
//   },
//   filterText: {
//     fontSize: 14,
//     color: Colors.Text,
//     fontWeight: "600",
//   },
//   activeFilterText: {
//     color: Colors.Background,
//   },
//   // Cuisines
//   cuisinesList: {
//     paddingLeft: 20,
//     paddingRight: 10,
//   },
//   cuisineCard: {
//     width: 140,
//     height: 180,
//     borderRadius: 20,
//     marginRight: 16,
//     overflow: "hidden",
//     position: "relative",
//   },
//   selectedCuisineCard: {
//     borderWidth: 3,
//     borderColor: Colors.Primary,
//   },
//   cuisineImage: {
//     width: "100%",
//     height: "100%",
//   },
//   cuisineGradient: {
//     position: "absolute",
//     left: 0,
//     right: 0,
//     bottom: 0,
//     height: "60%",
//   },
//   cuisineContent: {
//     position: "absolute",
//     bottom: 16,
//     left: 12,
//     right: 12,
//   },
//   cuisineName: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: Colors.Background,
//     marginBottom: 4,
//   },
//   cuisineCount: {
//     fontSize: 12,
//     color: Colors.Background,
//     opacity: 0.9,
//   },
//   // Diet Preferences
//   dietsList: {
//     paddingLeft: 20,
//     paddingRight: 10,
//   },
//   dietCard: {
//     width: 140,
//     padding: 16,
//     borderRadius: 18,
//     backgroundColor: Colors.Background,
//     marginRight: 16,
//     borderWidth: 1.5,
//     borderColor: `${Colors.Text}10`,
//     alignItems: "center",
//   },
//   selectedDietCard: {
//     borderColor: Colors.Primary,
//     backgroundColor: `${Colors.Primary}08`,
//   },
//   dietIconContainer: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: `${Colors.Primary}15`,
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   dietName: {
//     fontSize: 15,
//     fontWeight: "bold",
//     color: Colors.Text,
//     marginBottom: 6,
//     textAlign: "center",
//   },
//   dietDescription: {
//     fontSize: 12,
//     color: Colors.Text,
//     opacity: 0.7,
//     textAlign: "center",
//     marginBottom: 8,
//     lineHeight: 16,
//   },
//   dietCount: {
//     fontSize: 11,
//     color: Colors.Primary,
//     fontWeight: "600",
//   },
//   // Collections
//   collectionsList: {
//     paddingLeft: 20,
//     paddingRight: 10,
//   },
//   collectionCard: {
//     width: 200,
//     height: 150,
//     borderRadius: 20,
//     marginRight: 16,
//     overflow: "hidden",
//     position: "relative",
//   },
//   collectionImage: {
//     width: "100%",
//     height: "100%",
//   },
//   collectionGradient: {
//     position: "absolute",
//     left: 0,
//     right: 0,
//     bottom: 0,
//     height: "70%",
//   },
//   collectionContent: {
//     position: "absolute",
//     bottom: 16,
//     left: 16,
//     right: 16,
//   },
//   collectionTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: Colors.Background,
//     marginBottom: 4,
//   },
//   collectionSubtitle: {
//     fontSize: 12,
//     color: Colors.Background,
//     opacity: 0.9,
//     marginBottom: 8,
//   },
//   recipeCountBadge: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: `${Colors.Background}30`,
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 12,
//     alignSelf: "flex-start",
//   },
//   recipeCountText: {
//     fontSize: 11,
//     color: Colors.Background,
//     fontWeight: "600",
//     marginLeft: 4,
//   },
//   // Recipes Grid
//   recipesGrid: {
//     paddingHorizontal: 20,
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   recipeGridItem: {
//     width: "48%",
//     marginBottom: 16,
//   },
//   recipeCard: {
//     backgroundColor: Colors.Background,
//     borderRadius: 16,
//     overflow: "hidden",
//     borderWidth: 1.5,
//     borderColor: `${Colors.Text}10`,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.15,
//     shadowRadius: 10,
//     elevation: 4,
//   },
//   recipeImage: {
//     width: "100%",
//     height: 120,
//   },
//   recipeContent: {
//     padding: 12,
//   },
//   recipeHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "flex-start",
//     marginBottom: 6,
//   },
//   recipeTitle: {
//     fontSize: 15,
//     fontWeight: "bold",
//     color: Colors.Text,
//     flex: 1,
//     marginRight: 8,
//     lineHeight: 20,
//   },
//   recipeChef: {
//     fontSize: 12,
//     color: Colors.Text,
//     opacity: 0.7,
//     marginBottom: 10,
//   },
//   recipeMeta: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 12,
//   },
//   metaItem: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   metaText: {
//     fontSize: 12,
//     color: Colors.Text,
//     marginLeft: 4,
//     fontWeight: "500",
//   },
//   recipeFooter: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   difficultyBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 8,
//   },
//   difficultyText: {
//     fontSize: 10,
//     fontWeight: "bold",
//   },
//   recipeCategory: {
//     fontSize: 11,
//     color: Colors.Text,
//     opacity: 0.6,
//     fontWeight: "500",
//   },
//   recipeCount: {
//     fontSize: 14,
//     color: Colors.Text,
//     opacity: 0.6,
//     fontWeight: "500",
//   },
//   bottomSpacer: {
//     height: 100,
//   },
// });

// export default Explore;