import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Easing } from "react-native";
import Colors from "@/Constants/Color";
import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";

const Splashscreen: React.FC = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const router = useRouter();

  useEffect(() => {
    // Run the animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1200,
        easing: Easing.out(Easing.back(1)),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

 
    const timeout = setTimeout(() => {
      router.push("/../auth/signin"as Href);
    }, 2000); 
    

    return () => clearTimeout(timeout); 
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.Primary,
      justifyContent: "center",
      alignItems: "center",
    },
    content: {
      alignItems: "center",
    },
    icon: {
      marginBottom: 20,
    },
    title: {
      fontSize: 42,
      fontWeight: "700",
      color: Colors.Background,
      textAlign: "center",
    },
    subtitle: {
      fontSize: 16,
      color: Colors.Background,
      marginTop: 8,
      opacity: 0.9,
      textAlign: "center",
    },
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          },
        ]}
      >
        <Ionicons
          name="restaurant"
          size={80}
          color={Colors.Background}
          style={styles.icon}
        />
        <Text style={styles.title}>TasteMate</Text>
        <Text style={styles.subtitle}>Discover Taste. Share Moments.</Text>
      </Animated.View>
    </View>
  );
};

export default Splashscreen;
