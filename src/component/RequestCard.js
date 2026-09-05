import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function RequestCard() {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.iconBox}>
          <Ionicons name="home-outline" size={24} color="#315C4C" />
        </View>

        <View style={styles.status}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Active</Text>
        </View>
      </View>

      <Text style={styles.title}>Looking for a home</Text>

      <Text style={styles.description}>
        2 bedroom apartment in a convenient and quiet area.
      </Text>

      <View style={styles.line} />

      <View style={styles.details}>
        <View style={styles.detail}>
          <Ionicons
            name="location-outline"
            size={18}
            color="#6B7280"
          />
          <Text style={styles.detailText}>Bole</Text>
        </View>

        <View style={styles.detail}>
          <Ionicons
            name="bed-outline"
            size={18}
            color="#6B7280"
          />
          <Text style={styles.detailText}>2 Bedrooms</Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detail}>
          <Ionicons
            name="cash-outline"
            size={18}
            color="#6B7280"
          />
          <Text style={styles.detailText}>15,000 ETB</Text>
        </View>

        <View style={styles.detail}>
          <Ionicons
            name="calendar-outline"
            size={18}
            color="#6B7280"
          />
          <Text style={styles.detailText}>Recently posted</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/request")}
      >
        <Text style={styles.buttonText}>View my request</Text>

        <Ionicons
          name="arrow-forward"
          size={18}
          color="#FFFFFF"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E8E5",
  },

  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EEF3F0",
    alignItems: "center",
    justifyContent: "center",
  },

  status: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF6F1",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#315C4C",
    marginRight: 6,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#315C4C",
  },

  title: {
    marginTop: 17,
    fontSize: 19,
    fontWeight: "700",
    color: "#26312B",
  },

  description: {
    marginTop: 7,
    fontSize: 14,
    lineHeight: 20,
    color: "#747B77",
  },

  line: {
    height: 1,
    backgroundColor: "#ECEEEC",
    marginVertical: 17,
  },

  details: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  detail: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
  },

  detailText: {
    marginLeft: 7,
    fontSize: 13,
    color: "#626A65",
  },

  button: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#315C4C",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginRight: 8,
  },
});