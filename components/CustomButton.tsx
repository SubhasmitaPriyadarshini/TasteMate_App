import React from "react";
import { TouchableOpacity, Text, StyleSheet, GestureResponderEvent } from "react-native";
import Colors from "@/Constants/Color";

interface CustomButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  disabled?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress, disabled = false }) => {
  const styles = StyleSheet.create({
    button: {
      backgroundColor: disabled ? Colors.Secondary : Colors.Primary,
      paddingVertical: 14,
      paddingHorizontal: 20,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    text: {
      color: Colors.Background,
      fontSize: 16,
      fontWeight: "bold",
    },
  });

  return (
    <TouchableOpacity
      style={[styles.button,]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
