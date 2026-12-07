
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const C = {
  burgundy: "#76212B",
  background: "#F8F1E9",
  dark: "#302421",
  muted: "#897B72",
  gold: "#B58A5A",
  white: "#FFFFFF",
};

const slides = [
  {
    icon: "home-outline",
    title: "Welcome to BetLink",
    description:
      "A simpler way to connect people looking for a home with people who can help them find one.",
  },
  {
    icon: "search-outline",
    title: "Find Your Next Home",
    description:
      "Tell us what kind of home you need, your preferred location, and your budget.",
  },
  {
    icon: "people-outline",
    title: "Connect with People",
    description:
      "Landlords can discover housing requests and contact tenants directly.",
  },
];

export default function Onboarding() {
  const [current, setCurrent] = useState(0);
  const fade = useRef(new Animated.Value(1)).current;
  const move = useRef(new Animated.Value(0)).current;
  const busy = useRef(false);

  const finishOnboarding = async () => {
    await AsyncStorage.setItem("betlink_intro_seen", "true");
    router.replace("/");
  };

  const changeSlide = (nextIndex) => {
    if (busy.current) return;

    busy.current = true;

    Animated.parallel([
      Animated.timing(fade, {
        toValue: 0,
        duration: 160,
        useNativeDriver: true,
      }),
      Animated.timing(move, {
        toValue: -20,
        duration: 160,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrent(nextIndex);
      move.setValue(20);

      Animated.parallel([
        Animated.timing(fade, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.spring(move, {
          toValue: 0,
          useNativeDriver: true,
          tension: 55,
          friction: 8,
        }),
      ]).start(() => {
        busy.current = false;
      });
    });
  };

  const handleNext = () => {
    if (current < slides.length - 1) {
      changeSlide(current + 1);
    } else {
      finishOnboarding();
    }
  };

  const slide = slides[current];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.background} />

      <View style={styles.container}>
        <View style={styles.top}>
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Ionicons name="home" size={21} color={C.white} />
            </View>
            <Text style={styles.brandText}>BetLink</Text>
          </View>

          <Pressable onPress={finishOnboarding} hitSlop={12}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        </View>

        <View style={styles.content}>
          <Animated.View
            style={[
              styles.illustration,
              {
                opacity: fade,
                transform: [{ translateY: move }],
              },
            ]}
          >
            <View style={styles.circle}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name={slide.icon}
                  size={86}
                  color={C.burgundy}
                />
              </View>

              <View style={styles.smallCircle}>
                <Ionicons name="heart" size={22} color={C.gold} />
              </View>
              <View style={styles.smallHouse}>
                <Ionicons name="home" size={24} color={C.gold} />
              </View>
            </View>
          </Animated.View>

          <Animated.View
            style={[
              styles.textArea,
              {
                opacity: fade,
                transform: [{ translateY: move }],
              },
            ]}
          >
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.description}>
              {slide.description}
            </Text>
          </Animated.View>
        </View>

        <View style={styles.bottom}>
          <View style={styles.dots}>
            {slides.map((item, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  current === index && styles.activeDot,
                ]}
              />
            ))}
          </View>

          <Pressable style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextText}>
              {current === slides.length - 1 ? "Get Started" : "Next"}
            </Text>
            <Ionicons
              name={
                current === slides.length - 1
                  ? "checkmark"
                  : "arrow-forward"
              }
              size={20}
              color={C.white}
            />
          </Pressable>

          <Text style={styles.footer}>Your next home starts here.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 12,
    paddingBottom: 15,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: C.burgundy,
    alignItems: "center",
    justifyContent: "center",
  },
  brandText: {
    fontSize: 21,
    fontWeight: "800",
    color: C.dark,
  },
  skip: {
    color: C.muted,
    fontSize: 15,
    fontWeight: "600",
    padding: 8,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  illustration: {
    marginBottom: 45,
  },
  circle: {
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#EFE2D6",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  iconCircle: {
    width: 175,
    height: 175,
    borderRadius: 90,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "center",
  },
  smallCircle: {
    position: "absolute",
    top: 35,
    right: 22,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "center",
  },
  smallHouse: {
    position: "absolute",
    bottom: 35,
    left: 22,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "center",
  },
  textArea: {
    alignItems: "center",
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    color: C.dark,
    textAlign: "center",
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    lineHeight: 25,
    color: C.muted,
    textAlign: "center",
    maxWidth: 310,
  },
  bottom: {
    gap: 23,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#D8C9BD",
  },
  activeDot: {
    width: 25,
    backgroundColor: C.burgundy,
  },
  nextButton: {
    height: 56,
    borderRadius: 15,
    backgroundColor: C.burgundy,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  nextText: {
    color: C.white,
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    color: C.muted,
  },
});
