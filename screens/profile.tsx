import { useColorScheme } from "nativewind";
import { Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
    const { colorScheme, toggleColorScheme } = useColorScheme();

    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-foreground mb-4">Profile Screen</Text>

            <TouchableOpacity
                onPress={toggleColorScheme}
                className="px-6 py-3 bg-[#10B981] rounded-full active:opacity-80"
            >
                <Text className="text-white font-semibold">
                    Switch to {colorScheme === 'dark' ? 'Light' : 'Dark'} Mode
                </Text>
            </TouchableOpacity>
        </View>
    );
}