
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useSignUpWithUsernamePassword } from
  "@convex-dev/auth/methods/username-password/react";

export default function SignupScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const initialRole =
    params.role === "landlord" ? "landlord" : "tenant";

  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { signUp } = useSignUpWithUsernamePassword(api.auth);

  const saveProfile = useMutation(api.users.saveProfile);

  const handleSignup = async () => {
    setError("");

    if (
      !name.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!accepted) {
      setError("Please accept the Terms and Privacy Policy.");
      return;
    }

    const cleanPhone = phone.replace(/\D/g, "");

    if (cleanPhone.length < 9) {
      setError("Please enter a valid phone number.");
      return;
    }

    try {
      setLoading(true);

      const result = await signUp({
        username: cleanPhone,
        password,
      });

      if (result.status !== "complete") {
        const authError = result.userError?.error;
        const signupErrors = {
          USERNAME_TAKEN: "This phone number is already registered.",
          PASSWORD_TOO_SHORT: "Password must contain at least 10 characters.",
          PASSWORD_TOO_COMMON: "Please choose a less common password.",
          PASSWORD_HAS_SURROUNDING_WHITESPACE:
            "Password cannot start or end with a space.",
        };

        setError(
          signupErrors[authError] ||
            "Unable to create your account. Please try again."
        );
        return;
      }

      await saveProfile({
        name: name.trim(),
        phone: phone.trim(),
        role,
      });

      if (role === "tenant") {
        router.replace("/create-request");
      } else {
        router.replace("/landlord/home");
      }
    } catch (err) {
      const message = String(err?.message || "");

      if (
        message.toLowerCase().includes("username") ||
        message.toLowerCase().includes("taken")
      ) {
        setError("This phone number may already be registered.");
      } else {
        setError(message || "Unable to create your account. Please try again.");
      }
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
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color="#4B2928"
            />
          </Pressable>

          <ImageBackground
            source={require("../../assets/background.png")}
            style={styles.hero}
            imageStyle={styles.heroImage}
          >
            <View style={styles.heroShade} />
          </ImageBackground>

          <Text style={styles.title}>Create Account</Text>

          <Text style={styles.subtitle}>
            Join BetLink and get started
          </Text>

          {/* Choose account role */}
          <View style={styles.roleContainer}>
            <Pressable
              style={[
                styles.roleOption,
                role === "tenant" && styles.activeRole,
              ]}
              onPress={() => setRole("tenant")}
            >
              <Text
                style={[
                  styles.roleText,
                  role === "tenant" && styles.activeRoleText,
                ]}
              >
                Tenant
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.roleOption,
                role === "landlord" && styles.activeRole,
              ]}
              onPress={() => setRole("landlord")}
            >
              <Text
                style={[
                  styles.roleText,
                  role === "landlord" && styles.activeRoleText,
                ]}
              >
                Landlord
              </Text>
            </Pressable>
          </View>

          {/* Full name */}
          <Text style={styles.label}>Full Name</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="person-outline"
              size={20}
              color="#806D65"
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#A99A91"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          {/* Phone */}
          <Text style={styles.label}>Phone Number</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="call-outline"
              size={20}
              color="#806D65"
            />

            <TextInput
              style={styles.input}
              placeholder="+251 9XX XXX XXX"
              placeholderTextColor="#A99A91"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          {/* Password */}
          <Text style={styles.label}>Password</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#806D65"
            />

            <TextInput
              style={styles.input}
              placeholder="Create a password"
              placeholderTextColor="#A99A91"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={
                  showPassword
                    ? "eye-outline"
                    : "eye-off-outline"
                }
                size={20}
                color="#806D65"
              />
            </Pressable>
          </View>

          {/* Confirm password */}
          <Text style={styles.label}>Confirm Password</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#806D65"
            />

            <TextInput
              style={styles.input}
              placeholder="Confirm your password"
              placeholderTextColor="#A99A91"
              secureTextEntry={!showPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>

          {/* Terms */}
          <Pressable
            style={styles.termsRow}
            onPress={() => setAccepted(!accepted)}
          >
            <View
              style={[
                styles.checkbox,
                accepted && styles.checkedBox,
              ]}
            >
              {accepted && (
                <Ionicons
                  name="checkmark"
                  size={15}
                  color="#FFFFFF"
                />
              )}
            </View>

            <Text style={styles.termsText}>
              I agree to the Terms of Service and Privacy Policy.
            </Text>
          </Pressable>

          {/* Error */}
          {error ? (
            <View style={styles.errorBox}>
              <Ionicons
                name="alert-circle-outline"
                size={18}
                color="#A52A35"
              />

              <Text style={styles.errorText}>
                {error}
              </Text>
            </View>
          ) : null}

          {/* Create account */}
          <Pressable
            style={[
              styles.button,
              loading && styles.disabledButton,
            ]}
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.buttonText}>
                  Create Account
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color="#FFFFFF"
                />
              </>
            )}
          </Pressable>

          {/* Sign in */}
          <View style={styles.signinRow}>
            <Text style={styles.signinText}>
              Already have an account?
            </Text>

            <Pressable
              onPress={() => router.push("/signIn")}
            >
              <Text style={styles.signinLink}>
                Sign In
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
    backgroundColor: "#F8F1E9",
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 23,
    paddingBottom: 35,
  },
  backButton: {
    width: 42,
    height: 42,
    justifyContent: "center",
    marginTop: 4,
  },
  hero: {
    height: 125,
    marginTop: 5,
    marginBottom: 18,
    justifyContent: "flex-end",
  },
  heroImage: {
    borderRadius: 16,
  },
  heroShade: {
    flex: 1,
    backgroundColor: "rgba(65, 34, 28, 0.08)",
    borderRadius: 16,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#302421",
  },
  subtitle: {
    fontSize: 14,
    color: "#88766C",
    marginTop: 5,
    marginBottom: 23,
  },
  roleContainer: {
    flexDirection: "row",
    backgroundColor: "#F0E4D9",
    borderRadius: 13,
    padding: 4,
    marginBottom: 23,
  },
  roleOption: {
    flex: 1,
    height: 43,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  activeRole: {
    backgroundColor: "#76212B",
  },
  roleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#66564E",
  },
  activeRoleText: {
    color: "#FFFFFF",
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#493632",
    marginBottom: 8,
  },
  inputContainer: {
    height: 54,
    borderWidth: 1,
    borderColor: "#E7D6C9",
    borderRadius: 13,
    backgroundColor: "#FFF9F4",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 17,
  },
  input: {
    flex: 1,
    marginLeft: 11,
    fontSize: 14,
    color: "#302421",
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    marginBottom: 20,
  },
  checkbox: {
    width: 19,
    height: 19,
    borderWidth: 1,
    borderColor: "#A98C7C",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  checkedBox: {
    backgroundColor: "#76212B",
    borderColor: "#76212B",
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    color: "#77665D",
    lineHeight: 19,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FCE8E6",
    borderRadius: 9,
    padding: 11,
    marginBottom: 15,
  },
  errorText: {
    color: "#A52A35",
    fontSize: 12,
    marginLeft: 8,
    flex: 1,
  },
  button: {
    height: 54,
    backgroundColor: "#76212B",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 3,
  },
  disabledButton: {
    opacity: 0.65,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  signinRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  signinText: {
    fontSize: 12,
    color: "#88766C",
  },
  signinLink: {
    fontSize: 12,
    color: "#76212B",
    fontWeight: "800",
    marginLeft: 5,
  },
});
