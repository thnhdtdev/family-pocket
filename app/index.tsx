import { Text, View } from "react-native";
import './global.css';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-gray-900">
      <Text className="text-xl font-bold text-blue-500 dark:text-blue-400">
        Welcome to Nativewind!
      </Text>
    </View>
  );
}