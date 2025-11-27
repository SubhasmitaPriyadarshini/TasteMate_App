import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/Constants/Color";
import CustomButton from "@/components/CustomButton";
import { Href, useRouter, useLocalSearchParams } from "expo-router";

const VerifyOTP = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const email = params.email as string;
  
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto submit when last digit is entered
    if (value && index === 3) {
      const otpString = newOtp.join("");
      if (otpString.length === 4) {
        handleVerify();
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join("");
    
    if (otpString.length !== 4) {
      Alert.alert("Error", "Please enter the 4-digit OTP");
      return;
    }

    setLoading(true);
    
    // Simulate verification
    setTimeout(() => {
      setLoading(false);
      Alert.alert("Success", "OTP verified successfully!");
      router.push('/auth/signin' as Href);
    }, 1500);
  };

  const handleResendOTP = () => {
    Alert.alert("OTP Resent", "A new OTP has been sent to your email");
  };

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="shield-checkmark" size={50} color={Colors.Primary} />
        </View>
        <Text style={styles.title}>Enter Verification Code</Text>
        <Text style={styles.subtitle}>
          We sent a 4-digit code to{"\n"}
          <Text style={styles.emailText}>{email || "your email"}</Text>
        </Text>
      </View>

      {/* OTP Inputs */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => { inputRefs.current[index] = ref; }}
            style={[
              styles.otpInput,
              digit && styles.otpInputFilled
            ]}
            value={digit}
            onChangeText={(value) => handleOtpChange(value, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
            selectTextOnFocus
          />
        ))}
      </View>

      {/* Verify Button */}
      <View style={styles.buttonContainer}>
        <CustomButton
          title={loading ? "Verifying..." : "Verify OTP"}
          onPress={handleVerify}
          disabled={loading}
        />
      </View>

      {/* Resend OTP */}
      <View style={styles.resendSection}>
        <Text style={styles.resendText}>Didn't receive the code? </Text>
        <TouchableOpacity onPress={handleResendOTP}>
          <Text style={styles.resendLink}>Resend OTP</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 32,
    paddingVertical: 60,
    backgroundColor: Colors.Background,
  },
  header: {
    alignItems: "center",
    marginBottom: 50,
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
  },
  emailText: {
    fontWeight: "600",
    color: Colors.Primary,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 40,
    gap: 16,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderColor: Colors.Secondary,
    borderRadius: 16,
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.Text,
    backgroundColor: Colors.Background,
  },
  otpInputFilled: {
    borderColor: Colors.Primary,
    backgroundColor: `${Colors.Primary}08`,
  },
  buttonContainer: {
    marginBottom: 30,
  },
  resendSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  resendText: {
    color: Colors.Text,
    fontSize: 15,
    opacity: 0.8,
  },
  resendLink: {
    color: Colors.Primary,
    fontSize: 15,
    fontWeight: "bold",
  },
  timerContainer: {
    alignItems: "center",
  },
  timerText: {
    color: Colors.Text,
    fontSize: 14,
    opacity: 0.6,
  },
});

export default VerifyOTP;