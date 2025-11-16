// StarterScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

export default function StarterScreen() {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={["#0f9d58", "#34a853"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      {/* Make content visible behind the status bar */}
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <View style={styles.container}>
        {/* ✅ App Logo */}
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* ✅ Title and tagline */}
        <Text style={styles.title}>Welcome to Fight Detection App</Text>
        <Text style={styles.subtitle}>
          AI-powered system for detecting violent activities in videos.
        </Text>

        {/* ✅ Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.signinButton]}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.signinText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.signupButton]}
            onPress={() => navigation.navigate("SignUp")}
          >
            <Text style={styles.signupText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 25,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#f1f1f1",
    textAlign: "center",
    marginBottom: 50,
    lineHeight: 22,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  button: {
    width: "85%",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginVertical: 8,
  },
  signinButton: {
    backgroundColor: "#fff",
  },
  signupButton: {
    borderWidth: 2,
    borderColor: "#fff",
  },
  signinText: {
    color: "#0f9d58",
    fontWeight: "600",
    fontSize: 16,
  },
  signupText: {
    color: "#ffffffff",
    fontWeight: "600",
    fontSize: 16,
  },
});
