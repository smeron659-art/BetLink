
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useConvexAuth, useQuery } from "convex/react";
import { router } from "expo-router";
import { api } from "../../../convex/_generated/api";

const C = {
  background: "#F8F4EF",
  burgundy: "#702D3A",
  dark: "#51212B",
  gold: "#B18A58",
  text: "#292321",
  muted: "#928780",
  border: "#EAE1D9",
  white: "#FFFFFF",
  soft: "#F4EAE7",
  green: "#42765C",
};

function InfoCard({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={20} color={C.burgundy} />
      </View>

      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>
          {value || "Not provided"}
        </Text>
      </View>

      <Ionicons
        name="checkmark-circle"
        size={19}
        color={C.green}
      />
    </View>
  );
}

function AccountItem({ icon, title, description }) {
  return (
    <View style={styles.accountItem}>
      <View style={styles.accountIcon}>
        <Ionicons name={icon} size={20} color={C.burgundy} />
      </View>

      <View style={styles.accountContent}>
        <Text style={styles.accountTitle}>{title}</Text>
        <Text style={styles.accountDescription}>
          {description}
        </Text>
      </View>

      <Ionicons
        name="checkmark-circle-outline"
        size={19}
        color={C.green}
      />
    </View>
  );
}

export default function TenantProfileScreen() {
  const { isAuthenticated, isLoading: authLoading } = useConvexAuth();
  const user = useQuery(
    api.users.getCurrentUser,
    isAuthenticated ? {} : "skip"
  );

  if (authLoading || (isAuthenticated && user === undefined)) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color={C.burgundy} />
        <Text style={styles.loadingText}>
          Loading your profile...
        </Text>
      </SafeAreaView>
    );
  }

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.loading}>
        <View style={styles.emptyIcon}>
          <Ionicons name="lock-closed-outline" size={35} color={C.burgundy} />
        </View>
        <Text style={styles.emptyTitle}>Sign-in session ended</Text>
        <Text style={styles.loadingText}>
          Sign in again to load your account details. Your profile data is stored on your account.
        </Text>
        <TouchableOpacity
          style={styles.signInButton}
          onPress={() => router.replace("/signIn")}
        >
          <Text style={styles.signInButtonText}>Sign in again</Text>
          <Ionicons name="arrow-forward" size={16} color={C.white} />
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.loading}>
        <View style={styles.emptyIcon}>
          <Ionicons
            name="person-outline"
            size={35}
            color={C.burgundy}
          />
        </View>

        <Text style={styles.emptyTitle}>
          Profile not found
        </Text>

        <Text style={styles.loadingText}>
          Please sign in again to view your profile.
        </Text>
      </SafeAreaView>
    );
  }

  const name = user.name?.trim() || "Tenant";
  const initial = name.charAt(0).toUpperCase();
  const role = user.role || "tenant";

  const formattedRole =
    role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={C.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* PAGE HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>BETLINK ACCOUNT</Text>
            <Text style={styles.pageTitle}>My Profile</Text>
            <Text style={styles.subtitle}>
              Your personal account information
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="person-outline"
              size={23}
              color={C.burgundy}
            />
          </View>
        </View>

        {/* PROFILE HERO */}
        <View style={styles.profileCard}>
          <View style={styles.profileDecoration} />

          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initial}</Text>
            </View>

            <View style={styles.verifiedIcon}>
              <Ionicons
                name="checkmark"
                size={13}
                color={C.white}
              />
            </View>
          </View>

          <Text style={styles.profileName}>{name}</Text>

          <Text style={styles.profilePhone}>
            {user.phone || "Phone number not provided"}
          </Text>

          <View style={styles.roleBadge}>
            <Ionicons
              name="person-circle-outline"
              size={15}
              color="#E8CDA9"
            />

            <Text style={styles.roleText}>
              {formattedRole.toUpperCase()} ACCOUNT
            </Text>
          </View>

          <View style={styles.profileBottom}>
            <Ionicons
              name="shield-checkmark-outline"
              size={15}
              color="#E8CDA9"
            />

            <Text style={styles.profileBottomText}>
              Your BetLink account
            </Text>
          </View>
        </View>

        {/* PERSONAL INFORMATION */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Personal information
            </Text>
            <Text style={styles.sectionSubtitle}>
              Your registered account details
            </Text>
          </View>

          <View style={styles.sectionIcon}>
            <Ionicons
              name="person-outline"
              size={18}
              color={C.burgundy}
            />
          </View>
        </View>

        <View style={styles.infoCard}>
          <InfoCard
            icon="person-outline"
            label="Full name"
            value={user.name}
          />

          <View style={styles.divider} />

          <InfoCard
            icon="call-outline"
            label="Phone number"
            value={user.phone}
          />
        </View>

        {/* ACCOUNT INFORMATION */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Account information
            </Text>
            <Text style={styles.sectionSubtitle}>
              Your account status and security
            </Text>
          </View>

          <View style={styles.sectionIcon}>
            <Ionicons
              name="settings-outline"
              size={18}
              color={C.burgundy}
            />
          </View>
        </View>

        <View style={styles.accountCard}>
          <AccountItem
            icon="person-circle-outline"
            title="Account type"
            description={`${formattedRole} account`}
          />

          <View style={styles.divider} />

          <AccountItem
            icon="shield-checkmark-outline"
            title="Account privacy"
            description="Your information belongs to your account."
          />

          <View style={styles.divider} />

          <AccountItem
            icon="lock-closed-outline"
            title="Account security"
            description="Your account is protected by BetLink authentication."
          />
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <Text style={styles.footerBrand}>BETLINK</Text>

          <Text style={styles.footerText}>
            Connecting people with homes.
          </Text>

          <Text style={styles.footerCopyright}>
            Your housing partner
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 35,
  },

  loading: {
    flex: 1,
    backgroundColor: C.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  loadingText: {
    color: C.muted,
    marginTop: 12,
    fontSize: 13,
    textAlign: "center",
  },

  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: C.soft,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyTitle: {
    color: C.dark,
    fontSize: 19,
    fontWeight: "800",
    marginTop: 16,
  },

  signInButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: C.burgundy,
    borderRadius: 11,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 18,
  },

  signInButtonText: {
    color: C.white,
    fontSize: 12,
    fontWeight: "800",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  eyebrow: {
    color: C.gold,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 7,
  },

  pageTitle: {
    color: C.dark,
    fontSize: 29,
    fontWeight: "900",
  },

  subtitle: {
    color: C.muted,
    fontSize: 12,
    marginTop: 6,
  },

  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    justifyContent: "center",
    alignItems: "center",
  },

  profileCard: {
    backgroundColor: C.burgundy,
    borderRadius: 25,
    alignItems: "center",
    paddingTop: 30,
    paddingBottom: 20,
    paddingHorizontal: 20,
    marginBottom: 30,
    overflow: "hidden",
  },

  profileDecoration: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    top: -110,
    right: -55,
  },

  avatarContainer: {
    position: "relative",
    marginBottom: 15,
  },

  avatar: {
    width: 88,
    height: 88,
    borderRadius: 30,
    backgroundColor: "#F1E2D8",
    borderWidth: 3,
    borderColor: "#D8B88F",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: C.dark,
    fontSize: 37,
    fontWeight: "900",
  },

  verifiedIcon: {
    position: "absolute",
    right: -3,
    bottom: 2,
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: C.green,
    borderWidth: 2,
    borderColor: C.burgundy,
    alignItems: "center",
    justifyContent: "center",
  },

  profileName: {
    color: C.white,
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
  },

  profilePhone: {
    color: "#E8D3D0",
    fontSize: 12,
    marginTop: 7,
  },

  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#60303A",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 15,
  },

  roleText: {
    color: "#E8CDA9",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  profileBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
    width: "100%",
    marginTop: 22,
    paddingTop: 15,
  },

  profileBottomText: {
    color: "#E8D3D0",
    fontSize: 11,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  sectionTitle: {
    color: C.text,
    fontSize: 17,
    fontWeight: "900",
  },

  sectionSubtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },

  sectionIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: C.soft,
    alignItems: "center",
    justifyContent: "center",
  },

  infoCard: {
    backgroundColor: C.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 15,
    marginBottom: 28,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
  },

  infoIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: C.soft,
    justifyContent: "center",
    alignItems: "center",
  },

  infoContent: {
    flex: 1,
    marginLeft: 13,
  },

  infoLabel: {
    color: C.muted,
    fontSize: 11,
    marginBottom: 5,
  },

  infoValue: {
    color: C.text,
    fontSize: 14,
    fontWeight: "800",
  },

  divider: {
    height: 1,
    backgroundColor: C.border,
  },

  accountCard: {
    backgroundColor: C.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 15,
  },

  accountItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
  },

  accountIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: C.soft,
    alignItems: "center",
    justifyContent: "center",
  },

  accountContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },

  accountTitle: {
    color: C.text,
    fontSize: 12,
    fontWeight: "900",
  },

  accountDescription: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
    lineHeight: 16,
  },

  footer: {
    alignItems: "center",
    marginTop: 32,
  },

  footerLine: {
    width: 40,
    height: 3,
    borderRadius: 3,
    backgroundColor: C.gold,
    marginBottom: 15,
  },

  footerBrand: {
    color: C.burgundy,
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 3,
  },

  footerText: {
    color: C.muted,
    fontSize: 11,
    marginTop: 7,
  },

  footerCopyright: {
    color: "#B1A59D",
    fontSize: 9,
    marginTop: 5,
  },
});
