
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useSignInWithUsernamePassword } from
  "@convex-dev/auth/methods/username-password/react";

export default function SignIn() {
  const router = useRouter();

  const { signIn } = useSignInWithUsernamePassword(api.auth);

  const { isAuthenticated, isLoading: authLoading } = useConvexAuth();
  const currentUser = useQuery(api.users.getCurrentUser);
  const saveRole = useMutation(api.users.saveRole);

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [waitingForProfile, setWaitingForProfile] = useState(false);
  const [error, setError] = useState("");

  const needsRoleSelection =
    isAuthenticated &&
    currentUser !== undefined &&
    currentUser !== null &&
    currentUser.role !== "tenant" &&
    currentUser.role !== "landlord";

  useEffect(() => {
    if (!waitingForProfile) {
      return undefined;
    }

    const timeout = setTimeout(() => {
      setWaitingForProfile(false);
      setLoading(false);
      setError(
        "Sign in is taking too long. Check your connection and try again."
      );
    }, 15000);

    return () => clearTimeout(timeout);
  }, [waitingForProfile]);

  useEffect(() => {
    if (!waitingForProfile || authLoading || !isAuthenticated) {
      return;
    }

    if (currentUser === undefined) {
      return;
    }

    setWaitingForProfile(false);
    setLoading(false);

    if (currentUser === null) {
      setError(
        "You signed in, but your profile was not found. Please contact support."
      );
    } else if (currentUser.role === "tenant") {
      router.replace("/create-request");
    } else if (currentUser.role === "landlord") {
      router.replace("/landlord/home");
    } else {
      setError("");
    }
  }, [authLoading, currentUser, isAuthenticated, router, waitingForProfile]);

  const handleRoleSelection = async (role) => {
    setError("");
    setLoading(true);

    try {
      await saveRole({ role });
      router.replace(
        role === "tenant" ? "/create-request" : "/landlord/home"
      );
    } catch (err) {
      setError(
        err?.message || "Unable to save your account type. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    setError("");

    const cleanPhone = phone.replace(/\D/g, "");

    if (!cleanPhone || !password) {
      setError("Please enter your phone number and password.");
      return;
    }

    try {
      setLoading(true);

      const result = await signIn({
        username: cleanPhone,
        password,
      });

      if (result.status !== "complete") {
        setLoading(false);

        const authError = result.userError?.error;
        const signInErrors = {
          USER_NOT_FOUND: "No account was found for this phone number.",
          INVALID_CREDENTIALS: "The phone number or password is incorrect.",
          RATE_LIMITED: "Too many sign-in attempts. Please wait and try again.",
        };

        setError(
          signInErrors[authError] ||
            "Unable to sign in. Please check your details and try again."
        );
        return;
      }

      setWaitingForProfile(true);
    } catch (err) {
      setLoading(false);
      setError(
        err?.message || "Unable to sign in. Please check your details."
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.logo}>BETILINK</Text>
          <Text style={styles.tagline}>Find your place. Feel at home.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>
            {needsRoleSelection ? "Complete Your Profile" : "Welcome Back"}
          </Text>

          <Text style={styles.subtitle}>
            {needsRoleSelection
              ? "Choose how you use BetLink to finish setting up your account."
              : "Sign in to continue to your BetLink account."}
          </Text>

          {needsRoleSelection ? (
            <View style={styles.roleRepair}>
              <TouchableOpacity
                style={[styles.roleChoiceButton, loading && styles.disabledButton]}
                onPress={() => handleRoleSelection("tenant")}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.signInButtonText}>I'm a Tenant</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.roleChoiceButton,
                  styles.landlordChoiceButton,
                  loading && styles.disabledButton,
                ]}
                onPress={() => handleRoleSelection("landlord")}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#762B40" />
                ) : (
                  <Text style={styles.landlordChoiceText}>I'm a Landlord</Text>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={styles.label}>Phone Number</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter your phone number"
                placeholderTextColor="#A49A91"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                editable={!loading}
              />

              <Text style={styles.label}>Password</Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor="#A49A91"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  editable={!loading}
                />

                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  disabled={loading}
                >
                  <Text style={styles.showText}>
                    {showPassword ? "Hide" : "Show"}
                  </Text>
                </TouchableOpacity>
              </View>

              {error ? (
                <Text style={styles.errorText}>{error}</Text>
              ) : null}

              <TouchableOpacity
                style={[styles.signInButton, loading && styles.disabledButton]}
                onPress={handleSignIn}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.signInButtonText}>Sign In</Text>
                )}
              </TouchableOpacity>

              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  Don't have an account?
                </Text>

                <TouchableOpacity
                  onPress={() => router.push("/sigup")}
                  disabled={loading}
                >
                  <Text style={styles.signUpText}> Sign Up</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {needsRoleSelection && error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}
        </View>

        <Text style={styles.bottomText}>
          Your next home is closer than you think.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F1E9",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  header: {
    alignItems: "center",
    marginBottom: 35,
  },

  logo: {
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: 3,
    color: "#6F2338",
  },

  tagline: {
    fontSize: 13,
    color: "#81766D",
    marginTop: 8,
  },

  card: {
    backgroundColor: "#FFFCF8",
    borderRadius: 22,
    padding: 25,
    borderWidth: 1,
    borderColor: "#E9DED2",
  },

  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: "#302522",
  },

  subtitle: {
    fontSize: 14,
    color: "#897D73",
    marginTop: 9,
    marginBottom: 30,
    lineHeight: 21,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#45352F",
    marginBottom: 9,
    marginTop: 17,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: "#E3D6CA",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: "#302522",
    backgroundColor: "#FFFFFF",
  },

  passwordContainer: {
    height: 54,
    borderWidth: 1,
    borderColor: "#E3D6CA",
    borderRadius: 12,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  passwordInput: {
    flex: 1,
    fontSize: 15,
    color: "#302522",
  },

  showText: {
    color: "#8B344B",
    fontWeight: "700",
    fontSize: 13,
  },

  errorText: {
    color: "#B42318",
    fontSize: 13,
    marginTop: 15,
    lineHeight: 19,
  },

  roleRepair: {
    marginTop: 4,
  },

  roleChoiceButton: {
    height: 55,
    backgroundColor: "#762B40",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },

  landlordChoiceButton: {
    backgroundColor: "#F0E4D9",
  },

  landlordChoiceText: {
    color: "#762B40",
    fontSize: 16,
    fontWeight: "800",
  },

  signInButton: {
    height: 55,
    backgroundColor: "#762B40",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 28,
  },

  disabledButton: {
    opacity: 0.7,
  },

  signInButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  footerText: {
    color: "#81766D",
    fontSize: 14,
  },

  signUpText: {
    color: "#762B40",
    fontWeight: "800",
    fontSize: 14,
  },

  bottomText: {
    textAlign: "center",
    color: "#A09388",
    fontSize: 12,
    marginTop: 28,
  },
});
