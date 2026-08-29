 import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

import { api } from "../../convex/_generated/api";
import { useMutation } from "convex/react";

export default function SignIn() {
  const router = useRouter();

  
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");


  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  
  const signIn = useMutation(api.users.signin);

  const handleSignIn = async () => {
    setError("");

  
    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);
      const user = await signIn({
        phoneNumber: phone.trim(),
        password: password,
      });

      if (!user) {
        setError("Phone number or password is incorrect.");
        return;
      }

     
      if (user.role === "tenant") {
        router.replace("/tenant/home");
      } else if (user.role === "landlord") {
        router.replace("/landlord/home");
      } else {
        setError("Your account has an invalid role.");
      }
    } catch (err) {
      setError("Phone number or password is incorrect.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View style={styles.logo}>
            <Text style={styles.logoText}>B</Text>
          </View>

          <Text style={styles.brand}>BetLink</Text>

          
          <Text style={styles.title}>Welcome back</Text>

          <Text style={styles.subtitle}>
            Sign in to continue finding your next home.
          </Text>

         
          <Text style={styles.label}>Phone number</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="call-outline"
              size={20}
              color="#68736D"
            />

            <TextInput
              style={styles.input}
              placeholder="+251 9XX XXX XXX"
              placeholderTextColor="#9AA29E"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              autoCapitalize="none"
            />
          </View>

          <Text style={styles.label}>Password</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#68736D"
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#9AA29E"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              hitSlop={10}
            >
              <Ionicons
                name={
                  showPassword
                    ? "eye-outline"
                    : "eye-off-outline"
                }
                size={20}
                color="#68736D"
              />
            </Pressable>
          </View>

          
          <Pressable
            style={styles.forgotButton}
            onPress={() => {
            }}
          >
            <Text style={styles.forgotText}>
              Forgot password?
            </Text>
          </Pressable>

          
          {error ? (
            <View style={styles.errorContainer}>
              <Ionicons
                name="alert-circle-outline"
                size={18}
                color="#C43D3D"
              />
              <Text style={styles.errorText}>
                {error}
              </Text>
            </View>
          ) : null}

          
          <Pressable
            style={[
              styles.primaryButton,
              loading && styles.loadingButton,
            ]}
            onPress={handleSignIn}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.primaryButtonText}>
                  Sign In
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color="#FFFFFF"
                />
              </>
            )}
          </Pressable>
          <View style={styles.bottomRow}>
            <Text style={styles.bottomText}>
              Don't have an account?
            </Text>
            <Pressable
              onPress={() => router.push("/sigup")}
            >
              <Text style={styles.signUpText}>
                Sign Up
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFBFA",
  },

  flex: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 35,
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#174C3C",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  logoText: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "700",
  },

  brand: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0D241D",
    marginBottom: 48,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#18201C",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: "#737C77",
    marginBottom: 34,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#303A35",
    marginBottom: 8,
  },

  inputContainer: {
    height: 54,
    borderWidth: 1,
    borderColor: "#D8DEDA",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#18201C",
    marginLeft: 10,
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -5,
    marginBottom: 22,
  },

  forgotText: {
    color: "#174C3C",
    fontSize: 14,
    fontWeight: "600",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF3F3",
    borderWidth: 1,
    borderColor: "#F0CCCC",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 18,
  },

  errorText: {
    flex: 1,
    color: "#C43D3D",
    fontSize: 13,
    marginLeft: 8,
    lineHeight: 18,
  },

  primaryButton: {
    height: 54,
    borderRadius: 12,
    backgroundColor: "#174C3C",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  loadingButton: {
    opacity: 0.8,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 28,
  },

  bottomText: {
    color: "#737C77",
    fontSize: 14,
  },

  signUpText: {
    color: "#174C3C",
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 5,
  },
});   