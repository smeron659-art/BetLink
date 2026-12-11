
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  
  Pressable,
  ScrollView,
  Animated,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {  ActivityIndicator } from "react-native";
import
  { ImageBackground } from "react-native";
const COLORS = {
  background: "#F8F3ED",
  burgundy: "#64283B",
  dark: "#302421",
  muted: "#897B72",
  gold: "#B58A5A",
  white: "#FFFFFF",
  border: "#E9DED3",
};

export default function WelcomeScreen() {
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(35)).current;
  const imageAnim = useRef(new Animated.Value(0.94)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 850,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        speed: 12,
        bounciness: 5,
        useNativeDriver: true,
      }),
      Animated.spring(imageAnim, {
        toValue: 1,
        speed: 10,
        bounciness: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const goToSignup = async (role) => {
    try {
      await AsyncStorage.setItem("betlink_intro_seen", "true");

      router.push({
        pathname: "/sigup",
        params: { role },
      });
    } catch (error) {
      console.error("Unable to save welcome status:", error);
      router.push({
        pathname: "/sigup",
        params: { role },
      });
    }
  };

  const goToSignIn = async () => {
    try {
      await AsyncStorage.setItem("betlink_intro_seen", "true");
    } catch (error) {
      console.error("Unable to save welcome status:", error);
    }

    router.push("/signIn");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Animated.View
          style={[
            styles.main,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Brand */}
          <View style={styles.header}>
            <View style={styles.brand}>
              <View style={styles.logo}>
                <Ionicons
                  name="home"
                  size={24}
                  color={COLORS.white}
                />
              </View>

              <Text style={styles.logoText}>BetLink</Text>
            </View>

            <View style={styles.headerLabel}>
              <View style={styles.onlineDot} />
              <Text style={styles.headerLabelText}>
                YOUR HOUSING CONNECTION
              </Text>
            </View>
          </View>

          {/* Introduction */}
          <View style={styles.intro}>
            <Text style={styles.eyebrow}>
              A BETTER WAY TO CONNECT
            </Text>

            <Text style={styles.heading}>
              Find the right{"\n"}
              <Text style={styles.headingAccent}>
                place to call home.
              </Text>
            </Text>

            <Text style={styles.description}>
              Whether you're searching for a home or looking
              for tenants, BetLink brings the right people together.
            </Text>
          </View>

          {/* Hero image */}
          <Animated.View
            style={[
              styles.heroContainer,
              { transform: [{ scale: imageAnim }] },
            ]}
          >
            <ImageBackground
              source={require("../../assets/background.png")}
              style={styles.heroImage}
              imageStyle={styles.heroImageRadius}
            >
              <View style={styles.heroShade} />

              <View style={styles.heroContent}>
                <View style={styles.heroTag}>
                  <Ionicons
                    name="location"
                    size={13}
                    color={COLORS.white}
                  />

                  <Text style={styles.heroTagText}>
                    YOUR NEXT CHAPTER
                  </Text>
                </View>

                <Text style={styles.heroTitle}>
                  Every home begins{"\n"}
                  with a connection.
                </Text>
              </View>
            </ImageBackground>
          </Animated.View>

          {/* Role selection */}
          <View style={styles.roleSection}>
            <Text style={styles.sectionTitle}>
              How will you use BetLink?
            </Text>

            <Text style={styles.sectionDescription}>
              Choose your role to get started.
            </Text>

            {/* Tenant */}
            <Pressable
              onPress={() => goToSignup("tenant")}
              style={({ pressed }) => [
                styles.roleCard,
                styles.tenantCard,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.tenantIcon}>
                <Ionicons
                  name="key-outline"
                  size={25}
                  color={COLORS.white}
                />
              </View>

              <View style={styles.roleText}>
                <Text style={styles.tenantTitle}>
                  I'm looking for a home
                </Text>

                <Text style={styles.tenantSubtitle}>
                  Create a request and find your place.
                </Text>
              </View>

              <View style={styles.arrowLight}>
                <Ionicons
                  name="arrow-forward"
                  size={19}
                  color={COLORS.burgundy}
                />
              </View>
            </Pressable>

            {/* Landlord */}
            <Pressable
              onPress={() => goToSignup("landlord")}
              style={({ pressed }) => [
                styles.roleCard,
                styles.landlordCard,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.landlordIcon}>
                <Ionicons
                  name="business-outline"
                  size={25}
                  color={COLORS.burgundy}
                />
              </View>

              <View style={styles.roleText}>
                <Text style={styles.landlordTitle}>
                  I'm looking for tenants
                </Text>

                <Text style={styles.landlordSubtitle}>
                  Discover people searching for homes.
                </Text>
              </View>

              <Ionicons
                name="arrow-forward"
                size={20}
                color={COLORS.burgundy}
              />
            </Pressable>
          </View>

          {/* Sign in */}
          <View style={styles.signin}>
            <Text style={styles.signinText}>
              Already have an account?
            </Text>

            <Pressable onPress={goToSignIn}>
              <Text style={styles.signinLink}>Sign in</Text>
            </Pressable>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.footerLine} />

            <Text style={styles.footerText}>
              BETLINK · FIND · REQUEST · CONNECT
            </Text>

            <View style={styles.footerLine} />
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 23,
    paddingTop: 15,
    paddingBottom: 28,
  },

  main: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 34,
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  logo: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: COLORS.burgundy,
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.burgundy,
    letterSpacing: -0.8,
  },

  headerLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#77936C",
  },

  headerLabelText: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    color: COLORS.muted,
  },

  intro: {
    marginBottom: 22,
  },

  eyebrow: {
    color: COLORS.gold,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 12,
  },

  heading: {
    fontSize: 34,
    lineHeight: 41,
    fontWeight: "500",
    color: COLORS.dark,
    letterSpacing: -1.2,
  },

  headingAccent: {
    color: COLORS.burgundy,
  },

  description: {
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.muted,
    marginTop: 12,
    maxWidth: 320,
  },

  heroContainer: {
    marginBottom: 27,
  },

  heroImage: {
    height: 205,
    width: "100%",
    justifyContent: "flex-end",
    overflow: "hidden",
    backgroundColor: "#b39e8b",
  },

  heroImageRadius: {
    borderRadius: 20,
  },

  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(48, 24, 26, 0.36)",
  },

  heroContent: {
    padding: 19,
  },

  heroTag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.19)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },

  heroTagText: {
    color: COLORS.white,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: "800",
    letterSpacing: -0.4,
  },

  roleSection: {
    marginBottom: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.dark,
  },

  sectionDescription: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
    marginBottom: 15,
  },

  roleCard: {
    minHeight: 77,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    paddingVertical: 12,
    marginBottom: 11,
  },

  tenantCard: {
    backgroundColor: COLORS.burgundy,
  },

  landlordCard: {
    backgroundColor: "#FFFDFC",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  tenantIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  landlordIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: "#F3E8DF",
    alignItems: "center",
    justifyContent: "center",
  },

  roleText: {
    flex: 1,
    marginLeft: 12,
  },

  tenantTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.white,
  },

  tenantSubtitle: {
    fontSize: 10,
    color: "#EAD9D8",
    marginTop: 5,
  },

  landlordTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.dark,
  },

  landlordSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 5,
  },

  arrowLight: {
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: "#F8EEE7",
    alignItems: "center",
    justifyContent: "center",
  },

  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  signin: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 17,
    gap: 5,
  },

  signinText: {
    color: COLORS.muted,
    fontSize: 12,
  },

  signinLink: {
    color: COLORS.burgundy,
    fontSize: 13,
    fontWeight: "800",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 25,
  },

  footerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },

  footerText: {
    color: "#A18F81",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
