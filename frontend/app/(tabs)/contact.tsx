import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ContactScreen() {
  const handleEmailPress = () => {
    const email = 'contacto@radiotv-potencia.com';
    Linking.openURL(`mailto:${email}`)
      .catch(() => {
        Alert.alert('Error', 'Could not open email app');
      });
  };

  const handlePhonePress = () => {
    const phone = '5169245180';
    Alert.alert(
      'Contact by phone',
      `Do you want to call ${phone}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          onPress: () => Linking.openURL(`tel:${phone}`)
            .catch(() => Alert.alert('Error', 'Could not make the call'))
        },
      ]
    );
  };

  const handleWhatsAppPress = () => {
    const phone = '5169245180';
    const message = 'Hello, I am contacting you from the Radio & TV Potencia app';
    const url = `whatsapp://send?phone=${phone}&text=${encodeURIComponent(message)}`;
    
    Linking.openURL(url)
      .catch(() => {
        Alert.alert('Error', 'WhatsApp is not installed on this device');
      });
  };

  const handleFacebookPress = () => {
    const facebookUrl = 'https://facebook.com/radiopotencia';
    Linking.openURL(facebookUrl)
      .catch(() => {
        Alert.alert('Error', 'Could not open Facebook');
      });
  };

  const handleInstagramPress = () => {
    const instagramUrl = 'https://instagram.com/radiopotencia';
    Linking.openURL(instagramUrl)
      .catch(() => {
        Alert.alert('Error', 'Could not open Instagram');
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#111827', '#1f2937', '#111827']}
        style={styles.gradient}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.header}>
              <Ionicons name="mail" size={60} color="#6366f1" />
              <Text style={styles.headerTitle}>Contact Us</Text>
              <Text style={styles.headerSubtitle}>
                We are here to listen to you
              </Text>
            </View>

            <View style={styles.contactSection}>
              <Text style={styles.sectionTitle}>Contact Information</Text>
              
              <TouchableOpacity style={styles.contactItem} onPress={handleEmailPress}>
                <View style={styles.contactIcon}>
                  <Ionicons name="mail" size={24} color="#6366f1" />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>Email</Text>
                  <Text style={styles.contactValue}>radiotelepotenciafm@gmail.com</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.contactItem} onPress={handlePhonePress}>
                <View style={styles.contactIcon}>
                  <Ionicons name="call" size={24} color="#6366f1" />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>Phone</Text>
                  <Text style={styles.contactValue}>+1 (516) 924-5180</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.contactItem} onPress={handleWhatsAppPress}>
                <View style={styles.contactIcon}>
                  <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>WhatsApp</Text>
                  <Text style={styles.contactValue}>Send message</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>
            </View>

            <View style={styles.socialSection}>
              <Text style={styles.sectionTitle}>Follow us on Social Media</Text>
              
              <View style={styles.socialButtons}>
                <TouchableOpacity style={styles.socialButton} onPress={handleFacebookPress}>
                  <Ionicons name="logo-facebook" size={30} color="#1877F2" />
                  <Text style={styles.socialButtonText}>Facebook</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton} onPress={handleInstagramPress}>
                  <Ionicons name="logo-instagram" size={30} color="#E4405F" />
                  <Text style={styles.socialButtonText}>Instagram</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.donationSection}>
              <View style={styles.donationHeader}>
                <Ionicons name="heart" size={24} color="#6366f1" />
                <Text style={styles.sectionTitle}>Support Us</Text>
              </View>
              <Text style={styles.donationSubtitle}>
                Your support helps us continue sharing the message of hope
              </Text>
              
              <TouchableOpacity 
                style={styles.donationItem}
                onPress={() => Linking.openURL('https://paypal.me/RadioPotenciaFM')}
              >
                <View style={styles.donationIcon}>
                  <Ionicons name="logo-paypal" size={24} color="#00457C" />
                </View>
                <View style={styles.donationInfo}>
                  <Text style={styles.donationLabel}>PayPal</Text>
                  <Text style={styles.donationValue}>paypal.me/RadioPotenciaFM</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>

              <View style={styles.donationItem}>
                <View style={styles.donationIcon}>
                  <Ionicons name="cash" size={24} color="#6366f1" />
                </View>
                <View style={styles.donationInfo}>
                  <Text style={styles.donationLabel}>Zelle</Text>
                  <Text style={styles.donationValue}>+1 516-924-5180</Text>
                </View>
              </View>
            </View>

            <View style={styles.footerSection}>
              <Text style={styles.footerText}>
                We look forward to hearing from you soon!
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
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headerTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 16,
    textAlign: 'center',
  },
  headerSubtitle: {
    color: '#9ca3af',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
  },
  contactSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  contactIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    color: '#9ca3af',
    fontSize: 14,
    marginBottom: 2,
  },
  contactValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  socialSection: {
    marginBottom: 32,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  socialButton: {
    backgroundColor: '#1f2937',
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 120,
  },
  socialButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  donationSection: {
    marginBottom: 32,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    padding: 20,
    borderRadius: 16,
  },
  donationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  donationSubtitle: {
    color: '#d1d5db',
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  donationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  donationIcon: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  donationInfo: {
    flex: 1,
  },
  donationLabel: {
    color: '#9ca3af',
    fontSize: 14,
    marginBottom: 2,
  },
  donationValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  infoSection: {
    marginBottom: 32,
  },
  scheduleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  scheduleLabel: {
    color: '#d1d5db',
    fontSize: 16,
  },
  scheduleValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  footerSection: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  footerText: {
    color: '#6366f1',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});