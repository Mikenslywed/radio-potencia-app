import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';

export default function HomeScreen() {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const radioUrl = 'https://stream.zeno.fm/7ugcxn7uk2zuv';

  // Fix: Update audio configuration to avoid deprecation warnings
  useEffect(() => {
    (async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,
          shouldDuckAndroid: true,
        });
      } catch (e) {
        console.warn('No se pudo configurar el modo de audio:', e);
      }
    })();
  }, []);

  useEffect(() => {
    if (isPlaying) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(animation, { toValue: 1, duration: 500, easing: Easing.linear, useNativeDriver: false }),
          Animated.timing(animation, { toValue: 0, duration: 500, easing: Easing.linear, useNativeDriver: false }),
        ])
      ).start();
    } else {
      animation.stopAnimation();
    }
  }, [isPlaying]);

  const togglePlayPause = async () => {
    try {
      if (!sound) {
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: radioUrl },
          { shouldPlay: true },
          (status) => {
            if (status.isLoaded && status.error) {
              console.error('Error en reproducción:', status.error);
              setIsPlaying(false);
            }
          }
        );
        setSound(newSound);
        setIsPlaying(true);
      } else {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      }
    } catch (error) {
      console.error('Error al reproducir la radio:', error);
      alert('No se pudo conectar a la radio. Verifica tu conexión a internet.');
    }
  };

  useEffect(() => {
    return () => {
      // Mantén la reproducción si está sonando; si no, libera el recurso
      if (sound && !isPlaying) {
        sound.unloadAsync();
      }
    };
  }, [sound, isPlaying]);

  const barHeights = [0, 1, 2, 3, 4].map(i =>
    animation.interpolate({
      inputRange: [0, 1],
      outputRange: [10 + i * 3, 35 + i * 3],
    })
  );

  return (
    <LinearGradient
      colors={['#0f2027', '#203a43', '#2c5364']} // 🌌 degradado azul–gris oscuro profesional
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome to</Text>
      <Text style={styles.name}>
        <Text style={styles.gradientText}>Radio Tele Potencia</Text>
      </Text>
      <Text style={styles.subtitle}>International</Text>

      <View style={styles.descriptionBox}>
        <Text style={styles.description}>Your favorite radio station</Text>
      </View>

      {isPlaying && (
        <View style={styles.barsContainer}>
          {barHeights.map((height, index) => (
            <Animated.View key={index} style={[styles.bar, { height }]} />
          ))}
        </View>
      )}

      <TouchableOpacity onPress={togglePlayPause} style={styles.playButton}>
        <LinearGradient
          colors={['#6366f1', '#8b5cf6']}
          style={styles.gradientButton}
        >
          <Ionicons name={isPlaying ? 'pause' : 'play'} size={40} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#fff',
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 6,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  gradientText: {
    color: '#a0f0ff',
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 15,
  },
  descriptionBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginBottom: 25,
  },
  description: {
    color: '#e5e7eb',
    fontSize: 14,
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 40,
    marginBottom: 30,
  },
  bar: {
    width: 6,
    marginHorizontal: 4,
    borderRadius: 3,
    backgroundColor: '#00ffcc',
  },
  playButton: {
    borderRadius: 50,
    overflow: 'hidden',
  },
  gradientButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
