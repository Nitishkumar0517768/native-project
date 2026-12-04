import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { Redirect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [screen, setScreen] = useState("");

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const status = await AsyncStorage.getItem("isLoggedIn");

    if (status === "true") {
      setScreen("/protected/home");
    } else {
      setScreen("/auth/login");
    }
  };

  if (!screen) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Redirect href={screen as any} />;
}