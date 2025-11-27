import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/Constants/Color";

// Your Screens
import Home from "./Home";
// import Explore from "./Explore";
import Favourite from "./Favourite";
import Profile from "./Profile";
import Add_Recipe from "./Add_Recipe";

const Tab = () => {
  const { activetab } = useLocalSearchParams();
  const { width } = Dimensions.get("window");
  const [activeTab, setActiveTab] = useState(0);
  const overlayPosition = useSharedValue(0);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  const tabData = [
    { 
      id: "1", 
      name: "Home", 
      component: Home, 
      icon: "home-outline",
      activeIcon: "home"
    },
    // { 
    //   id: "2", 
    //   name: "Explore", 
    //   component: Explore, 
    //   icon: "search-outline",
    //   activeIcon: "search"
    // },
    { 
      id: "3", 
      name: "Add", 
      component: Add_Recipe, 
      icon: "add-circle-outline",
      activeIcon: "add-circle"
    },
    { 
      id: "4", 
      name: "Favorites", 
      component: Favourite, 
      icon: "heart-outline",
      activeIcon: "heart"
    },
    { 
      id: "5", 
      name: "Profile", 
      component: Profile, 
      icon: "person-outline",
      activeIcon: "person"
    },
  ];

  const tabWidth = width / tabData.length;

  useEffect(() => {
    if (activetab) {
      const tabIndex = tabData.findIndex((tab) => tab.name === activetab);
      if (tabIndex !== -1) {
        setActiveTab(tabIndex);
        overlayPosition.value = withSpring(tabIndex * tabWidth);
      }
    }
  }, [activetab]);

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true)
    );
    const hideSub = Keyboard.addListener("keyboardDidHide", () =>
      setTimeout(() => setKeyboardVisible(false), 150)
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleTabPress = (index: number) => {
    if (index !== activeTab) {
      setActiveTab(index);
      overlayPosition.value = withSpring(index * tabWidth);
    }
  };

  const renderContent = () => {
    const Component = tabData[activeTab].component;
    return <Component />;
  };

  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: overlayPosition.value }],
  }));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.Background} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.pageContainer}>{renderContent()}</View>

        {/* Minimal Tab Bar */}
        {!isKeyboardVisible && (
          <View style={styles.tabBar}>
            <Animated.View
              style={[
                styles.activeTabIndicator, 
                animatedIndicatorStyle, 
                { width: tabWidth }
              ]}
            />

            {tabData.map((tab, index) => {
              const isActive = index === activeTab;
              const iconName = isActive ? tab.activeIcon : tab.icon;

              return (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => handleTabPress(index)}
                  style={[styles.tabButton, { width: tabWidth }]}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={iconName as any}
                    size={24}
                    color={isActive ? Colors.Primary : Colors.Text}
                  />
                  <Text
                    style={[
                      styles.tabText,
                      { 
                        color: isActive ? Colors.Primary : Colors.Text,
                        fontWeight: isActive ? '700' : '400'
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {tab.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Colors.Background 
  },
  pageContainer: { 
    flex: 1 
  },
  tabBar: {
    flexDirection: "row",
    height: 70,
    backgroundColor: Colors.Background,
    borderTopWidth: 0.5,
    borderTopColor: `${Colors.Text}20`,
    position: 'relative',
  },
  tabButton: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
    gap: 4,
  },
  tabText: {
    fontSize: 11,
    letterSpacing: 0.2,
  },
  activeTabIndicator: {
    position: "absolute",
    height: 2,
    backgroundColor: Colors.Primary,
    top: 0,
    borderRadius: 1,
  },
});

export default Tab;