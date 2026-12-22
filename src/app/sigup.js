
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAuthActions } from "@convex-dev/auth/react";
import { useSignUpWithUsernamePassword } from
  "@convex-dev/auth/methods/username-password/react";

const C = {
  background: "#F4EFE9",
  surface: "#FFFCF8",
  burgundy: "#542B3A",
  burgundyLight: "#704653",
  dark: "#302724",
  muted: "#887B72",
  gold: "#B18B60",
  border: "#E7DDD3",
  pale: "#F0E7DE",
  white: "#FFFFFF",
  error: "#A43B42",
};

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
  const [accountCreated, setAccountCreated] = useState(false);
  const [waitingForSession, setWaitingForSession] = useState(false);
  const [pendingProfile, setPendingProfile] = useState(null);
  const submittingRef = useRef(false);
  const accountCreatedRef = useRef(false);
  const expectedUserIdRef = useRef(null);
  const signupTokensRef = useRef(null);
  const savingProfileRef = useRef(false);

  const { signUp } = useSignUpWithUsernamePassword(api.auth);
  const { setSession, signOut } = useAuthActions();
  const { isAuthenticated, isLoading: authLoading } = useConvexAuth();
  const saveProfile = useMutation(api.users.saveProfile);
  const currentUser = useQuery(api.users.getCurrentUser);

  useEffect(() => {
    if (!waitingForSession) {
      return undefined;
    }

    const timeout = setTimeout(() => {
      setWaitingForSession(false);
      setPendingProfile(null);
      setLoading(false);
      setError(
        "Your account was created, but the app has not switched to it yet. Wait a moment and press “Retry profile save”; do not register again."
      );
    }, 20000);

    return () => clearTimeout(timeout);
  }, [waitingForSession]);

  useEffect(() => {
    if (
      !waitingForSession ||
      authLoading ||
      !isAuthenticated ||
      currentUser === undefined ||
      !currentUser ||
      currentUser._id !== expectedUserIdRef.current ||
      !pendingProfile ||
      savingProfileRef.current
    ) {
      return;
    }

    const profile = pendingProfile;
    savingProfileRef.current = true;

    void (async () => {
      try {
        const savedUserId = await saveProfile({
          ...profile,
          expectedUserId: expectedUserIdRef.current,
        });

        console.log("PROFILE SAVED SUCCESSFULLY:", savedUserId);
        setWaitingForSession(false);
        setPendingProfile(null);
        setLoading(false);
        router.replace(
          profile.role === "tenant" ? "/create-request" : "/landlord/home"
        );
      } catch (err) {
        console.error("SIGNUP PROFILE SAVE FAILED:", err);
        setWaitingForSession(false);
        setPendingProfile(null);
        setLoading(false);

        if (String(err?.message || "").includes("AUTH_IDENTITY_MISMATCH")) {
          setError(
            "Your account was created, but the sign-in is still switching. Wait a moment, then press “Retry profile save”. Your profile was not written to another account."
          );
        } else {
          setError(
            `Your account exists, but the profile was not saved. Press “Retry profile save”; do not register again. ${String(err?.message || "")}`
          );
        }
      } finally {
        savingProfileRef.current = false;
      }
    })();
  }, [
    authLoading,
    currentUser,
    isAuthenticated,
    pendingProfile,
    router,
    saveProfile,
    waitingForSession,
  ]);

  const handleSignup = async () => {
    if (submittingRef.current) {
      return;
    }

    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (name.trim().length > 100) {
      setError("Your name must be 100 characters or fewer.");
      return;
    }

    const cleanPhone = phone.replace(/\D/g, "");

    if (cleanPhone.length < 9 || cleanPhone.length > 15) {
      setError("Enter a valid phone number with 9 to 15 digits.");
      return;
    }

    if (!accountCreatedRef.current) {
      if (!password || !confirmPassword) {
        setError("Please fill in all fields.");
        return;
      }

      if (password.length < 10) {
        setError("Password must contain at least 10 characters.");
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
    }

    let keepLoadingWhileWaiting = false;

    try {
      submittingRef.current = true;
      setLoading(true);

      if (!accountCreatedRef.current) {
        if (authLoading) {
          setError("Please wait for sign-in to finish loading, then try again.");
          return;
        }

        if (isAuthenticated) {
          await signOut();
        }

        const result = await signUp({
          username: cleanPhone,
          password,
        });

        if (result.status !== "complete") {
          const authError = result.userError?.error;

          if (authError === "OTHER_ERROR") {
            setError(
              "We couldn't finish signing you in. Your account may already exist. Sign in with this same phone number before trying to register again."
            );
            return;
          }

          const signupErrors = {
            USERNAME_TAKEN: "This phone number is already registered. Sign in with it instead.",
            PASSWORD_TOO_SHORT:
              "Password must contain at least 10 characters.",
            PASSWORD_TOO_COMMON:
              "Please choose a less common password.",
            PASSWORD_HAS_SURROUNDING_WHITESPACE:
              "Password cannot start or end with a space.",
          };

          setError(
            signupErrors[authError] ||
              "Unable to create your account. Please try again."
          );
          return;
        }

        expectedUserIdRef.current = result.tokens.userId;
        signupTokensRef.current = result.tokens;
        accountCreatedRef.current = true;
        setAccountCreated(true);
      }

      if (signupTokensRef.current) {
        await setSession(signupTokensRef.current);
      }

      setPendingProfile({
        name: name.trim(),
        phone: phone.trim(),
        role,
      });
      setWaitingForSession(true);
      keepLoadingWhileWaiting = true;
    } catch (err) {
      console.error("SIGNUP FAILED:", err);

      if (accountCreatedRef.current) {
        if (String(err?.message || "").includes("AUTH_IDENTITY_MISMATCH")) {
          setError(
            "Your account was created, but the app is still switching to it. No profile was written to the wrong account. Wait a moment, then press “Retry profile save”."
          );
          return;
        }

        setError(
          `Your account exists, but the profile was not saved. Correct the details if needed, then press “Retry profile save”; do not register again. ${String(err?.message || "")}`
        );
        return;
      }

      const message = String(err?.message || "");

      if (
        message.toLowerCase().includes("username") ||
        message.toLowerCase().includes("taken")
      ) {
        setError("This phone number may already be registered.");
      } else {
        setError(
          message || "Unable to create your account. Please try again."
        );
      }
    } finally {
      submittingRef.current = false;
      if (!keepLoadingWhileWaiting) {
        setLoading(false);
      }
    }
  };

  const renderInput = ({
    label,
    icon,
    placeholder,
    value,
    onChangeText,
    keyboardType = "default",
    secureTextEntry = false,
    autoCapitalize = "none",
    editable = !loading,
    maxLength,
    rightElement,
  }) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputContainer}>
        <Ionicons name={icon} size={18} color={C.muted} />

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#B1A49B"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          editable={editable}
          maxLength={maxLength}
        />

        {rightElement}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Top navigation */}
          <View style={styles.topBar}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={19} color={C.dark} />
            </Pressable>

            <View style={styles.brand}>
              <View style={styles.brandIcon}>
                <Ionicons name="home" size={17} color={C.white} />
              </View>
              <Text style={styles.brandName}>BetLink</Text>
            </View>

            <View style={styles.topRight}>
              <View style={styles.onlineDot} />
              <Text style={styles.topLabel}>SIGN UP</Text>
            </View>
          </View>

          {/* Page introduction */}
          <View style={styles.headingSection}>
            <Text style={styles.eyebrow}>WELCOME TO BETLINK</Text>

            <Text style={styles.title}>Create your account</Text>

            <Text style={styles.subtitle}>
              A few details to get you connected.
            </Text>
          </View>

          {/* Form card */}
          <View style={styles.formCard}>
            {/* Account type */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Account type</Text>
              <Text style={styles.requiredLabel}>REQUIRED</Text>
            </View>

            <View style={styles.roleContainer}>
              <Pressable
                style={[
                  styles.roleOption,
                  role === "tenant" && styles.activeRole,
                ]}
                onPress={() => setRole("tenant")}
              >
                <View
                  style={[
                    styles.roleIcon,
                    role === "tenant" && styles.activeRoleIcon,
                  ]}
                >
                  <Ionicons
                    name="key-outline"
                    size={19}
                    color={role === "tenant" ? C.white : C.burgundy}
                  />
                </View>

                <View style={styles.roleInfo}>
                  <Text
                    style={[
                      styles.roleTitle,
                      role === "tenant" && styles.activeRoleText,
                    ]}
                  >
                    Tenant
                  </Text>
                  <Text
                    style={[
                      styles.roleDescription,
                      role === "tenant" && styles.activeRoleDescription,
                    ]}
                  >
                    Find a home
                  </Text>
                </View>

                <Ionicons
                  name={
                    role === "tenant"
                      ? "checkmark-circle"
                      : "ellipse-outline"
                  }
                  size={19}
                  color={role === "tenant" ? C.white : "#B6A69B"}
                />
              </Pressable>

              <Pressable
                style={[
                  styles.roleOption,
                  role === "landlord" && styles.activeRole,
                ]}
                onPress={() => setRole("landlord")}
              >
                <View
                  style={[
                    styles.roleIcon,
                    role === "landlord" && styles.activeRoleIcon,
                  ]}
                >
                  <Ionicons
                    name="business-outline"
                    size={19}
                    color={role === "landlord" ? C.white : C.burgundy}
                  />
                </View>

                <View style={styles.roleInfo}>
                  <Text
                    style={[
                      styles.roleTitle,
                      role === "landlord" && styles.activeRoleText,
                    ]}
                  >
                    Landlord
                  </Text>
                  <Text
                    style={[
                      styles.roleDescription,
                      role === "landlord" && styles.activeRoleDescription,
                    ]}
                  >
                    Find tenants
                  </Text>
                </View>

                <Ionicons
                  name={
                    role === "landlord"
                      ? "checkmark-circle"
                      : "ellipse-outline"
                  }
                  size={19}
                  color={role === "landlord" ? C.white : "#B6A69B"}
                />
              </Pressable>
            </View>

            <View style={styles.sectionDivider} />

            {/* Personal information */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Personal information</Text>
            </View>

            {renderInput({
              label: "Full name",
              icon: "person-outline",
              placeholder: "Enter your full name",
              value: name,
              onChangeText: setName,
              autoCapitalize: "words",
              maxLength: 100,
            })}

            {renderInput({
              label: "Phone number",
              icon: "call-outline",
              placeholder: "+251 9XX XXX XXX",
              value: phone,
              onChangeText: setPhone,
              keyboardType: "phone-pad",
              editable: !loading && !accountCreated,
            })}

            <View style={styles.sectionDivider} />

            {/* Security */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Account security</Text>
            </View>

            {renderInput({
              label: "Password",
              icon: "lock-closed-outline",
              placeholder: "Create a password",
              value: password,
              onChangeText: setPassword,
              secureTextEntry: !showPassword,
              rightElement: (
                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={10}
                >
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={19}
                    color={C.muted}
                  />
                </Pressable>
              ),
            })}

            {renderInput({
              label: "Confirm password",
              icon: "shield-checkmark-outline",
              placeholder: "Enter your password again",
              value: confirmPassword,
              onChangeText: setConfirmPassword,
              secureTextEntry: !showPassword,
            })}

            <Text style={styles.passwordHint}>
              Use at least 10 characters for your password.
            </Text>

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
                  <Ionicons name="checkmark" size={14} color={C.white} />
                )}
              </View>

              <Text style={styles.termsText}>
                I agree to the{" "}
                <Text style={styles.termsHighlight}>Terms of Service</Text>
                {" "}and{" "}
                <Text style={styles.termsHighlight}>Privacy Policy</Text>.
              </Text>
            </Pressable>

            {/* Error */}
            {error ? (
              <View style={styles.errorBox}>
                <Ionicons
                  name="alert-circle-outline"
                  size={18}
                  color={C.error}
                />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Submit */}
            <Pressable
              style={({ pressed }) => [
                styles.button,
                loading && styles.disabledButton,
                pressed && !loading && styles.buttonPressed,
              ]}
              onPress={handleSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={C.white} />
              ) : (
                <>
                  <Text style={styles.buttonText}>
                    {accountCreated ? "Retry profile save" : "Create account"}
                  </Text>
                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color={C.white}
                  />
                </>
              )}
            </Pressable>

            <View style={styles.secureNote}>
              <Ionicons
                name="lock-closed"
                size={12}
                color={C.muted}
              />
              <Text style={styles.secureText}>
                Your account information is kept secure.
              </Text>
            </View>
          </View>

          {/* Sign in */}
          <View style={styles.signinRow}>
            <Text style={styles.signinText}>
              Already have an account?
            </Text>

            <Pressable onPress={() => router.push("/signIn")}>
              <Text style={styles.signinLink}>Sign in</Text>
            </Pressable>
          </View>

          <Text style={styles.footerText}>
            BETLINK · FIND YOUR PLACE
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },

  flex: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 7,
    paddingBottom: 28,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  backButton: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    justifyContent: "center",
    alignItems: "center",
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  brandIcon: {
    width: 29,
    height: 29,
    borderRadius: 9,
    backgroundColor: C.burgundy,
    justifyContent: "center",
    alignItems: "center",
  },

  brandName: {
    color: C.burgundy,
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  topRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: C.pale,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
  },

  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#82916F",
  },

  topLabel: {
    color: C.muted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  headingSection: {
    marginBottom: 19,
  },

  eyebrow: {
    color: C.gold,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.6,
    marginBottom: 7,
  },

  title: {
    color: C.dark,
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: -0.8,
  },

  subtitle: {
    color: C.muted,
    fontSize: 12,
    marginTop: 6,
    lineHeight: 18,
  },

  formCard: {
    backgroundColor: C.surface,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
    shadowColor: "#3A2925",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.045,
    shadowRadius: 10,
    elevation: 2,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 11,
  },

  sectionTitle: {
    color: C.dark,
    fontSize: 14,
    fontWeight: "800",
  },

  requiredLabel: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  roleContainer: {
    flexDirection: "row",
    gap: 9,
  },

  roleOption: {
    flex: 1,
    minHeight: 65,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: "#F7F1EA",
    borderWidth: 1,
    borderColor: C.border,
  },

  activeRole: {
    backgroundColor: C.burgundy,
    borderColor: C.burgundy,
  },

  roleIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#EDE1D8",
    alignItems: "center",
    justifyContent: "center",
  },

  activeRoleIcon: {
    backgroundColor: "rgba(255,255,255,0.14)",
  },

  roleInfo: {
    flex: 1,
    marginLeft: 7,
  },

  roleTitle: {
    color: C.dark,
    fontSize: 11,
    fontWeight: "800",
  },

  activeRoleText: {
    color: C.white,
  },

  roleDescription: {
    color: C.muted,
    fontSize: 8,
    marginTop: 3,
  },

  activeRoleDescription: {
    color: "#E6D7DB",
  },

  sectionDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 18,
  },

  field: {
    marginBottom: 14,
  },

  label: {
    color: "#51413A",
    fontSize: 11,
    fontWeight: "800",
    marginBottom: 7,
  },

  inputContainer: {
    height: 47,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 11,
    backgroundColor: "#FDF9F4",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  input: {
    flex: 1,
    height: "100%",
    marginLeft: 10,
    color: C.dark,
    fontSize: 12,
    paddingVertical: 0,
  },

  passwordHint: {
    color: C.muted,
    fontSize: 9,
    marginTop: -5,
    marginBottom: 15,
  },

  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
  },

  checkbox: {
    width: 19,
    height: 19,
    borderWidth: 1,
    borderColor: "#B8A69A",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },

  checkedBox: {
    backgroundColor: C.burgundy,
    borderColor: C.burgundy,
  },

  termsText: {
    flex: 1,
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
  },

  termsHighlight: {
    color: C.burgundy,
    fontWeight: "800",
  },

  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FBECEB",
    borderWidth: 1,
    borderColor: "#F0D5D3",
    borderRadius: 10,
    padding: 10,
    marginBottom: 13,
    gap: 8,
  },

  errorText: {
    color: C.error,
    fontSize: 11,
    flex: 1,
    lineHeight: 16,
  },

  button: {
    height: 49,
    backgroundColor: C.burgundy,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: C.burgundy,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },

  disabledButton: {
    opacity: 0.65,
  },

  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },

  buttonText: {
    color: C.white,
    fontSize: 13,
    fontWeight: "800",
  },

  secureNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 13,
  },

  secureText: {
    color: C.muted,
    fontSize: 9,
  },

  signinRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 21,
    gap: 5,
  },

  signinText: {
    color: C.muted,
    fontSize: 11,
  },

  signinLink: {
    color: C.burgundy,
    fontSize: 11,
    fontWeight: "900",
  },

  footerText: {
    color: "#A99A90",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.4,
    textAlign: "center",
    marginTop: 20,
  },
});
