// ...existing code...
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Linking,
  Animated,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';
// ...existing code...
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

interface VideoItem {
  id: number;
  title: string;
  link: string;
  thumbnail: string;
}

export default function TVScreen() {
  const router = useRouter();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // ...offline videos removed...

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>TV Potencia</Text>
          <Text style={styles.headerSubtitle}>Canal en vivo</Text>
        </View>

        {/* Sección LIVE con YouTube */}
        <View style={styles.liveSection}>
          <View style={styles.liveBadge}>
            <Animated.View style={[
              styles.liveIndicator,
              {
                opacity: pulseAnim
              }
            ]} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <View style={styles.liveVideoBox}>
            {Platform.OS === 'web' ? (
              (() => {
                const parentDomain = typeof window !== 'undefined' && window.location.hostname ? window.location.hostname : 'localhost';
                const twitchUrl = `https://player.twitch.tv/?channel=tele_potencia_int&parent=${parentDomain}&autoplay=true&muted=true`;
                return (
                  <iframe
                    src={twitchUrl}
                    frameBorder="0"
                    allowFullScreen={true}
                    scrolling="no"
                    height="480"
                    width="100%"
                    title="Twitch Live Stream"
                    style={{ borderRadius: 10, background: '#000', display: 'block' }}
                  />
                );
              })()
            ) : (
              <WebView
                source={{ uri: 'https://player.twitch.tv/?channel=tele_potencia_int&parent=localhost&autoplay=true&muted=true' }}
                style={styles.webview}
                allowsFullscreenVideo
                javaScriptEnabled
                domStorageEnabled
                startInLoadingState
              />
            )}
          </View>
        </View>

        {/* Sección de videos offline eliminada */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#111827',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100, // Espacio para el tab bar
  },
  header: {
    backgroundColor: '#1f2937',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: '#9ca3af',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 2,
  },
  liveSection: {
    backgroundColor: '#1f2937',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#374151',
  },
  liveVideoBox: {
    width: '100%',
    aspectRatio: 16/9,
    backgroundColor: '#000',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 10,
  },
  webview: {
    flex: 1,
    width: '100%',
    height: Platform.OS === 'web' ? 315 : undefined,
    minHeight: 200,
    borderRadius: 10,
    backgroundColor: '#000',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181b',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 10,
  },
  liveIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
    marginRight: 6,

  },
  liveText: {
    color: '#ef4444',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  workingText: {
    color: '#9ca3af',
    fontSize: 16,
    fontStyle: 'italic',
  },
  videosSection: { marginTop: 10, paddingHorizontal: 10 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 10 },
  videoItem: { 
    marginRight: 15, 
    width: width * 0.6,
    backgroundColor: '#1f2937',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  thumbnail: { 
    width: '100%', 
    height: width * 0.6 * 9/16, // 16:9 aspect ratio
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  videoTitle: { 
    color: '#fff', 
    textAlign: 'left', 
    marginTop: 8,
    marginBottom: 8,
    marginHorizontal: 10,
    fontSize: 14,
    fontWeight: '500',
  },
});
