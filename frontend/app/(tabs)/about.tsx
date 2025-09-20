import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#111827', '#6366f1', '#111827']}
        style={styles.gradient}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.logoSection}>
              <View style={styles.logoContainer}>
                <Text style={styles.logoText}>RADIO & TV</Text>
                <Text style={styles.logoSubtext}>POTENCIA</Text>
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="radio" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>Nuestra Radio</Text>
              </View>
              <Text style={styles.sectionText}>
                Radio Potencia es tu estación favorita, transmitiendo 24/7 con la mejor música, 
                noticias y entretenimiento. Nos enfocamos en mantener a nuestra audiencia informada 
                y entretenida con contenido de calidad.
              </Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="tv" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>Nuestro Canal de TV</Text>
              </View>
              <Text style={styles.sectionText}>
                TV Potencia Internacional ofrece programación variada en vivo a través de nuestra 
                transmisión digital. Desde noticias hasta entretenimiento, mantenemos a nuestros 
                televidentes conectados con contenido relevante y actual.
              </Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="people" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>Nuestra Misión</Text>
              </View>
              <Text style={styles.sectionText}>
                Brindar entretenimiento de calidad, información veraz y contenido que conecte 
                con nuestra audiencia. Nos comprometemos a ser una fuente confiable de 
                entretenimiento y comunicación para nuestra comunidad.
              </Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="star" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>Nuestros Valores</Text>
              </View>
              <View style={styles.valuesList}>
                <Text style={styles.valueItem}>• Calidad en cada transmisión</Text>
                <Text style={styles.valueItem}>• Compromiso con la audiencia</Text>
                <Text style={styles.valueItem}>• Innovación tecnológica</Text>
                <Text style={styles.valueItem}>• Contenido responsable</Text>
                <Text style={styles.valueItem}>• Servicio 24/7</Text>
              </View>
            </View>

            <View style={styles.footerSection}>
              <Text style={styles.footerText}>
                Gracias por ser parte de la familia Radio & TV Potencia
              </Text>
            </View>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingVertical: 30,
    paddingHorizontal: 40,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logoSubtext: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  sectionText: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'justify',
  },
  valuesList: {
    marginTop: 8,
  },
  valueItem: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 28,
    marginLeft: 8,
  },
  footerSection: {
    marginTop: 20,
    padding: 20,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 16,
    alignItems: 'center',
  },
  footerText: {
    color: '#6366f1',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});