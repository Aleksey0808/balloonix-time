import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, BalooChettan2_400Regular, BalooChettan2_700Bold, BalooChettan2_900Bold } from '@expo-google-fonts/baloo-chettan-2';  
 
const FontContext = createContext();

export const FontProvider = ({ children }) => { 
  const [fontsLoaded] = useFonts({
    BalooChettan2_400Regular,
    // BalooChettan2_700Bold,
    // BalooChettan2_900Bold
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'BalooChettan2_400Regular', 
        medium: 'BalooChettan2_700Bold', 
        bold: 'BalooChettan2_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
