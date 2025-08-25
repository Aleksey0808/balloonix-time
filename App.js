
import { View, Image, StyleSheet, StatusBar, AppState, Linking } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { navigationRef, replace } from './src/navigationRef';
import { FontProvider } from "./src/context/FontContext";
import { GameProvider } from "./src/context/GameContext"; 
import { SoundProvider } from "./src/context/SoundProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import HomeScreen from "./src/screens/HomeScreen";
import ChooseScreen from "./src/screens/ChooseScreen";
import PreparationScreen from "./src/screens/PreparationScreen";
import GameScreen from "./src/screens/GameScreen";
import WinScreen from "./src/screens/WinScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import RulesScreen from "./src/screens/RulesScreen";

const Stack = createStackNavigator();

export default function App() {

useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);


  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <SoundProvider>  
    <FontProvider>
    <GameProvider>
      <NavigationContainer ref={navigationRef}>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />  
          <Stack.Screen name="Choose" component={ChooseScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Preparation" component={PreparationScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Win" component={WinScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Rules" component={RulesScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </GameProvider>
    </FontProvider>
    </SoundProvider> 
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#28ece740", 
    position: "absolute",
    bottom: 0,
    height: 80,
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
  tabBarLabel: {
    // color: "#FFFFFF",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
  },
});
