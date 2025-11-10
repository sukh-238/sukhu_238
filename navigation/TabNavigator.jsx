import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screen/HomeScreen";
import ProfileScreen from "../screen/ProfileScreen";
import StatsScreen from "../screen/StatsScreen";
import LibraryScreen from "../screen/LibraryScreen";
import Ionicons from "react-native-vector-icons/Ionicons";

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#1E88E5",
        tabBarInactiveTintColor: "#6C757D",
        tabBarStyle: {
          height: 60,
          backgroundColor: "#fff",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: "absolute",
        },
        tabBarIcon: ({ color }) => {
          let iconName;
          if (route.name === "Home") iconName = "home-outline";
          else if (route.name === "Playlist") iconName = "musical-notes-outline";
          else if (route.name === "Profile") iconName = "person-outline";
          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Playlist" component={StatsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
       <Tab.Screen name="library" component={LibraryScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
