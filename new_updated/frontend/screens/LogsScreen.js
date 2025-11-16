import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";

export default function EventLogsScreen({ navigation }) {
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);

  const SERVER_URL = "http://192.168.100.158:5000/get-detections"; // <-- replace with your IP

  // ⬇️ Fetch function
  const fetchLogs = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${SERVER_URL}`);
      const data = await response.json();
      setEventData(data);
    } catch (error) {
      console.error("❌ Error fetching logs:", error);
    } finally {
      setLoading(false);
    }
  };

  // ⬇️ Runs every time this screen becomes active
  useFocusEffect(
    useCallback(() => {
      console.log("🔄 Event Logs refreshed due to focus");
      fetchLogs();
    }, [])
  );

  const renderIcon = (result) => {
    if (result === "FIGHT DETECTED")
      return <MaterialCommunityIcons name="boxing-glove" size={40} color="#D32F2F" />;
    return <MaterialCommunityIcons name="shield-check-outline" size={40} color="#0f9d58" />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <LinearGradient colors={["#0f9d58", "#00994c"]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Event Logs</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.systemTitle}>
          AI-Based University{"\n"}Environment Monitoring System
        </Text>

        {loading ? (
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <ActivityIndicator size="large" color="#0f9d58" />
            <Text style={{ marginTop: 10 }}>Loading Events...</Text>
          </View>
        ) : eventData.length === 0 ? (
          <Text style={{ textAlign: "center", color: "#777", marginTop: 50 }}>
            No detections found.
          </Text>
        ) : (
          eventData.map((event, index) => (
            <View key={index} style={styles.card}>
              <View style={styles.iconBox}>{renderIcon(event.result)}</View>
              <View style={styles.cardText}>
                <Text
                  style={[
                    styles.cardTitle,
                    {
                      color:
                        event.result === "FIGHT DETECTED" ? "#D32F2F" : "#0f9d58",
                    },
                  ]}
                >
                  {event.result}
                </Text>
                <Text style={styles.cardDate}>🕒 {event.detection_time}</Text>
                <Text style={styles.cardDate}>
                  🎯 Confidence: {event.confidence?.toFixed(2)}%
                </Text>
              </View>
            </View>
          ))
        )}

        <Text style={styles.versionText}>Version 1.0 | © 2025 FYP Project</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingTop: 60,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    zIndex: 10,
  },

  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: "700", color: "#fff" },

  scrollContent: { padding: 20, paddingTop: 140, paddingBottom: 50 },

  systemTitle: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 20,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },

  iconBox: { marginRight: 20 },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: "700" },
  cardDate: { fontSize: 14, color: "#555", marginTop: 3 },

  versionText: {
    textAlign: "center",
    fontSize: 12,
    color: "#888",
    marginTop: 15,
  },
});
