import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HelpScreen({ navigation }) {
  const helpSections = [
    {
      title: 'Login/Register',
      description:
        'To start, create an account or log in if you already have one. This will give you access to all the features of the application and save your data securely.',
    },
    {
      title: 'Upload Video',
      description:
        'Navigate to the upload section and select a video file for environmental analysis. Ensure the video is clear and well-lit for accurate results.',
    },
    {
      title: 'View Results',
      description:
        'Once the analysis is complete, you can view the detailed results. This includes environmental metrics, potential issues, and recommendations.',
    },
    {
      title: 'Check Notifications',
      description:
        'Enable notifications to receive real-time alerts about the status of your video analysis and important environmental updates.',
    },
    {
      title: 'Review Logs',
      description:
        'Access your activity logs to see a history of your past analyses, including dates, times, and a summary of the results.',
    },
    {
      title: 'Manage Profile',
      description:
        'Keep your profile information up to date. You can change your password, update your contact details, and manage your app preferences.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Transparent Status Bar */}
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Curved Gradient Header */}
      <LinearGradient colors={['#0f9d58', '#00994c']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
      </LinearGradient>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.subTitle}>How to use the App</Text>

        {helpSections.map((section, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardTitle}>{section.title}</Text>
            <Text style={styles.cardDesc}>{section.description}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingTop: 60, // space for status bar
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#fff' },

  scrollContent: {
    padding: 20,
    paddingTop: 150, // push content below header
    paddingBottom: 30,
  },
  subTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 15,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
