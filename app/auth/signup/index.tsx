import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/Constants/Color";
import CustomTextInput from "@/components/CustomTextInput";
import CustomButton from "@/components/CustomButton";
import { Href, useRouter } from "expo-router";

const SignUp = () => {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (!email.includes('@')) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      Alert.alert("Success", "Account created successfully!");
    }, 1500);
  };

  const handleSignIn = () => {
    router.push('/auth/signin' as Href);
  };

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
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join TasteMate to explore easy, delicious recipes made for your taste</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <CustomTextInput
            title="Full Name"
            placeholder="Enter your full name"
            value={fullName}
            onChangeText={setFullName}
            type="name"
          />

          <CustomTextInput
            title="Email Address"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            type="email"
          />

          <CustomTextInput
            title="Password"
            placeholder="Create your password"
            value={password}
            onChangeText={setPassword}
            type="password"
          />

          <CustomTextInput
            title="Confirm Password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            type="password"
          />

          {/* Sign Up Button */}
          <View style={styles.buttonContainer}>
            <CustomButton
              title={loading ? "Creating Account..." : "Create Account"}
              onPress={handleSignUp}
              disabled={loading}
            />
          </View>
        </View>

        {/* Sign In Link */}
        <View style={styles.signInContainer}>
          <Text style={styles.signInText}>Already have an account? </Text>
          <TouchableOpacity onPress={handleSignIn}>
            <Text style={styles.signInLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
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
  buttonContainer: {
    marginTop: 20,
  },
  signInContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  signInText: {
    color: Colors.Text,
    fontSize: 14,
  },
  signInLink: {
    color: Colors.Primary,
    fontSize: 14,
    fontWeight: "bold",
  },
});

export default SignUp;