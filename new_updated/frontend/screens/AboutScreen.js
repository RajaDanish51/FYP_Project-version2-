import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const AboutApp = () => {
  return (
    <View style={styles.container}>
      {/* Transparent status bar */}
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Curved Gradient Header */}
      <LinearGradient colors={['#0f9d58', '#00994c']} style={styles.header}>
        <Ionicons name="arrow-back" size={26} color="#fff" />
        <Text style={styles.headerTitle}>About App</Text>
      </LinearGradient>

      {/* Scrollable Content */}
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/726/726623.png' }}
            style={styles.logo}
          />
          <Text style={styles.title}>AI-Based University</Text>
          <Text style={styles.subtitle}>Environment Monitoring System</Text>
          <Text style={styles.desc}>Smart monitoring through AI-powered application</Text>

          <View style={styles.card}>
            <Text style={styles.cardText}>
              This application helps universities maintain safety. Users can upload videos, and AI
              detects events like fights, fire, smoking, or unusual activities. The purpose is proactive
              monitoring without live streaming, ensuring privacy and security.
            </Text>
          </View>

          <Text style={styles.developedBy}>Developed By</Text>
          <Text style={styles.names}>Raja Danish</Text>
          <Text style={styles.names}>Mr. Umer Zia</Text>

          <Text style={styles.version}>Version 1.0 | © 2025 FYP Project</Text>
        </ScrollView>
      </SafeAreaView>

      {/* Bottom Bar (UI only) */}
      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Ionicons name="cloud-upload-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>Upload</Text>
        </View>
        <View style={styles.navItem}>
          <MaterialCommunityIcons name="file-document-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>Logs</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="home-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>Home</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="information-circle-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>About</Text>
        </View>
        <View style={styles.navItem}>
          <Ionicons name="help-circle-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>Help</Text>
        </View>
      </View>
    </View>
  );
};

export default AboutApp;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  // Curved header behind status bar
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingTop: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#fff', marginLeft: 10 },

  // Scroll content
  scrollContent: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 150,
    paddingBottom: 100,
  },
  logo: { width: 80, height: 80, marginVertical: 10 },
  title: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
  subtitle: { fontSize: 16, fontWeight: '500', color: '#555', textAlign: 'center' },
  desc: { fontSize: 13, color: '#555', textAlign: 'center', marginTop: 4 },

  card: {
    marginTop: 15,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    width: '100%',
  },
  cardText: { fontSize: 14, color: '#333', textAlign: 'justify', lineHeight: 20 },

  developedBy: { marginTop: 15, fontSize: 16, fontWeight: '700', color: '#333' },
  names: { fontSize: 15, color: '#555', marginTop: 3 },
  version: { marginTop: 15, fontSize: 13, color: '#777' },

  // Bottom UI bar
  bottomNav: {
    height: 65,
    backgroundColor: '#0f9d58',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: { alignItems: 'center' },
  navLabel: { fontSize: 12, color: '#fff', marginTop: 2 },
});
