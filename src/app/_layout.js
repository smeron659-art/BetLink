
import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ConvexReactClient } from "convex/react";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { api } from "../../convex/_generated/api";

const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL;

if (!convexUrl) {
  throw new Error("EXPO_PUBLIC_CONVEX_URL is missing");
}

const convex = new ConvexReactClient(convexUrl);

const webMemoryStorage = new Map();

const authTokenStorage =
  Platform.OS === "web"
    ? {
        getItem: (key) => {
          try {
            return typeof localStorage === "undefined"
              ? webMemoryStorage.get(key) ?? null
              : localStorage.getItem(key);
          } catch {
            return webMemoryStorage.get(key) ?? null;
          }
        },
        setItem: (key, value) => {
          try {
            if (typeof localStorage === "undefined") {
              webMemoryStorage.set(key, value);
              return;
            }
            localStorage.setItem(key, value);
          } catch {
            webMemoryStorage.set(key, value);
          }
        },
        removeItem: (key) => {
          webMemoryStorage.delete(key);
          try {
            if (typeof localStorage !== "undefined") {
              localStorage.removeItem(key);
            }
          } catch {
            // The in-memory entry is already cleared.
          }
        },
      }
    : {
        getItem: SecureStore.getItemAsync,
        setItem: SecureStore.setItemAsync,
        removeItem: SecureStore.deleteItemAsync,
      };

export default function RootLayout() {
  return (
    <ConvexAuthProvider
      client={convex}
      api={{
        refreshSession: api.auth.refreshSession,
        signOut: api.auth.signOut,
        isAuthenticated: api.auth.isAuthenticated,
      }}
      storage={authTokenStorage}
    >
      <StatusBar style="dark" translucent={false} />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
          contentStyle: {
            backgroundColor: "#F8F1E9",
          },
        }}
      />
    </ConvexAuthProvider>
  );
}
