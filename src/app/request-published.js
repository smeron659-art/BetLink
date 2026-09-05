import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
export default function RequestPublished() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Success Section */}
        <View style={styles.successSection}>
          <View style={styles.checkCircle}>
            <Ionicons
              name="checkmark"
              size={42}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.title}>
            Your request is live!
          </Text>

          <Text style={styles.subtitle}>
            Landlords will see your request{"\n"}
            and contact you.
          </Text>
        </View>

        {/* Request Card */}
        <View style={styles.requestCard}>
          {/* Priority Badge */}
          <View style={styles.priorityBadge}>
            <Ionicons
              name="star"
              size={11}
              color="#C98A00"
            />

            <Text style={styles.priorityText}>
              PRIORITY
            </Text>
          </View>

          {/* Request Information */}
          <Text style={styles.requestTitle}>
            2 Bedroom Apartment
          </Text>

          <Text style={styles.location}>
            Bole, Addis Ababa
          </Text>

          <Text style={styles.price}>
            12,000 - 15,000 ETB
          </Text>

          <Text style={styles.moveIn}>
            Move-in: Sep 1, 2024
          </Text>

          {/* Request ID */}
          <View style={styles.idLine}>
            <Text style={styles.idLabel}>
              ID: #REQ-78291
            </Text>
          </View>

          {/* View Request */}
          <TouchableOpacity
            style={styles.viewButton}
            onPress={() =>
              router.push("/request-details")
            }
          >
            <Text style={styles.viewText}>
              View My Request
            </Text>
          </TouchableOpacity>
        </View>

        {/* Go Home */}
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() =>
            router.replace("/(tabs)")
          }
        >
          <Text style={styles.homeText}>
            Go to Home
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    paddingBottom: 40,
  },

  /* Success */

  successSection: {
    backgroundColor: "#006B58",
    minHeight: 310,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 21,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  subtitle: {
    textAlign: "center",
    fontSize: 12,
    lineHeight: 19,
    color: "#E6F4F0",
    marginTop: 8,
  },

  /* Request Card */

  requestCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 18,
    marginTop: -30,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E0E5E2",

    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 3,
  },

  /* Priority */

  priorityBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#FFF5D9",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13,
  },

  priorityText: {
    fontSize: 9,
    fontWeight: "800",
    color: "#B57900",
    marginLeft: 4,
  },

  /* Request */

  requestTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#26312B",
  },

  location: {
    fontSize: 11,
    color: "#737B76",
    marginTop: 5,
  },

  price: {
    fontSize: 11,
    color: "#315C4C",
    marginTop: 5,
  },

  moveIn: {
    fontSize: 11,
    color: "#737B76",
    marginTop: 4,
  },

  /* ID */

  idLine: {
    borderTopWidth: 1,
    borderTopColor: "#ECEFEC",
    marginTop: 15,
    paddingTop: 12,
  },

  idLabel: {
    fontSize: 10,
    color: "#858D88",
  },

  /* View Button */

  viewButton: {
    height: 47,
    borderRadius: 10,
    backgroundColor: "#087A5B",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
  },

  viewText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  /* Home */

  homeButton: {
    alignItems: "center",
    marginTop: 17,
  },

  homeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#087A5B",
  },
});