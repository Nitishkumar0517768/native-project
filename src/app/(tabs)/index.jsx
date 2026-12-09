import { useEffect, useState } from "react";

import {
  View,
  Text,
  Button,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { Redirect, router } from "expo-router";
import * as LocalAuthentication from 'expo-local-authentication'

export default function Home() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [biometric, setBiometric] = useState(false);

  useEffect(() => {
    let active = true;

    const loadUser = async () => {
      try {
        const status = await AsyncStorage.getItem("isLoggedIn");
        const storedUser = await AsyncStorage.getItem("user");

        if (!active) return;

        if (status === "true" && storedUser) {
          setUser(JSON.parse(storedUser));
          setAuthorized(true);
        } else {
          setAuthorized(false);
        }
      } catch (_error) {
        if (active) {
          setAuthorized(false);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadUser();

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("isLoggedIn");
    router.replace("/login");
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Prevent unauthorized access
  if (!authorized) {
    return <Redirect href="/login" />;
  }

  const handleData = async () => {
    const result = await LocalAuthentication.authenticateAsync();

    if (result.success) {
      setBiometric(true);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Welcome, {user?.name}!
      </Text>

      <Text style={styles.text}>
        Email: {user?.email}
      </Text>

      <View style={styles.button}>
        <Button
          title="Logout"
          onPress={handleLogout}
          color="red"
        />
      </View>

      <View style={{height:30}} />

      <Button title="Unlock My Data" onPress={handleData}/>

      {
        biometric && 
        <View>
            <Text>Name: {user.name}</Text>
            <Text>Email: {user.email}</Text>
        </View>
        
      }
      
      <View style={{height:30}} />

      <Button title="Open scanner" onPress={() => router.push('/scanner')} />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff"
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 15
  },

  text: {
    fontSize: 16,
    marginBottom: 25
  },

  button: {
    width: 150
  }

});