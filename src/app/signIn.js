
import React, { useEffect, useState } from "react";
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
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useSignInWithUsernamePassword } from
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

export default function SignIn() {
  const router = useRouter();

  const { signIn } = useSignInWithUsernamePassword(api.auth);

  const { isAuthenticated, isLoading: authLoading } = useConvexAuth();
  const currentUser = useQuery(api.users.getCurrentUser);
  const saveProfile = useMutation(api.users.saveProfile);

  const [phone, setPhone] = useState("");
  const [profileName, setProfileName] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [selectedRole, setSelectedRole] = useState(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [waitingForProfile, setWaitingForProfile] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setProfileName("");
    setProfilePhone("");
    setSelectedRole(currentUser?.role || null);
  }, [currentUser?._id]);

  const needsProfileCompletion =
    isAuthenticated &&
    currentUser !== undefined &&
    currentUser !== null &&
    (!currentUser.name?.trim() ||
      !currentUser.phone?.trim() ||
      (currentUser.role !== "tenant" && currentUser.role !== "landlord"));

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
    } else if (
      currentUser.role === "tenant" &&
      currentUser.name?.trim() &&
      currentUser.phone?.trim()
    ) {
      router.replace("/create-request");
    } else if (
      currentUser.role === "landlord" &&
      currentUser.name?.trim() &&
      currentUser.phone?.trim()
    ) {
      router.replace("/landlord/home");
    } else {
      setError("");
    }
  }, [authLoading, currentUser, isAuthenticated, router, waitingForProfile]);

  const handleRoleSelection = (role) => {
    if (currentUser?.role && currentUser.role !== role) {
      return;
    }
    setSelectedRole(role);
    setError("");
  };

  const handleCompleteProfile = async () => {
    const role = currentUser?.role || selectedRole;
    const name = profileName.trim() || currentUser?.name?.trim() || "";
    const completedPhone =
      profilePhone.trim() || currentUser?.phone?.trim() || "";

    if (!name || !completedPhone || !role) {
      setError("Enter your name and phone number, then choose an account type.");
      return;
    }

    const phoneDigits = completedPhone.replace(/\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      setError("Enter a valid phone number with 9 to 15 digits.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await saveProfile({ name, phone: completedPhone, role });
      router.replace(
        role === "tenant" ? "/create-request" : "/landlord/home"
      );
    } catch (err) {
      setError(
        err?.message || "Unable to save your profile. Please try again."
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
          RATE_LIMITED:
            "Too many sign-in attempts. Please wait and try again.",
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

  const renderRoleSelection = () => (
    <>
      <View style={styles.headingSection}>
        <Text style={styles.eyebrow}>ONE LAST STEP</Text>
        <Text style={styles.title}>Complete your profile</Text>
        <Text style={styles.subtitle}>
          Add your contact details and choose how you want to use BetLink.
        </Text>
      </View>

      <View style={styles.formCard}>
        <View style={styles.field}>
          <Text style={styles.label}>Full name</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={18} color={C.muted} />
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              placeholderTextColor="#B1A49B"
              value={profileName || currentUser?.name || ""}
              onChangeText={setProfileName}
              editable={!loading}
              autoCapitalize="words"
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Phone number</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="call-outline" size={18} color={C.muted} />
            <TextInput
              style={styles.input}
              placeholder="+251 9XX XXX XXX"
              placeholderTextColor="#B1A49B"
              keyboardType="phone-pad"
              value={profilePhone || currentUser?.phone || ""}
              onChangeText={setProfilePhone}
              editable={!loading}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          {currentUser?.role ? "Account type" : "Choose account type"}
        </Text>
        <Text style={styles.sectionDescription}>
          {currentUser?.role
            ? "Your account type has already been set."
            : "Select the option that describes you. You can’t change it later."}
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.roleCard,
            (currentUser?.role === "tenant" || selectedRole === "tenant") &&
              styles.roleCardSelected,
            pressed && styles.pressed,
          ]}
          onPress={() => handleRoleSelection("tenant")}
          disabled={loading || Boolean(currentUser?.role && currentUser.role !== "tenant")}
        >
          <View style={styles.roleIcon}>
            <Ionicons name="key-outline" size={22} color={C.burgundy} />
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleTitle}>I'm a Tenant</Text>
            <Text style={styles.roleDescription}>I am looking for a home.</Text>
          </View>
          <Ionicons
            name={currentUser?.role === "tenant" || selectedRole === "tenant" ? "checkmark-circle" : "arrow-forward"}
            size={18}
            color={C.burgundy}
          />
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.roleCard,
            (currentUser?.role === "landlord" || selectedRole === "landlord") &&
              styles.roleCardSelected,
            pressed && styles.pressed,
          ]}
          onPress={() => handleRoleSelection("landlord")}
          disabled={loading || Boolean(currentUser?.role && currentUser.role !== "landlord")}
        >
          <View style={styles.roleIcon}>
            <Ionicons name="business-outline" size={22} color={C.burgundy} />
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleTitle}>I'm a Landlord</Text>
            <Text style={styles.roleDescription}>I want to connect with tenants.</Text>
          </View>
          <Ionicons
            name={currentUser?.role === "landlord" || selectedRole === "landlord" ? "checkmark-circle" : "arrow-forward"}
            size={18}
            color={C.burgundy}
          />
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            loading && styles.disabledButton,
            pressed && !loading && styles.pressed,
          ]}
          onPress={handleCompleteProfile}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={C.white} />
          ) : (
            <>
              <Text style={styles.primaryButtonText}>Save and continue</Text>
              <Ionicons name="arrow-forward" size={18} color={C.white} />
            </>
          )}
        </Pressable>

        {error ? <ErrorMessage message={error} /> : null}
      </View>
    </>
  );

  const renderSignInForm = () => (
    <>
      <View style={styles.headingSection}>
        <Text style={styles.eyebrow}>WELCOME BACK</Text>
        <Text style={styles.title}>Sign in to BetLink</Text>
        <Text style={styles.subtitle}>
          Continue your journey to finding the right place.
        </Text>
      </View>

      <View style={styles.formCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your account details</Text>
          <View style={styles.secureBadge}>
            <Ionicons name="lock-closed" size={10} color={C.gold} />
            <Text style={styles.secureBadgeText}>SECURE</Text>
          </View>
        </View>

        {/* Phone number */}
        <View style={styles.field}>
          <Text style={styles.label}>Phone number</Text>

          <View style={styles.inputContainer}>
            <Ionicons name="call-outline" size={18} color={C.muted} />

            <TextInput
              style={styles.input}
              placeholder="+251 9XX XXX XXX"
              placeholderTextColor="#B1A49B"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              editable={!loading}
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={18}
              color={C.muted}
            />

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#B1A49B"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              disabled={loading}
              hitSlop={10}
            >
              <Ionicons
                name={showPassword ? "eye-outline" : "eye-off-outline"}
                size={19}
                color={C.muted}
              />
            </Pressable>
          </View>
        </View>

        {/* Error */}
        {error ? <ErrorMessage message={error} /> : null}

        {/* Sign in button */}
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            loading && styles.disabledButton,
            pressed && !loading && styles.pressed,
          ]}
          onPress={handleSignIn}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={C.white} />
          ) : (
            <>
              <Text style={styles.primaryButtonText}>Sign in</Text>
              <Ionicons name="arrow-forward" size={18} color={C.white} />
            </>
          )}
        </Pressable>

        <View style={styles.securityNote}>
          <Ionicons name="shield-checkmark-outline" size={14} color={C.gold} />
          <Text style={styles.securityNoteText}>
            Your account information stays protected.
          </Text>
        </View>
      </View>

      {/* Sign up */}
      <View style={styles.signupCard}>
        <View style={styles.signupIcon}>
          <Ionicons name="person-add-outline" size={18} color={C.burgundy} />
        </View>

        <View style={styles.signupInfo}>
          <Text style={styles.signupTitle}>New to BetLink?</Text>
          <Text style={styles.signupDescription}>
            Create an account to get started.
          </Text>
        </View>

        <Pressable
          onPress={() => router.push("/sigup")}
          disabled={loading}
          style={styles.signupAction}
        >
          <Text style={styles.signupLink}>Sign up</Text>
          <Ionicons name="arrow-forward" size={14} color={C.burgundy} />
        </Pressable>
      </View>
    </>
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
              <Text style={styles.topLabel}>ACCOUNT</Text>
            </View>
          </View>

          {needsProfileCompletion
            ? renderRoleSelection()
            : renderSignInForm()}

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.footerLine} />
            <Text style={styles.footerText}>BETLINK · FIND YOUR PLACE</Text>
            <View style={styles.footerLine} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function ErrorMessage({ message }) {
  return (
    <View style={styles.errorBox}>
      <Ionicons
        name="alert-circle-outline"
        size={18}
        color={C.error}
      />
      <Text style={styles.errorText}>{message}</Text>
    </View>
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
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 7,
    paddingBottom: 28,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 29,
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
    marginBottom: 20,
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
    maxWidth: 310,
  },

  formCard: {
    backgroundColor: C.surface,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: C.border,
    padding: 17,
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
    marginBottom: 21,
  },

  sectionTitle: {
    color: C.dark,
    fontSize: 14,
    fontWeight: "800",
  },

  secureBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: C.pale,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 15,
  },

  secureBadgeText: {
    color: C.gold,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.8,
  },

  field: {
    marginBottom: 17,
  },

  label: {
    color: "#51413A",
    fontSize: 11,
    fontWeight: "800",
    marginBottom: 7,
  },

  inputContainer: {
    height: 49,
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

  primaryButton: {
    height: 49,
    backgroundColor: C.burgundy,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 9,
    shadowColor: C.burgundy,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },

  primaryButtonText: {
    color: C.white,
    fontSize: 13,
    fontWeight: "800",
  },

  disabledButton: {
    opacity: 0.65,
  },

  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },

  securityNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 14,
  },

  securityNoteText: {
    color: C.muted,
    fontSize: 9,
  },

  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FBECEB",
    borderWidth: 1,
    borderColor: "#F0D5D3",
    borderRadius: 10,
    padding: 10,
    marginTop: 2,
    marginBottom: 12,
    gap: 8,
  },

  errorText: {
    color: C.error,
    fontSize: 11,
    flex: 1,
    lineHeight: 16,
  },

  signupCard: {
    minHeight: 67,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EDE5DC",
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 10,
    marginTop: 17,
  },

  signupIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: C.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  signupInfo: {
    flex: 1,
    marginLeft: 10,
  },

  signupTitle: {
    color: C.dark,
    fontSize: 11,
    fontWeight: "800",
  },

  signupDescription: {
    color: C.muted,
    fontSize: 9,
    marginTop: 3,
  },

  signupAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
  },

  signupLink: {
    color: C.burgundy,
    fontSize: 11,
    fontWeight: "900",
  },

  roleCard: {
    minHeight: 70,
    backgroundColor: "#F7F1EA",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 11,
    paddingVertical: 10,
    marginTop: 10,
  },

  roleCardSelected: {
    borderColor: C.burgundy,
    backgroundColor: "#F7EDEF",
  },

  roleIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: C.pale,
    justifyContent: "center",
    alignItems: "center",
  },

  roleInfo: {
    flex: 1,
    marginLeft: 11,
  },

  roleTitle: {
    color: C.dark,
    fontSize: 12,
    fontWeight: "800",
  },

  roleDescription: {
    color: C.muted,
    fontSize: 9,
    marginTop: 4,
  },

  sectionDescription: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
    marginBottom: 9,
  },

  roleLoader: {
    marginTop: 15,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 24,
  },

  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: C.border,
  },

  footerText: {
    color: "#A99A90",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
});
