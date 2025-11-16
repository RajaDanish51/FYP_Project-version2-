import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ResultScreen({ route, navigation }) {
  const { selectedFile } = route.params;
  const [status, setStatus] = useState("Preparing...");
  const [result, setResult] = useState(null);

  useEffect(() => {
    const uploadAndPredict = async () => {
      try {
        setStatus("Uploading video...");

        const formData = new FormData();
        formData.append("video", {
          uri: selectedFile.uri,
          name: selectedFile.name,
          type: "video/mp4",
        });

        const response = await fetch("http://192.168.100.158:5000/upload-video", {
          method: "POST",
          body: formData,
          headers: { "Content-Type": "multipart/form-data" },
        });

        setStatus("Processing and detecting activity...");

        const data = await response.json();
        if (data.result) {
          setResult(data);
          setStatus("✅ Detection Complete");
        } else {
          setStatus("⚠️ No result from server");
        }
      } catch (error) {
        console.error(error);
        setStatus("❌ Failed to process video");
      }
    };

    uploadAndPredict();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* ===== Header ===== */}
      <LinearGradient colors={["#0f9d58", "#00994c"]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Fight Detection Result</Text>
      </LinearGradient>

      {/* ===== Content ===== */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {!result ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0f9d58" />
            <Text style={styles.statusText}>{status}</Text>
          </View>
        ) : (
          <>
            {/* Result Summary */}
            <View style={styles.summaryCard}>
              <Ionicons
                name={result.result.includes("FIGHT") ? "alert-circle-outline" : "checkmark-circle-outline"}
                size={60}
                color={result.result.includes("FIGHT") ? "#ff4d4d" : "#00C851"}
              />
              <Text
                style={[
                  styles.resultText,
                  { color: result.result.includes("FIGHT") ? "#ff4d4d" : "#00C851" },
                ]}
              >
                {result.result}
              </Text>
              <Text style={styles.timeText}>
                Detection Time: {result.detection_time}
              </Text>
            </View>

            {/* Proof Frame */}
            {result.proof_frame && (
              <View style={styles.proofCard}>
                <Text style={styles.sectionTitle}>Detected Frame (Proof)</Text>
                <Image
                  source={{ uri: `data:image/jpeg;base64,${result.proof_frame}` }}
                  style={styles.proofImage}
                />
              </View>
            )}

            {/* Confidence Score */}
            <View style={styles.infoCard}>
              <Text style={styles.sectionTitle}>Model Confidence</Text>
              <Text style={styles.confidenceText}>{result.confidence.toFixed(2)}%</Text>
            </View>

            {/* Segments */}
            {result.segments && result.segments.length > 0 && (
              <View style={styles.infoCard}>
                <Text style={styles.sectionTitle}>Detected Fight Segments</Text>
                {result.segments.map((seg, index) => (
                  <Text key={index} style={styles.segmentText}>
                    • From {seg.start}s to {seg.end}s
                  </Text>
                ))}
              </View>
            )}

            {/* Notes */}
            <View style={styles.notesCard}>
              <Text style={styles.sectionTitle}>Notes</Text>
              {result?.result?.toLowerCase().includes("no fight") ? (
                <Text style={styles.notesText}>
                  No fight activity detected in the analyzed video. Everything appears
                  normal and calm.
                </Text>
              ) : (
                <Text style={styles.notesText}>
                  Potential fight detected in the video. Please review the proof frame
                  and listed time segments to verify the event.
                </Text>
              )}
            </View>

          </>
        )}
      </ScrollView>

      {/* ===== Bottom Navigation ===== */}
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: 100,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingTop: 45,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 20, color: "#fff", fontWeight: "700" },
  scrollContent: { padding: 20, alignItems: "center" },

  loadingContainer: { alignItems: "center", marginTop: 100 },
  statusText: { marginTop: 15, fontSize: 16, color: "#555" },

  summaryCard: {
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    width: "100%",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  resultText: { fontSize: 22, fontWeight: "700", marginTop: 10 },
  timeText: { fontSize: 14, color: "#555", marginTop: 5 },

  proofCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#1a1a1a", marginBottom: 8 },
  proofImage: { width: 280, height: 160, borderRadius: 10 },

  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  confidenceText: { fontSize: 18, fontWeight: "700", color: "#007E33" },
  segmentText: { fontSize: 14, color: "#555", marginTop: 3 },

  notesCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 30,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  notesText: { fontSize: 14, color: "#555", lineHeight: 20 },

  bottomNav: {
    height: 65,
    backgroundColor: "#0f9d58",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  navItem: { alignItems: "center" },
  navLabel: { fontSize: 12, color: "#fff", marginTop: 2 },
});
