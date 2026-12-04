import { useState } from 'react'
import {Alert, Button, TextInput, View} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {router} from 'expo-router'

export default function Login(){

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async() => {
        if(!email || !password){
            Alert.alert("Error", "Please enter all fields");
        }

        const items = await AsyncStorage.getItem("user");

        const user = JSON.parse(items);

        if(user.email.trim().toLocaleUpperCase() === email.trim().toLocaleUpperCase()  && password === user.password){
            await AsyncStorage.setItem("isLoggedIn", "true");
            
            Alert.alert("Success", "Login Successfully");

            router.replace('/protected/home')
        } else {
        Alert.alert("Error", "Invalid email or password");
      }
    }

    const handleSignup = () => {
        router.push("/auth/signup");
    }

    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            {/* <Text>Login page</Text> */}

            <TextInput placeholder='Enter email' value={email} onChangeText={setEmail} />

            <TextInput placeholder='Enter Password' value={password} onChangeText={setPassword} />

            <Button title='Login' onPress={handleLogin} />

            <Button title='Go to signup page' onPress={handleSignup} />
        </View>
    )
}