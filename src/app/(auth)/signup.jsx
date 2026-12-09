import { useState } from 'react'
import {View, Text, TextInput, Button, Alert} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router';

export default function Signup(){

    const[name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const handleSignup = async () => {
        if(!name || !email || !password || !confirm){
          return  Alert.alert("Error", "Please enter all fields ")
        }

        if(name.trim().length === 0){
          return Alert.alert("Error", "Please Enter Name");
        }

        if(email.trim().length === 0){
          return Alert.alert("Error", "Please Enter Email");
        }

        if(password.length < 6){
          return  Alert.alert("Error", "Password length must be at least 6 characters");
        }

        if(password !== confirm){
            Alert.alert("Error", "Password does not match");
            return;
        }

        try {
      // Check existing account
      const existingUser = await AsyncStorage.getItem("user");

      if (existingUser) {
        const user = JSON.parse(existingUser);

        if (user.email === email.trim().toLowerCase()) {
          Alert.alert("Error", "Email already registered");
          return;
        }
      }

      // Save user details
      const userData = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: password
      };

      await AsyncStorage.setItem(
        "user",
        JSON.stringify(userData)
      );

      Alert.alert(
        "Success",
        "Account created successfully"
      );

      // Navigate to login
      router.replace("/login");

    } catch (_error) {
      Alert.alert("Error", "Something went wrong");
    }
    }

    return(
        <View style={{flex: 1, justifyContent:'center', alignItems:'center'}}>
            <Text>Signup Page</Text>

            <TextInput placeholder='Enter Full Name' value={name} onChangeText={setName} />

            <TextInput placeholder='Enter Email' value={email}  onChangeText={setEmail}/>

            <TextInput placeholder='Password' value={password} onChangeText={setPassword} />

            <TextInput placeholder='Confirm Password' value={confirm} onChangeText={setConfirm} />

            <Button title='Singup' onPress={handleSignup} />
        </View>
    )
}