import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedCoins = await AsyncStorage.getItem('coins');
        if (savedCoins !== null) setCoins(parseInt(savedCoins) || 0);
      } catch (e) {
        console.log('Error loading coins from AsyncStorage:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('coins', JSON.stringify(coins));
      } catch (e) {
        console.log('Error saving coins to AsyncStorage:', e);
      }
    };
    saveData();
  }, [coins]);

  const addCoins = (coin) => {
    setCoins(prev => prev + coin);
  };

  const loseCoins = () => {
    setCoins(prev => Math.max(0, prev - 5));
  };

  return (
    <GameContext.Provider value={{ coins, addCoins, loseCoins }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);