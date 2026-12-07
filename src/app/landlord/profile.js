
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { router } from "expo-router";
import { api } from "../../../convex/_generated/api";

const COLORS = {
  burgundy: "#701F35",
  burgundyLight: "#F8EEF1",
  background: "#F8F6F3",
  white: "#FFFFFF",
  text: "#292426",
  secondary: "#8B8284",
  border: "#EEE8E5",
  success: "#27845B",
};

export default function LandlordProfileScreen() {
  const currentUser = useQuery(api.users.getCurrentUser);
  const { signOut } = useAuthActions();
  const [signingOut, setSigningOut] = useState(false);

  const getInitials = (name) => {
    if (!name) return "L";

    return name
      .trim()
      .split(" ")
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
  };

  const handleSignOut = () => {
    Alert.alert(
      "Sign out",
      "Are you sure you want to sign out of your BetLink account?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign out",
          style: "destructive",
          onPress: async () => {
            try {
              setSigningOut(true);
              await signOut();
              router.replace("/");
            } catch (error) {
              Alert.alert(
                "Sign out failed",
                error?.message || "Please try again."
              );
              setSigningOut(false);
            }
          },
        },
      ]
    );
  };

  if (currentUser === undefined) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.burgundy} />
        <Text style={styles.loadingText}>Loading your profile...</Text>
      </SafeAreaView>
    );
  }

  if (!currentUser) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Ionicons
          name="person-circle-outline"
          size={54}
          color={COLORS.secondary}
        />
        <Text style={styles.emptyTitle}>Profile not available</Text>
        <Text style={styles.emptyText}>
          Please sign in to view your profile.
        </Text>
      </SafeAreaView>
    );
  }

  const name = currentUser.name || "Landlord";
  const phone = currentUser.phone || "Not provided";

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Page heading */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>My Profile</Text>
            <Text style={styles.headerSubtitle}>
              Manage your account information
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="person-outline"
              size={22}
              color={COLORS.burgundy}
            />
          </View>
        </View>

        {/* Profile identity card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(name)}</Text>
          </View>

          <Text style={styles.profileName}>{name}</Text>

          <View style={styles.roleBadge}>
            <Ionicons name="business-outline" size={14} color={COLORS.burgundy} />
            <Text style={styles.roleText}>LANDLORD</Text>
          </View>

          <Text style={styles.profileDescription}>
            Your BetLink landlord account
          </Text>
        </View>

        {/* Personal information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <Text style={styles.sectionDescription}>
            Your registered account details
          </Text>

          <View style={styles.informationCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="person-outline"
                  size={20}
                  color={COLORS.burgundy}
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Full name</Text>
                <Text style={styles.infoValue}>{name}</Text>
              </View>
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="call-outline"
                  size={20}
                  color={COLORS.burgundy}
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Phone number</Text>
                <Text style={styles.infoValue}>{phone}</Text>
              </View>
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={20}
                  color={COLORS.burgundy}
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Account type</Text>
                <Text style={styles.infoValue}>Landlord</Text>
              </View>

              <View style={styles.verifiedBadge}>
                <Ionicons
                  name="checkmark-circle"
                  size={15}
                  color={COLORS.success}
                />
                <Text style={styles.verifiedText}>Active</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Account information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <View style={styles.informationCard}>
            <View style={styles.accountRow}>
              <View style={styles.accountIcon}>
                <Ionicons
                  name="home-outline"
                  size={20}
                  color={COLORS.burgundy}
                />
              </View>

              <View style={styles.accountContent}>
                <Text style={styles.accountTitle}>BetLink Landlord</Text>
                <Text style={styles.accountSubtitle}>
                  Find tenants for your property
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Sign out */}
        <Pressable
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && { opacity: 0.75 },
            signingOut && { opacity: 0.6 },
          ]}
          onPress={handleSignOut}
          disabled={signingOut}
        >
          {signingOut ? (
            <ActivityIndicator color={COLORS.burgundy} />
          ) : (
            <>
              <Ionicons
                name="log-out-outline"
                size={21}
                color={COLORS.burgundy}
              />
              <Text style={styles.signOutText}>Sign out</Text>
            </>
          )}
        </Pressable>

        <Text style={styles.footerText}>
          BetLink · Your housing connection
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    color: COLORS.secondary,
    fontSize: 14,
  },

  emptyTitle: {
    marginTop: 12,
    fontSize: 19,
    fontWeight: "700",
    color: COLORS.text,
  },

  emptyText: {
    marginTop: 6,
    fontSize: 14,
    color: COLORS.secondary,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  headerTitle: {
    fontSize: 27,
    fontWeight: "800",
    color: COLORS.text,
  },

  headerSubtitle: {
    fontSize: 13,
    color: COLORS.secondary,
    marginTop: 5,
  },

  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.burgundyLight,
    alignItems: "center",
    justifyContent: "center",
  },

  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  avatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: COLORS.burgundy,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  avatarText: {
    fontSize: 29,
    fontWeight: "800",
    color: COLORS.white,
  },

  profileName: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
  },

  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.burgundyLight,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 11,
    gap: 6,
  },

  roleText: {
    color: COLORS.burgundy,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },

  profileDescription: {
    color: COLORS.secondary,
    fontSize: 13,
    marginTop: 12,
  },

  section: {
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  sectionDescription: {
    color: COLORS.secondary,
    fontSize: 13,
    marginTop: 5,
    marginBottom: 13,
  },

  informationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 13,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
  },

  infoIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.burgundyLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 12,
    color: COLORS.secondary,
    marginBottom: 5,
  },

  infoValue: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
  },

  infoDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 56,
  },

  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#EDF7F1",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 12,
  },

  verifiedText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.success,
  },

  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
  },

  accountIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.burgundyLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  accountContent: {
    flex: 1,
  },

  accountTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },

  accountSubtitle: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 5,
  },

  signOutButton: {
    marginTop: 30,
    height: 55,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E6C9D1",
    backgroundColor: COLORS.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  signOutText: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.burgundy,
  },

  footerText: {
    textAlign: "center",
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 23,
  },
});
