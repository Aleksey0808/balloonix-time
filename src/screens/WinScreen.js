import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const WinScreen = ({ navigation, route }) => {
  const { coins } = useGame();
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound(); 
  const { type, time } = route.params

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.settings} onPress={() =>  {
             navigation.navigate('Home');
             isSoundOn && playClickSound()
            }
          }>
          <Image source={require('../../assets/header/back.png')} />
        </TouchableOpacity>
        <View style={styles.coins}>
          <Text style={[styles.coin, { fontFamily: fonts.regular }]}>{coins}</Text>
          <Image source={require('../../assets/header/coinsSmall.png')} />
        </View>
        <View style={styles.timeWrapper} >
          <Text style={[styles.coin, { fontFamily: fonts.regular }]}>00:00</Text>
          <Image source={require('../../assets/header/time.png')} />
        </View>
      </View> 
      <ScrollView 
          showsVerticalScrollIndicator={false}
          style={{flex: 1, marginTop: -100}}>
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          {type === 'win' ?
          <View style={styles.wrapperTitle}>
            <Image style={styles.title} source={require('../../assets/win/titleWin.png')} />
            <Image style={styles.text} source={require('../../assets/win/textWin.png')} />
          </View>
          :
          <View style={styles.wrapperTitle}>
            <Image style={styles.title} source={require('../../assets/win/titleLoose.png')} />
            <Image style={styles.text} source={require('../../assets/win/textLoose.png')} />
          </View>
          }
          {type === 'win' ?
          <View style={styles.balloonWrapper}>
            <Image
              style={styles.winCoins}
              source={require('../../assets/win/coins.png')}
            />
            <Image
              style={styles.ballImage}
              source={require('../../assets/win/ball.png')}
            />
          </View>
          :
          <Image
              style={styles.loosseBg}
              source={require('../../assets/win/loosseBg.png')}
            />
          }
        </View>
          <TouchableOpacity
          style={styles.startButton}
              onPress={() => {
                isSoundOn && playClickSound()
                if (type === 'win') {
                navigation.navigate('Home');
                } else {
                  navigation.navigate('Game', {time: time});
                }
              }}
            >
              {type === 'win' ?
              <Image source={require('../../assets/win/continue.png')} />
              :
              <Image source={require('../../assets/win/again.png')} />
              }
          </TouchableOpacity>
      </SafeAreaView>
      </ScrollView>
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
    zIndex: 999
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
  timeWrapper: {
    marginLeft: -60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    alignItems: 'center',
    marginTop: 20,
  },
  wrapperTitle: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 40,
  },
  title: {
  },
  text: {

  },
  balloonWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  winCoins: {
    position: 'absolute',
    zIndex: 999,
    top: 160
  },
  ballImage: {
    marginVertical: 20,
  },
  loosseBg: {
    // position: 'absolute'
  },
  startButton: {
    // marginTop: 'auto',
    marginBottom: 140,
  },
});

export default WinScreen;