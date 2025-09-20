import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface Movie {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
}

const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Película 1',
    url: 'https://drive.google.com/file/d/1EWBEnzUBcBi0B1YBAVsAqBo7uroffoqW/view?usp=sharing',
    thumbnail: '🎬',
  },
  {
    id: '2',
    title: 'Película 2',
    url: 'https://drive.google.com/file/d/1hbvBPDaXxgPrn0CHZQR7u6eLfHYucbjQ/view?usp=sharing',
    thumbnail: '🎥',
  },
  {
    id: '3',
    title: 'Película 3',
    url: 'https://drive.google.com/file/d/1X8LEgb4j_ByVrtzmFDev8AXLukDxxLeh/view?usp=sharing',
    thumbnail: '🎞️',
  },
  {
    id: '4',
    title: 'Película 4',
    url: 'https://drive.google.com/file/d/1q5USF94lLPXlst0E2-fOzW6YpoJgCMoD/view?usp=sharing',
    thumbnail: '📽️',
  },
];

export default function MoviesScreen() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);

  const handleMoviePress = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleBackPress = () => {
    setSelectedMovie(null);
  };

  const convertGoogleDriveUrl = (url: string) => {
    // Convert Google Drive share URL to embed URL
    const fileId = url.match(/\/d\/(.*?)\//)?.[1];
    if (fileId) {
      return `https://drive.google.com/file/d/${fileId}/preview`;
    }
    return url;
  };

  if (selectedMovie) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.playerHeader}>
          <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.playerTitle}>{selectedMovie.title}</Text>
        </View>
        
        <View style={styles.playerContainer}>
          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#6366f1" />
              <Text style={styles.loadingText}>Cargando película...</Text>
            </View>
          )}
          
          <WebView
            source={{ uri: convertGoogleDriveUrl(selectedMovie.url) }}
            style={styles.webView}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            javaScriptEnabled={true}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
            userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#111827', '#1f2937', '#111827']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Películas</Text>
          <Text style={styles.headerSubtitle}>Selecciona una película para ver</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.moviesGrid}>
            {MOVIES.map((movie) => (
              <TouchableOpacity
                key={movie.id}
                style={styles.movieCard}
                onPress={() => handleMoviePress(movie)}
              >
                <View style={styles.movieThumbnail}>
                  <Text style={styles.thumbnailEmoji}>{movie.thumbnail}</Text>
                </View>
                <View style={styles.movieInfo}>
                  <Text style={styles.movieTitle}>{movie.title}</Text>
                  <View style={styles.playIndicator}>
                    <Ionicons name="play-circle" size={24} color="#6366f1" />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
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
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  headerTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: '#9ca3af',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  moviesGrid: {
    padding: 20,
    gap: 16,
  },
  movieCard: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  movieThumbnail: {
    width: '100%',
    height: 120,
    backgroundColor: '#374151',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  thumbnailEmoji: {
    fontSize: 48,
  },
  movieInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  movieTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  playIndicator: {
    marginLeft: 12,
  },
  // Player styles
  playerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  playerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  playerContainer: {
    flex: 1,
    position: 'relative',
  },
  webView: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  loadingText: {
    color: 'white',
    fontSize: 16,
    marginTop: 16,
  },
});