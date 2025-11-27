import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PrivacyPolicy() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Ionicons name="shield-checkmark-outline" size={28} color="#FF7043" />
        <Text style={styles.header}>Privacy Policy</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {/* Highlight Box */}
        <View style={styles.highlightBox}>
          <Ionicons name="alert-circle-outline" size={22} color="#FF7043" />
          <Text style={styles.highlightText}>
            Your privacy is our priority. We ensure your data stays protected
            and secure at all times.
          </Text>
        </View>

        {/* Intro */}
        <Text style={styles.sectionTitle}>Introduction</Text>
        <Text style={styles.sectionText}>
          Welcome to TasteMate! This Privacy Policy explains how we collect, use,
          store, and safeguard your information when you use our recipe
          application. By using the app, you agree to the terms described here.
        </Text>

        {/* Divider */}
        <View style={styles.divider}></View>

        {/* Data Collection */}
        <Text style={styles.sectionTitle}>Information We Collect</Text>
        <View style={styles.listBox}>
          <Text style={styles.bullet}>• Personal Information (Name, Email, Photo)</Text>
          <Text style={styles.bullet}>• Recipe Activity (liked, saved, viewed)</Text>
          <Text style={styles.bullet}>• Device Info (model, OS version, IP)</Text>
          <Text style={styles.bullet}>• Feedback or comments you submit</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider}></View>

        {/* Usage of Data */}
        <Text style={styles.sectionTitle}>How We Use Your Data</Text>
        <View style={styles.listBox}>
          <Text style={styles.bullet}>• Personalize recipe recommendations</Text>
          <Text style={styles.bullet}>• Save your favorite recipes</Text>
          <Text style={styles.bullet}>• Improve app performance & experience</Text>
          <Text style={styles.bullet}>• Send recipe updates & notifications</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider}></View>

        {/* Third Party */}
        <Text style={styles.sectionTitle}>Third-Party Services</Text>
        <Text style={styles.sectionText}>
          We may use trusted third-party services for analytics, crash reporting,
          and push notifications. These services follow industry-standard privacy
          and data protection rules.
        </Text>

        {/* Divider */}
        <View style={styles.divider}></View>

        {/* Security */}
        <Text style={styles.sectionTitle}>Data Security</Text>
        <Text style={styles.sectionText}>
          We use encryption and security measures to protect your information.
          While we strive for complete security, no digital platform can guarantee
          100% protection. Please use the app responsibly.
        </Text>

        {/* Divider */}
        <View style={styles.divider}></View>

        {/* Rights */}
        <Text style={styles.sectionTitle}>Your Rights</Text>
        <View style={styles.listBox}>
          <Text style={styles.bullet}>• Request access to your data</Text>
          <Text style={styles.bullet}>• Request corrections or updates</Text>
          <Text style={styles.bullet}>• Request deletion of your account</Text>
          <Text style={styles.bullet}>• Disable notifications anytime</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider}></View>

        {/* Contact */}
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.sectionText}>
          Have questions about your privacy? Contact our support team anytime:
        </Text>
        <Text style={styles.email}>📧 support@tastemateapp.com</Text>

        <Text style={styles.footer}>Last Updated: November 2025</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#222",
  },

  highlightBox: {
    flexDirection: "row",
    backgroundColor: "#FFF3EC",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  highlightText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#FF7043",
    fontWeight: "600",
    lineHeight: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FF7043",
    marginTop: 15,
    marginBottom: 6,
  },

  sectionText: {
    fontSize: 14,
    color: "#555",
    lineHeight: 22,
  },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 15,
  },

  listBox: {
    paddingLeft: 10,
    marginTop: 4,
  },

  bullet: {
    fontSize: 14,
    color: "#555",
    marginVertical: 3,
    lineHeight: 22,
  },

  email: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF7043",
    marginTop: 5,
  },

  footer: {
    marginTop: 35,
    textAlign: "center",
    fontSize: 12,
    color: "#888",
  },
});
