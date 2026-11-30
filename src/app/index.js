
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Pressable,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function WelcomeScreen() {
  const router = useRouter();

  const goToSignup = (role) => {
    router.push({
      pathname: "/sigup",
      params: { role },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Brand */}
        <View style={styles.brand}>
          <View style={styles.logoIcon}>
            <Ionicons
              name="home"
              size={31}
              color="#5b1a21"
            />
          </View>

          <Text style={styles.logoText}>BetLink</Text>

          <Text style={styles.tagline}>
            FIND  ·  REQUEST  ·  CONNECT
          </Text>
        </View>

        {/* Introduction */}
        <View style={styles.intro}>
          <Text style={styles.heading}>
            Your Next Home{"\n"}
            Is Closer Than You Think
          </Text>

          <Text style={styles.description}>
            Connect with landlords or find the right
            tenant easily. Your next connection starts here.
          </Text>
        </View>

        {/* House Image */}
        <ImageBackground
          source={require("../../assets/background.png")}
          style={styles.heroImage}
          imageStyle={styles.imageRadius}
        >
          <View style={styles.imageOverlay}>
            <Text style={styles.imageCaption}>
              A better way to find your place.
            </Text>
          </View>
        </ImageBackground>

        {/* Tenant Button */}
        <Pressable
          style={({ pressed }) => [
            styles.roleButton,
            styles.tenantButton,
            pressed && styles.pressed,
          ]}
          onPress={() => goToSignup("tenant")}
        >
          <View style={styles.roleIcon}>
            <Ionicons
              name="person"
              size={23}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.roleTextContainer}>
            <Text style={styles.tenantTitle}>
              I'm a Tenant
            </Text>

            <Text style={styles.tenantSubtitle}>
              Looking for a Home
            </Text>
          </View>

          <Ionicons
            name="arrow-forward"
            size={22}
            color="#FFFFFF"
          />
        </Pressable>

        {/* Landlord Button */}
        <Pressable
          style={({ pressed }) => [
            styles.roleButton,
            styles.landlordButton,
            pressed && styles.pressed,
          ]}
          onPress={() => goToSignup("landlord")}
        >
          <View style={styles.landlordIcon}>
            <Ionicons
              name="business"
              size={23}
              color="#76212B"
            />
          </View>

          <View style={styles.roleTextContainer}>
            <Text style={styles.landlordTitle}>
              I'm a Landlord
            </Text>

            <Text style={styles.landlordSubtitle}>
              Looking for Tenants
            </Text>
          </View>

          <Ionicons
            name="arrow-forward"
            size={22}
            color="#76212B"
          />
        </Pressable>

        {/* Sign In */}
        <View style={styles.signinContainer}>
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

        <Text style={styles.footer}>
          Find your place. Make your connection.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F1E9",
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 25,
  },

  brand: {
    alignItems: "center",
    marginBottom: 30,
  },

  logoIcon: {
    width: 54,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    fontSize: 32,
    fontWeight: "800",
    color: "#501820",
    letterSpacing: -1,
  },

  tagline: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#9A795E",
    marginTop: 4,
  },

  intro: {
    marginBottom: 18,
  },

  heading: {
    fontSize: 27,
    lineHeight: 34,
    fontWeight: "800",
    color: "#302421",
    letterSpacing: -0.6,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: "#776A63",
    marginTop: 9,
    maxWidth: 310,
  },

  heroImage: {
    height: 235,
    width: "100%",
    justifyContent: "flex-end",
    marginBottom: 22,
    backgroundColor: "#E8D7C5",
  },

  imageRadius: {
    borderRadius: 19,
  },

  imageOverlay: {
    backgroundColor: "rgba(48, 24, 25, 0.48)",
    padding: 15,
    borderBottomLeftRadius: 19,
    borderBottomRightRadius: 19,
  },

  imageCaption: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  roleButton: {
    minHeight: 70,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 12,
  },

  tenantButton: {
    backgroundColor: "#76212B",
  },

  landlordButton: {
    backgroundColor: "#FFF9F3",
    borderWidth: 1,
    borderColor: "#A65C4B",
  },

  roleIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  landlordIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#F2E5D8",
    alignItems: "center",
    justifyContent: "center",
  },

  roleTextContainer: {
    flex: 1,
    marginLeft: 13,
  },

  tenantTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  tenantSubtitle: {
    fontSize: 12,
    color: "#F0DCD4",
    marginTop: 3,
  },

  landlordTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#501820",
  },

  landlordSubtitle: {
    fontSize: 12,
    color: "#88746B",
    marginTop: 3,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.985 }],
  },

  signinContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 18,
  },

  signinText: {
    color: "#81736B",
    fontSize: 13,
  },

  signinLink: {
    color: "#76212B",
    fontSize: 13,
    fontWeight: "800",
    marginLeft: 6,
  },

  footer: {
    textAlign: "center",
    color: "#A18F81",
    fontSize: 11,
    marginTop: 23,
  },
});
