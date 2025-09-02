// app/_layout.jsx
import { Stack } from "expo-router";
import { View } from "react-native";
import "../global.css";

export default function Layout() {
  return (
    <View className="flex-1 bg-gray-100">
      {/* Screen content */}
      <Stack screenOptions={{ headerShown: false }} />
    </View>
  );
}
