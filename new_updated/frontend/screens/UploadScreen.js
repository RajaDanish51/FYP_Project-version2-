import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function UploadScreen({ navigation }) {
  const [selectedFile, setSelectedFile] = useState(null);

  // --- Pick Video Function ---
  const pickVideo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'video/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        const file = result.assets[0];
        setSelectedFile(file); // ✅ Save file info
        console.log('Selected file:', file);
      } else {
        setSelectedFile(null); // reset if cancelled
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to pick video');
    }
  };

  // --- Handle Submit Function ---
  // inside UploadScreen.js
  const handleSubmit = () => {
    if (!selectedFile) {
      Alert.alert("Error", "Please select a video first");
      return;
    }

    // Navigate to ResultScreen and send file info
    navigation.navigate("Result", { selectedFile });
  };


  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#0f9d58', '#00994c']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upload Video</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Ready to Analyze Your Environment?</Text>
        <Text style={styles.subtitle}>
          Upload a video from your gallery to get started.
        </Text>

        {/* Upload Box */}
        <TouchableOpacity style={styles.uploadBox} onPress={pickVideo}>
          <MaterialCommunityIcons name="cloud-upload-outline" size={48} color="#0f9d58" />
          <Text style={styles.uploadText}>Tap to select a video</Text>
          <Text style={styles.maxSize}>Max file size: 200MB</Text>
        </TouchableOpacity>

        {/* Show selected file */}
        <View style={styles.selectedFileBox}>
          {selectedFile ? (
            <Text style={styles.selectedFileText}>
              ✅ Selected: {selectedFile.name}
            </Text>
          ) : (
            <Text style={styles.noFileText}>⚠️ No file selected yet</Text>
          )}
        </View>

        {/* Supported Formats */}
        <View style={styles.formatsSection}>
          <Text style={styles.formatsTitle}>Supported Formats</Text>
          <View style={styles.formatsList}>
            {['MP4', 'AVI', 'MOV'].map((format) => (
              <View key={format} style={styles.formatItem}>
                <Ionicons name="videocam-outline" size={28} color="#000" />
                <Text style={styles.formatText}>{format}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit for Analysis</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="cloud-upload-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>Upload</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="file-document-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>Logs</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="information-circle-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>About</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="help-circle-outline" size={26} color="#fff" />
          <Text style={styles.navLabel}>Help</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    height: 140,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingTop: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#fff' },

  content: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 100,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 25,
  },

  uploadBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#0f9d58',
    borderStyle: 'dashed',
    paddingVertical: 45,
    alignItems: 'center',
    marginBottom: 10,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: 10,
    marginBottom: 5,
  },
  maxSize: { fontSize: 13, color: '#777' },

  selectedFileBox: {
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  selectedFileText: {
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '600',
  },
  noFileText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },

  formatsSection: { marginBottom: 30 },
  formatsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 16,
  },
  formatsList: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  formatItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 16,
    width: 90,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  formatText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: 6,
  },

  submitButton: {
    backgroundColor: '#0f9d58',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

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
