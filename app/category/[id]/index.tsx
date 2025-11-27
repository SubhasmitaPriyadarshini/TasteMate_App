import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";

type CategoryKey = "breakfast" | "lunch" | "dinner" | "desserts" | "snacks" | "vegetarian";

export default function CategoryPage() {
  const params = useLocalSearchParams();
  const categoryId = Array.isArray(params.id) ? params.id[0] : params.id;

  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const categoryMap: Record<string, CategoryKey> = {
    "1": "breakfast",
    "2": "lunch",
    "3": "dinner",
    "4": "snacks",
    "5": "desserts",
    "6": "vegetarian",
  };

  const nameMap: Record<string, string> = {
    "1": "Breakfast",
    "2": "Lunch",
    "3": "Dinner",
    "4": "Snacks",
    "5": "Desserts",
    "6": "Vegetarian",
  };

  const type = categoryMap[categoryId || ''];
  const categoryName = nameMap[categoryId || ''] || 'Category';

  const allRecipes: Record<CategoryKey, { id: string; title: string; time: string; image: string }[]> = {
    breakfast: [
      { id: "1", title: "Masala Dosa", time: "30 mins", image: "https://images.unsplash.com/photo-1603893683833-6680e18f57fb?w=400" },
      { id: "2", title: "Aloo Paratha", time: "20 mins", image: "https://images.unsplash.com/photo-1604908177070-4957fea3f6b1?w=400" },
    ],
    lunch: [
      { id: "3", title: "Biryani", time: "50 mins", image: "https://images.unsplash.com/photo-1598511726792-e312bb9e012a?w=400" },
      { id: "4", title: "Paneer Butter Masala", time: "40 mins", image: "https://images.unsplash.com/photo-1604908177070-4957fea3f6b1?w=400" },
    ],
    dinner: [
      { id: "5", title: "Chapati & Curry", time: "25 mins", image: "https://images.unsplash.com/photo-1609743522653-44370d43d7c6?w=400" },
      { id: "6", title: "Butter Chicken", time: "45 mins", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400" },
    ],
    desserts: [
      { id: "7", title: "Gulab Jamun", time: "45 mins", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400" },
      { id: "8", title: "Rasgulla", time: "30 mins", image: "https://images.unsplash.com/photo-1628258334165-4ba9d7ce4b57?w=400" },
    ],
    snacks: [
      { id: "9", title: "Samosa", time: "25 mins", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400" },
      { id: "10", title: "Pakora", time: "15 mins", image: "https://images.unsplash.com/photo-1615484471829-30fd30c7eafb?w=400" },
    ],
    vegetarian: [
      { id: "11", title: "Dal Makhani", time: "35 mins", image: "https://images.unsplash.com/photo-1609743522653-44370d43d7c6?w=400" },
      { id: "12", title: "Aloo Gobi", time: "30 mins", image: "https://images.unsplash.com/photo-1604908177070-4957fea3f6b1?w=400" },
    ],
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      if (type && Object.keys(allRecipes).includes(type)) {
        setRecipes(allRecipes[type]);
      } else {
        setRecipes([]);
      }
      setLoading(false);
    }, 500);
  }, [type]);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

  if (recipes.length === 0) return <Text style={{ textAlign: "center", marginTop: 50 }}>No Recipes Found</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{categoryName} Recipes</Text>
      <FlatList
        data={recipes}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.title}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, textTransform: "capitalize" },
  card: { marginBottom: 18 },
  image: { height: 180, width: "100%", borderRadius: 12 },
  name: { fontSize: 18, fontWeight: "600", marginTop: 6 },
  time: { fontSize: 14, color: "gray" },
});