import { useEffect, useState } from "react";

import {
  View,
  Text,
  Button,
  StyleSheet,
  ActivityIndicator,
  Alert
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
    checkUser();
  }, []);

  const checkUser = async () => {

    try {

      const status = await AsyncStorage.getItem("isLoggedIn");
      const storedUser = await AsyncStorage.getItem("user");

      if (status === "true" && storedUser) {

        setUser(JSON.parse(storedUser));
        setAuthorized(true);

      } else {
        setAuthorized(false);
      }

    } catch (error) {
      setAuthorized(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {

    await AsyncStorage.removeItem("isLoggedIn");

    router.replace("/auth/login");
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
    return <Redirect href="/auth/login" />;
  }

  const handleData = async () => {
    // const enrolled = await LocalAuthentication.isEnrolledAsync();

    // if (!enrolled){
    //     setMessage("No biometric credential enrolled");

    //     Alert.alert("Not Enrolled", "Please enroll fingerprint")
    // }

    const result = await LocalAuthentication.authenticateAsync();

    if(result){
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