import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/Constants/Color";
import CustomTextInput from "@/components/CustomTextInput";
import CustomButton from "@/components/CustomButton";
import { Href, useRouter } from "expo-router";

const ResetPassword = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address");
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
    Alert.alert(
      "Success",
      "OTP sent to your email address",
      [
        {
          text: "OK",
          onPress: () => router.push('/auth/verify-otp' as Href)
        }
      ]
    );
  }, 1500);
  };

  const handleBackToSignIn = () => {
    router.push('/auth/signin' as Href);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="key" size={50} color={Colors.Primary} />
          </View>
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>
            Enter your email address and we'll send you a link to reset your password
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <CustomTextInput
            title="Email Address"
            placeholder="Enter your email address"
            value={email}
            onChangeText={setEmail}
            type="email"
          />

          {/* Reset Button */}
          <View style={styles.buttonContainer}>
            <CustomButton
              // title={loading ? "Sending Link..." : "Send Reset Link"}
              title={"Send OTP"}
              onPress={handleResetPassword}
              disabled={loading}
            />
          </View>

          {/* Back to Sign In */}
          <TouchableOpacity style={styles.backButton} onPress={handleBackToSignIn}>
            <Ionicons name="arrow-back" size={16} color={Colors.Primary} />
            <Text style={styles.backText}>Back to Sign In</Text>
          </TouchableOpacity>
        </View>

        {/* Help Text */}
        <View style={styles.helpContainer}>
          <Text style={styles.helpText}>
            Don't see the email? Check your spam folder or make sure you entered the correct email address.
          </Text>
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
  iconContainer: {
    padding: 16,
    backgroundColor: `${Colors.Primary}15`,
    borderRadius: 25,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.Text,
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: Colors.Text,
    textAlign: "center",
    opacity: 0.7,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  form: {
    marginBottom: 30,
  },
  buttonContainer: {
    marginTop: 20,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    padding: 10,
  },
  backText: {
    color: Colors.Primary,
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  helpContainer: {
    backgroundColor: `${Colors.Secondary}15`,
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  helpText: {
    color: Colors.Text,
    fontSize: 14,
    textAlign: "center",
    opacity: 0.7,
    lineHeight: 20,
  },
});

export default ResetPassword;