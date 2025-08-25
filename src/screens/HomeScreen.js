import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { coins } = useGame();
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound();

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.settings} onPress={() =>  {
            navigation.navigate('Rules');
            isSoundOn && playClickSound()
            }
          }>
          <Image source={require('../../assets/header/rules.png')} />
        </TouchableOpacity>
        <View style={styles.coins}>
          <Text style={[styles.coin, { fontFamily: fonts.regular }]}>{coins}</Text>
          <Image source={require('../../assets/header/coins.png')} />
        </View>
        <TouchableOpacity style={styles.settings} onPress={() =>  {
            navigation.navigate('Settings');
            isSoundOn && playClickSound()
            }
          }>
          <Image source={require('../../assets/header/settings.png')} />
        </TouchableOpacity>
      </View> 
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <Image style={styles.title} source={require('../../assets/home/title.png')} />
          <Image style={[styles.ballImage, {height: height <= 650 ? 200 : 450, width: height <= 650 ? 140 : 290}]} source={require('../../assets/home/ball.png')} />
        </View>
          <TouchableOpacity
          style={styles.startButton}
              onPress={() => {
                navigation.navigate('Choose');
                isSoundOn && playClickSound()
              }}
            >
              <Image source={require('../../assets/home/start.png')} />
          </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: 40,
  },
  coins: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coin: {
    position: 'absolute',
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 4,
    marginLeft: 20,
    zIndex: 999,
  },
  settings: {

  },
  wrapper: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    marginBottom: 20,
  },
  ballImage: {
    
  },
  startButton: {
    marginTop: 'auto',
    marginBottom: 40,
  },
});

export default HomeScreen;