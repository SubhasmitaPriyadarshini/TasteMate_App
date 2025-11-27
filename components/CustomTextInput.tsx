import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/Constants/Color";

interface CustomTextInputProps {
  title?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  type?: "email" | "password" | "phone" |"name";
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  title,
  placeholder,
  value,
  onChangeText,
  type = "email",
}) => {
  const [secure, setSecure] = useState(type === "password");
  const [focused, setFocused] = useState(false);

  const toggleSecure = () => {
    setSecure(!secure);
  };

  const styles = StyleSheet.create({
    container: {
      width: "100%",
      marginVertical: 8,
    },
    txt: {
      color: Colors.Text,
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 4,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: focused ? Colors.Secondary : Colors.Text, 
      borderRadius: 8,
      paddingHorizontal: 12,
      backgroundColor: Colors.Background,
    },
    input: {
      flex: 1,
      height: 48,
      color: Colors.Text,
      fontSize: 16,
    },
    icon: {
      marginLeft: 8,
    },
    touchableIcon: {
      padding: 4,
    },
  });

const renderIcon = () => {
  if (type === "name") {
    return (
      <Ionicons
        name="person-outline"
        size={24}
        color={focused ? Colors.Secondary : Colors.Text}
        style={styles.icon}
      />
    );
  }

  if (type === "email") {
    return (
      <Ionicons
        name="mail-outline"
        size={24}
        color={focused ? Colors.Secondary : Colors.Text}
        style={styles.icon}
      />
    );
  }

  if (type === "phone") {
    return (
      <Ionicons
        name="call-outline"
        size={24}
        color={focused ? Colors.Secondary : Colors.Text}
        style={styles.icon}
      />
    );
  }

  if (type === "password") {
    return (
      <TouchableOpacity style={styles.touchableIcon} onPress={toggleSecure}>
        <Ionicons
          name={secure ? "eye-off-outline" : "eye-outline"}
          size={24}
          color={focused ? Colors.Secondary : Colors.Text}
        />
      </TouchableOpacity>
    );
  }

  return null;
};


  return (
    <View style={styles.container}>
      {title && <Text style={styles.txt}>{title}</Text>}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={Colors.Text}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          keyboardType={
            type === "email" ? "email-address" : type === "phone" ? "phone-pad" : "default"
          }
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {renderIcon()}
      </View>
    </View>
  );
};

export default CustomTextInput;
