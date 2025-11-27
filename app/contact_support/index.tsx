import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Linking,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ContactSupport() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleEmailPress = () => {
    const supportEmail = "support@tastemateapp.com";
    const subject = "TasteMate Support";
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    const mailUrl = `mailto:${supportEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    Linking.canOpenURL(mailUrl)
      .then((supported) => {
        if (!supported) {
          Alert.alert("Error", "No email client installed on device");
        } else {
          return Linking.openURL(mailUrl);
        }
      })
      .catch((err) => console.error(err));
  };

  const handleWhatsAppPress = () => {
    const phoneNumber = "+1234567890"; // Replace with your support number
    const text = `Hi TasteMate Support,\nMy name is ${name}. ${message}`;
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(
      text
    )}`;

    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          Alert.alert(
            "WhatsApp not installed",
            "Please install WhatsApp to contact support"
          );
        } else {
          return Linking.openURL(url);
        }
      })
      .catch((err) => console.error(err));
  };

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    handleEmailPress();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <Ionicons name="chatbubbles-outline" size={28} color="#FF7043" />
          <Text style={styles.header}>Contact Support</Text>
        </View>

        <Text style={styles.description}>
          We're here to help! Fill out the form below or reach us directly via
          email or WhatsApp.
        </Text>

        {/* Form */}
        <TextInput
          style={styles.input}
          placeholder="Your Name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Your Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Your Message"
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={5}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Ionicons name="send-outline" size={20} color="#fff" />
          <Text style={styles.submitButtonText}>Send Message</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingTop: 24,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
    lineHeight: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },
  submitButton: {
    flexDirection: "row",
    backgroundColor: "#FF7043",
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 10,
  },
  orText: {
    textAlign: "center",
    marginVertical: 10,
    color: "#999",
    fontWeight: "600",
  },
  contactButton: {
    flexDirection: "row",
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.4,
    borderColor: "#FF7043",
    marginBottom: 12,
  },
  contactButtonText: {
    color: "#FF7043",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 8,
  },
});
