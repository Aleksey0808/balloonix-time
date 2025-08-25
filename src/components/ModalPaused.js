import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text, ImageBackground } from 'react-native';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundProvider';

const ModalPaused = ({ navigation, visible, onClose, restart }) => {
  const fonts = useFont();
  const { isMusicOn, setIsMusicOn } = useSound();

  const toggleMusic = () => {
    setIsMusicOn(prev => !prev);
  };

  return (
      <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
        <TouchableOpacity 
          style={styles.centeredView}
          activeOpacity={1}
          onPress={onClose}
          >
          <View style={styles.modalView}>
            <Image style={styles.boardPaused} source={require('../../assets/modal/boardPaused.png')} />
              <View style={styles.wrapperTitle}>
                <Text style={[styles.text, { fontFamily: fonts?.regular }]}>Pause</Text>
              </View>
            <View style={styles.wrapperButton}>
              <TouchableOpacity onPress={() => {
                restart();
                onClose();
              }}>
                <Image source={require('../../assets/modal/restart.png')} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {
                navigation.navigate('Home');
                // onClose();
              }}>
                <Image source={require('../../assets/modal/exit.png')} />
              </TouchableOpacity>
               <TouchableOpacity onPress={() => {
                toggleMusic();
              }}>
                <Image source={require('../../assets/modal/music.png')} />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    );
  };
  
  const styles = StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(42, 41, 41, 0.85)',
    },
    modalView: {
      paddingHorizontal: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    wrapperButton: {
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 20,
      backgroundColor: '#294A6380',
      marginTop: 10,
      padding: 20,
      borderRadius: 10,
    },
    wrapperTitle: { 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#294A6380',
      marginTop: 10,
      padding: 10,
      borderRadius: 10,
    },
    text: {
      fontSize: 28,
      color: '#fff',
      textAlign: 'center',
      zIndex: 999,
    },
    boardPaused: {
      position: 'absolute',
    }
  });

export default ModalPaused;