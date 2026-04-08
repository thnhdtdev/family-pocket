import { Bell, ChevronDown } from "lucide-react-native";
import { Image, Text, TouchableOpacity, View } from "react-native";
import './global.css';

export default function App() {
  return (
    <View className="flex-1 bg-background">
      <View className="flex-row items-center justify-between px-6 pt-12 pb-4">

        {/* Left */}
        <View className="flex-row items-center gap-3">
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/a/ACg8ocJR53pVDRjsRxCYAVdTMuOv_2xAhtJjPUmZS9BKx4bOlKfs9O_K=s96-c",
            }}
            className="h-10 w-10 rounded-full border-2 border-white"
          />

          <TouchableOpacity className="flex-row items-center gap-1">
            <Text className="text-lg font-semibold text-foreground">
              Family Pocket
            </Text>
            <ChevronDown
              size={18}
              color="#9CA3AF" // text-muted-foreground
            />
          </TouchableOpacity>
        </View>

        {/* Right */}
        <TouchableOpacity className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 items-center justify-center border border-gray-200 dark:border-gray-700">
          <Bell size={20} className="text-foreground" color={undefined} />
        </TouchableOpacity>

      </View>
    </View>
  );
}