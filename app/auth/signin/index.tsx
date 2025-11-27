import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/Constants/Color";
import CustomTextInput from "@/components/CustomTextInput";
import CustomButton from "@/components/CustomButton";
import { Href, useRouter } from "expo-router";

const SignIn = () => {
  const router=useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (!email.includes('@')) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert("Success", "Signed in successfully!");
      // Here you would typically navigate to the main app
      router.push('/tab'as Href)
    }, 1500);
  };

  const handleForgotPassword = () => {
    router.push('/auth/reset-password'as Href)
  };

  const handleSignUp = () => {
  router.push('/auth/signup'as Href)
  };


  const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.Text,
    marginTop: 16,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: Colors.Text,
    marginTop: 8,
    textAlign: "center",
    opacity: 0.7,
  },
  form: {
    marginBottom: 30,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 24,
    marginTop: 8,
  },
  forgotPasswordText: {
    color: Colors.Primary,
    fontSize: 14,
    fontWeight: "600",
  },
  signUpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  signUpText: {
    color: Colors.Text,
    fontSize: 14,
  },
  signUpLink: {
    color: Colors.Primary,
    fontSize: 14,
    fontWeight: "bold",
  },
});

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      // behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="restaurant" size={60} color={Colors.Primary} />
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}> Discover easy, delicious recipes tailored to your taste</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <CustomTextInput
            title="Email Address"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            type="email"
          />

          <CustomTextInput
            title="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            type="password"
          />

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPassword} onPress={handleForgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <CustomButton
            title={loading ? "Signing In..." : "Sign In"}
            onPress={handleSignIn}
            disabled={loading}
          />
        </View>

        {/* Sign Up Link */}
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Don't have an account? </Text>
          <TouchableOpacity onPress={handleSignUp}>
            <Text style={styles.signUpLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};



export default SignIn;