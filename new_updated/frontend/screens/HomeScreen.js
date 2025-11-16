import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { resetToLogin } from "../RootNavigation";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const [menuVisible, setMenuVisible] = useState(false);
  const navigation = useNavigation();
  const user = auth.currentUser;

  const handleSignOut = async () => {
    Alert.alert("Logout", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            await signOut(auth);
            resetToLogin();
          } catch (error) {
            console.error("Error signing out:", error);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Transparent status bar */}
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Header with Gradient */}
      <LinearGradient colors={["#0f9d58", "#00994c"]} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => setMenuVisible(!menuVisible)}>
            <Ionicons name="menu" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={styles.headerIcons}>
            <TouchableOpacity>
              <Ionicons name="notifications-outline" size={24} color="#fff" />
            </TouchableOpacity>

            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
              }}
              style={styles.profileImage}
            />
          </View>
        </View>

        <Text style={styles.welcomeText}>Welcome Back!</Text>
      </LinearGradient>

      {/* Logout Dropdown */}
      {menuVisible && (
        <View style={styles.menuDropdown}>
          <TouchableOpacity onPress={handleSignOut} style={styles.menuItem}>
            <Ionicons name="log-out-outline" size={20} color="#EA4335" />
            <Text style={styles.menuText}>Logout</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Body */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.appTitle}>AI-Based University</Text>
        <Text style={styles.appSubtitle}>Environment Monitoring System</Text>

        {/* Fight Detection */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Upload", { detectionType: "fight" })}
        >
          <FontAwesome5 name="user-ninja" size={28} color="#000" />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Fight Detection</Text>
            <Text style={styles.cardDesc}>
              Upload video and detect time span where fight occurred.
            </Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color="#000" />
        </TouchableOpacity>

        {/* Smoking Detection */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Upload", { detectionType: "smoking" })}
        >
          <FontAwesome5 name="smoking" size={28} color="#000" />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Smoking Detection</Text>
            <Text style={styles.cardDesc}>
              Upload video and detect time span where smoking occurred.
            </Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color="#000" />
        </TouchableOpacity>

        {/* Both Detection */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Upload", { detectionType: "both" })}
        >
          <Ionicons name="warning" size={30} color="#000" />
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Both Detection</Text>
            <Text style={styles.cardDesc}>
              Upload video and detect both fight and smoking activities.
            </Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color="#000" />
        </TouchableOpacity>
      </ScrollView>
    </View>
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
    paddingBottom: 25,
    zIndex: 10,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerIcons: { flexDirection: "row", alignItems: "center", gap: 15 },
  profileImage: { width: 35, height: 35, borderRadius: 20, borderWidth: 2, borderColor: "#fff" },
  welcomeText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 2,
    textAlign: "center",
  },
  menuDropdown: {
    position: "absolute",
    top: 85,
    left: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    width: 120,
    zIndex: 100,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 8,
  },
  menuText: { fontSize: 15, color: "#EA4335" },
  scrollContent: { padding: 20, paddingTop: 170 },
  appTitle: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#1a1a1a",
  },
  appSubtitle: {
    fontSize: 15,
    textAlign: "center",
    color: "#555",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTextContainer: { flex: 1, marginHorizontal: 10 },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: "#000" },
  cardDesc: { fontSize: 13, color: "#555" },
});
