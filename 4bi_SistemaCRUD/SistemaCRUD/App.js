import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';


import React from "react";

import {
  NavigationContainer
} from "@react-navigation/native";

import {
  createNativeStackNavigator
} from "@react-navigation/native-stack";


import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import AlunosScreen from "./screens/AlunosScreen";

const Stack = createNativeStackNavigator();

export default function App() {

  return (
    
    <NavigationContainer>

      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false
        }}
      >

        {/* Tela de Login */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        {/* Painel Administrativo */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
  name="Alunos"
  component={AlunosScreen}
/>

      </Stack.Navigator>

    </NavigationContainer>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F1F5F9"
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563EB"
  },

  texto: {
    marginTop: 15,
    color: "#64748B"
  }

});
