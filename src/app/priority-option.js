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
export default function PriorityOption() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={20}
              color="#26312B"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Make it Priority
          </Text>

          <View style={styles.headerSpace} />
        </View>

        {/* Rocket */}
        <View style={styles.rocketContainer}>
          <View style={styles.rocketCircle}>
            <Text style={styles.rocket}>
              🚀
            </Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>
          Get more visibility
        </Text>

        <Text style={styles.subtitle}>
          Get contacted faster by{"\n"}
          relevant landlords.
        </Text>

        {/* Priority Card */}
        <View style={styles.priorityCard}>
          <View style={styles.priorityHeader}>
            <Text style={styles.crown}>
              ♛
            </Text>

            <View>
              <Text style={styles.priorityTitle}>
                Priority Request 🚀
              </Text>

              <Text style={styles.price}>
                100 ETB
              </Text>
            </View>
          </View>
          <Benefit text="Higher position in search" />

          <Benefit text="Show to more landlords" />

          <Benefit text="Priority badge" />

          <Benefit text="More contact chances" />
        </View>

        {/* Priority Button */}
        <TouchableOpacity
          style={styles.priorityButton}
          onPress={() =>
            router.push("/request-published")
          }
        >
          <Text style={styles.priorityButtonText}>
            Make Priority (100 ETB)
          </Text>
        </TouchableOpacity>

        {/* Normal Button */}
        <TouchableOpacity
          style={styles.normalButton}
          onPress={() =>
            router.push("/request-published")
          }
        >
          <Text style={styles.normalText}>
            Post as Normal (Free)
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}


/* Benefit */

function Benefit({ text }) {
  return (
    <View style={styles.benefit}>
      <Ionicons
        name="checkmark"
        size={15}
        color="#087A5B"
      />

      <Text style={styles.benefitText}>
        {text}
      </Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFBF9",
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  /* Header */

  header: {
    height: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 38,
    height: 38,
    justifyContent: "center",
  },

  headerTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#26312B",
  },

  headerSpace: {
    width: 38,
  },

  /* Rocket */

  rocketContainer: {
    alignItems: "center",
    marginTop: 20,
  },

  rocketCircle: {
    width: 145,
    height: 145,
    borderRadius: 73,
    backgroundColor: "#EEF3F0",
    alignItems: "center",
    justifyContent: "center",
  },

  rocket: {
    fontSize: 60,
  },

  /* Title */

  title: {
    textAlign: "center",
    fontSize: 19,
    fontWeight: "700",
    color: "#26312B",
    marginTop: 20,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 12,
    lineHeight: 19,
    color: "#727A75",
    marginTop: 8,
  },

  /* Priority Card */

  priorityCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0C96A",
    borderRadius: 12,
    padding: 14,
    marginTop: 25,
  },

  priorityHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  crown: {
    fontSize: 29,
    color: "#E3A600",
    marginRight: 10,
  },

  priorityTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#26312B",
  },

  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#26312B",
    marginTop: 3,
  },

  /* Benefits */

  benefit: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  benefitText: {
    marginLeft: 8,
    fontSize: 12,
    color: "#59625D",
  },

  /* Priority Button */

  priorityButton: {
    height: 49,
    backgroundColor: "#087A5B",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
  },

  priorityButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  /* Normal Button */

  normalButton: {
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  normalText: {
    color: "#087A5B",
    fontSize: 12,
    fontWeight: "600",
  },
});