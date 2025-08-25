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

const { width, height } = Dimensions.get('window');

const ChooseScreen = ({ navigation }) => {
  const { coins } = useGame();
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound(); 
  const [timing, setTiming] = useState(null)
  const [selectedId, setSelectedId] = useState(null)

  const time = [
    { id: 1, time: '01:00', image: require('../../assets/choose/1.png') },
    { id: 2, time: '05:00', image: require('../../assets/choose/2.png') },
    { id: 3, time: '10:00', image: require('../../assets/choose/3.png') },
    { id: 4, time: '15:00', image: require('../../assets/choose/4.png') },
    { id: 5, time: '20:00', image: require('../../assets/choose/5.png') },
    { id: 6, time: '25:00', image: require('../../assets/choose/6.png') },
    { id: 7, time: '30:00', image: require('../../assets/choose/7.png') },
    { id: 8, time: '40:00', image: require('../../assets/choose/8.png') },
    { id: 9, time: '50:00', image: require('../../assets/choose/9.png') },
    { id: 10, time: '60:00', image: require('../../assets/choose/10.png') },
  ]

  const renderTime = (item) => {
    const isSelected = item.id === selectedId;
    return(
      <TouchableOpacity 
        key={item.id}
        style={[styles.time, isSelected && styles.selectedTime]}
        onPress={() =>  {
           setTiming(item.time);
           setSelectedId(item.id);
           isSoundOn && playClickSound()
          }
        }>
        <Image source={item.image} />
      </TouchableOpacity>
    )
  }

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.header}>
         <TouchableOpacity style={styles.settings} onPress={() =>  {
              navigation.goBack();
              isSoundOn && playClickSound()
              }
            }>
            <Image source={require('../../assets/header/back.png')} />
          </TouchableOpacity>
        <View>
         
        </View>
        <View style={styles.coins}>
          <Text style={[styles.coin, { fontFamily: fonts.regular }]}>{coins}</Text>
          <Image source={require('../../assets/header/coins.png')} />
        </View>
      </View> 
      <ScrollView 
      showsVerticalScrollIndicator={false}
      style={{flex: 1}}>
      <SafeAreaView 
      style={styles.container}>
          <Image style={styles.title} source={require('../../assets/choose/title.png')} />
          <View style={styles.timeContainer}>
            {time.map((item) => renderTime(item))}
          </View>
          <TouchableOpacity
          style={styles.startButton}
              onPress={() => {
                navigation.navigate('Preparation', {time: timing});
                isSoundOn && playClickSound()
              }}
            >
              <Image source={require('../../assets/choose/start.png')} />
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
  wrapper: {
    alignItems: 'center',
    marginTop: 80,
  },
  timeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 80
  },
  time: {
    width: '40%', 
    marginBottom: 10,
    alignItems: 'center',
  },
  selectedTime: {
    width: '40%', 
    borderBottomWidth: 2,
    borderColor: '#f00000b4', 
    borderRadius: 100,
  },
  title: {
    marginBottom: 20,
  },
  startButton: {
    marginTop: 100,
    marginBottom: 40,
  },
});

export default ChooseScreen;