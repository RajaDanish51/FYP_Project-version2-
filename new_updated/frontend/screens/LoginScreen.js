import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    setMessage("");
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigation.replace("MainApp");
    } catch (err) {
      setMessage("Invalid credentials. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Top Green Header */}
      <LinearGradient
        colors={["#00b140", "#007d33"]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Hello</Text>
        <Text style={styles.headerSubtitle}>Sign in!</Text>
      </LinearGradient>

      {/* White Card Section */}
      <View style={styles.formContainer}>
        {/* Email Input */}
        <Text style={styles.label}>Gmail</Text>
        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Password Input */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, { flex: 1, borderBottomWidth: 0 }]}
            placeholder="********"
            placeholderTextColor="#888"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeButton}
          >
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#333"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.line} />

        {/* Forgot Password */}
        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Sign In Button */}
        <TouchableOpacity
          style={styles.signInButton}
          onPress={handleLogin}
          disabled={loading}
        >
          <LinearGradient
            colors={["#00b140", "#007d33"]}
            style={styles.gradientButton}
          >
            <Text style={styles.signInText}>
              {loading ? "Signing in..." : "SIGN IN"}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Don’t have account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
            <Text style={styles.signupLink}>Sign up</Text>
          </TouchableOpacity>
        </View>

        {/* Error Message */}
        {message ? <Text style={styles.errorText}>{message}</Text> : null}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: "35%",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "600",
  },
  formContainer: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: -40,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 30,
    paddingTop: 40,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
    marginBottom: 5,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#000",
    paddingVertical: 8,
    marginBottom: 15,
    fontSize: 15,
    color: "#000",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  eyeButton: {
    position: "absolute",
    right: 0,
    padding: 8,
  },
  line: {
    height: 1,
    backgroundColor: "#000",
    marginTop: -5,
    marginBottom: 10,
  },
  forgot: {
    alignSelf: "flex-end",
    color: "#000",
    fontWeight: "600",
    marginBottom: 25,
  },
  signInButton: {
    borderRadius: 25,
    overflow: "hidden",
    marginBottom: 25,
  },
  gradientButton: {
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
  },
  signInText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  signupText: {
    color: "#000",
  },
  signupLink: {
    color: "#000",
    fontWeight: "bold",
  },
  errorText: {
    color: "red",
    textAlign: "center",
    marginTop: 10,
  },
});
