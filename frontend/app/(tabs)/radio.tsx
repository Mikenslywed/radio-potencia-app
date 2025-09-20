import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';

const RADIO_STREAM_URL = 'https://stream.zeno.fm/7ugcxn7uk2zuv';

export default function RadioScreen() {
  const [sound, setSound] = useState<Audio.Sound>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    configureAudio();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  const configureAudio = async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
      });
    } catch (error) {
      console.log('Error configuring audio:', error);
    }
  };

  const handlePlayPause = async () => {
    try {
      setIsLoading(true);
      
      if (sound) {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      } else {
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: RADIO_STREAM_URL },
          { shouldPlay: true, isLooping: false }
        );
        
        newSound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded) {
            setIsPlaying(status.isPlaying || false);
          }
        });
        
        setSound(newSound);
        setIsPlaying(true);
      }
    } catch (error) {
      console.log('Error with audio:', error);
      Alert.alert('Error', 'No se pudo reproducir la radio. Verifica tu conexión a internet.');
    } finally {
      setIsLoading(false);
    }
  };

  const stopRadio = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(undefined);
      setIsPlaying(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#111827', '#6366f1', '#111827']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.radioInfo}>
            <View style={styles.radioIcon}>
              <Ionicons name="radio" size={80} color="white" />
            </View>
            <Text style={styles.stationName}>Radio Potencia</Text>
            <Text style={styles.streamingText}>
              {isPlaying ? '📻 En vivo' : 'Presiona play para escuchar'}
            </Text>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity
              style={[styles.playButton, isLoading && styles.playButtonDisabled]}
              onPress={handlePlayPause}
              disabled={isLoading}
            >
              <Ionicons
                name={isPlaying ? 'pause' : 'play'}
                size={60}
                color="white"
              />
            </TouchableOpacity>

            {sound && (
              <TouchableOpacity style={styles.stopButton} onPress={stopRadio}>
                <Ionicons name="stop" size={30} color="white" />
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoText}>
              La radio continúa sonando mientras navegas por la app
            </Text>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  radioInfo: {
    alignItems: 'center',
    marginBottom: 60,
  },
  radioIcon: {
    width: 160,
    height: 160,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  stationName: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  streamingText: {
    color: '#d1d5db',
    fontSize: 16,
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  playButton: {
    width: 120,
    height: 120,
    backgroundColor: '#6366f1',
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  playButtonDisabled: {
    opacity: 0.6,
  },
  stopButton: {
    width: 60,
    height: 60,
    backgroundColor: '#ef4444',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 20,
    shadowColor: '#ef4444',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  infoSection: {
    paddingHorizontal: 20,
  },
  infoText: {
    color: '#9ca3af',
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});