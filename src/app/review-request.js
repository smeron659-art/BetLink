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
export default function ReviewRequest() {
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
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={20}
              color="#26312B"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Review Request
          </Text>

          <View style={styles.headerSpace} />
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <Progress number="1" done={true} />

          <ProgressLine done={true} />

          <Progress number="2" done={true} />

          <ProgressLine done={true} />

          <Progress number="3" active={true} />

          <ProgressLine done={false} />

          <Progress number="4" />
        </View>

        {/* Summary Title */}
        <Text style={styles.summaryTitle}>
          Your Request Summary
        </Text>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <SummaryRow
            icon="location-outline"
            title="Location"
            value="Bole, Addis Ababa"
          />

          <SummaryRow
            icon="business-outline"
            title="Type"
            value="Apartment"
          />

          <SummaryRow
            icon="bed-outline"
            title="Bedrooms / Bathrooms"
            value="2 Bedroom, 2 Bathroom"
          />

          <SummaryRow
            icon="cash-outline"
            title="Budget"
            value="12,000 - 15,000 ETB"
          />

          <SummaryRow
            icon="calendar-outline"
            title="Move-in Date"
            value="Sep 1, 2024"
          />

          <SummaryRow
            icon="options-outline"
            title="Preferences"
            value="Parking, Elevator, Quiet Area, Security, Pet Friendly"
          />
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>
          Description
        </Text>

        <View style={styles.descriptionCard}>
          <Text style={styles.description}>
            I need a clean 2-bedroom apartment in Bole. I
            prefer a quiet area with parking and good
            security.
          </Text>
        </View>

        {/* Edit Request */}
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => router.push("/create-request")}
        >
          <Ionicons
            name="create-outline"
            size={18}
            color="#087A5B"
          />

          <Text style={styles.editText}>
            Edit Request
          </Text>
        </TouchableOpacity>

        {/* Next */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => router.push("/priority-option")}
        >
          <Text style={styles.nextText}>
            Next
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}


/* Progress Circle */

function Progress({ number, active, done }) {
  return (
    <View
      style={[
        styles.progressCircle,
        (active || done) && styles.greenCircle,
      ]}
    >
      <Text
        style={[
          styles.progressNumber,
          (active || done) && styles.whiteNumber,
        ]}
      >
        {number}
      </Text>
    </View>
  );
}


/* Progress Line */

function ProgressLine({ done }) {
  return (
    <View
      style={[
        styles.progressLine,
        done && styles.greenLine,
      ]}
    />
  );
}


/* Summary Row */

function SummaryRow({ icon, title, value }) {
  return (
    <View style={styles.summaryRow}>
      <Ionicons
        name={icon}
        size={17}
        color="#68716C"
      />

      <View style={styles.summaryContent}>
        <Text style={styles.summaryLabel}>
          {title}
        </Text>

        <Text style={styles.summaryValue}>
          {value}
        </Text>
      </View>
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
    paddingBottom: 35,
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

  /* Progress */

  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 28,
  },

  progressCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#E8ECEA",
    alignItems: "center",
    justifyContent: "center",
  },

  greenCircle: {
    backgroundColor: "#087A5B",
  },

  progressNumber: {
    fontSize: 10,
    color: "#68716C",
  },

  whiteNumber: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  progressLine: {
    width: 42,
    height: 1,
    backgroundColor: "#DCE2DE",
  },

  greenLine: {
    backgroundColor: "#087A5B",
  },

  /* Summary */

  summaryTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#26312B",
    marginBottom: 12,
  },

  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E5E2",
    padding: 14,
  },

  summaryRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 15,
  },

  summaryContent: {
    flex: 1,
    marginLeft: 10,
  },

  summaryLabel: {
    fontSize: 10,
    color: "#7C847F",
    marginBottom: 3,
  },

  summaryValue: {
    fontSize: 12,
    color: "#303A34",
    lineHeight: 17,
  },

  /* Description */

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#26312B",
    marginTop: 24,
    marginBottom: 10,
  },

  descriptionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E5E2",
    borderRadius: 12,
    padding: 14,
  },

  description: {
    fontSize: 12,
    lineHeight: 19,
    color: "#59625D",
  },

  /* Edit Button */

  editButton: {
    height: 45,
    borderWidth: 1,
    borderColor: "#087A5B",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 20,
  },

  editText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#087A5B",
  },

  /* Next Button */

  nextButton: {
    height: 48,
    backgroundColor: "#087A5B",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },

  nextText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});