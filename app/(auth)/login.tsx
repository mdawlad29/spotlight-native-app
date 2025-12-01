import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";
import { useRouter } from "expo-router";
import { useSSO } from "@clerk/clerk-expo";

export default function Login() {
  const router = useRouter();
  const { startSSOFlow } = useSSO();

  const handleLogin = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
      });

      if (setActive && createdSessionId) {
        router.replace("/(tabs)");
        await setActive({ session: createdSessionId });
      }
    } catch (error) {
      console.log("error login", error);
    }
  };

  return (
    <View className="flex-1 justify-center items-center">
      <View className="flex-col justify-center items-center">
        <View className="mb-2 bg-[rgba(74_222_128_0.15)] size-[60px] rounded-2xl flex justify-center items-center">
          <Ionicons name="leaf" size={42} color={COLORS.primary} />
        </View>
        <Text
          className="text-5xl font-bold mb-1"
          style={{ color: COLORS.primary }}
        >
          spotlight
        </Text>
        <Text className="text-base">don&apos;t miss anything</Text>
      </View>

      <Image
        resizeMode="contain"
        style={{ width: 300, height: 300 }}
        source={require("../../assets/images/auth-bg-1.png")}
      />

      <View className="items-center mb-4">
        <TouchableOpacity
          onPress={handleLogin}
          className="flex-row items-center gap-3 bg-white px-6 py-3 rounded-xl shadow-lg"
        >
          <Ionicons name="logo-google" size={20} color={COLORS.surface} />
          <Text
            className="text-lg font-semibold"
            style={{ color: COLORS.surface }}
          >
            Continue with Google
          </Text>
        </TouchableOpacity>
      </View>

      <Text className="text-base">
        By continuing, you agree to our Terms and Privacy Policy
      </Text>
    </View>
  );
}
