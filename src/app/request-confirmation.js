
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import useRequestDraft from "../hooks/useRequestDraft";

const C = {
  background: "#F8F1E9",
  white: "#FFFFFF",
  wine: "#702D3D",
  dark: "#292323",
  muted: "#827875",
  gold: "#B58A55",
  border: "#E9DED4",
  soft: "#F3E9E0",
};    

export default function RequestConfirmationScreen() {
  const { data, ready } = useRequestDraft();

  if (!ready) return null;

  const isPriority = data.priority === "priority";

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.top}>
          <Text style={styles.brand}>BETLINK</Text>
          <Text style={styles.step}>REQUEST STATUS</Text>
        </View>

        <View style={styles.iconCircle}>
          <Text style={styles.icon}>✓</Text>
        </View>

        <Text style={styles.title}>Your request is prepared.</Text>

        <Text style={styles.subtitle}>
          Your housing details are saved on this device.
          The next step is to connect your request to BetLink.
        </Text>

        <View style={styles.statusCard}>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>REQUEST STATUS</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>NOT SUBMITTED</Text>
            </View>
          </View>

          <Text style={styles.statusTitle}>
            Waiting for submission
          </Text>

          <Text style={styles.statusDescription}>
            Your request is not visible to landlords yet.
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Your request summary</Text>

          <View style={styles.divider} />

          <SummaryRow
            label="Location"
            value={data.location || "Not provided"}
          />

          <SummaryRow
            label="Property type"
            value={data.propertyType || "Not provided"}
          />

          <SummaryRow
            label="Bedrooms"
            value={data.bedrooms || "Not provided"}
          />

          <SummaryRow
            label="Bathrooms"
            value={data.bathrooms || "Not provided"}
          />

          <SummaryRow
            label="Monthly budget"
            value={
              data.minBudget || data.maxBudget
                ? `${data.minBudget || "—"} - ${data.maxBudget || "—"} ETB`
                : "Not provided"
            }
          />

          <View style={styles.divider} />

          <View style={styles.paymentRow}>
            <View>
              <Text style={styles.paymentTitle}>
                Publishing option
              </Text>
              <Text style={styles.paymentDescription}>
                {isPriority ? "Priority request" : "Standard request"}
              </Text>
            </View>

            <Text style={styles.price}>
              {isPriority ? "100 ETB" : "FREE"}
            </Text>
          </View>

          {isPriority && (
            <Text style={styles.pendingNote}>
              Payment has not been completed or verified.
            </Text>
          )}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>What happens next?</Text>
          <Text style={styles.infoText}>
            Once submission and payment verification are connected,
            your request can be saved to the database and made
            available to landlords.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.primaryButtonText}>Back to home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.8}
          onPress={() => router.replace("/request-review")}
        >
          <Text style={styles.secondaryButtonText}>
            Review my request
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function SummaryRow({ label, value }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{String(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 58,
    paddingBottom: 35,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 38,
  },
  brand: {
    color: C.wine,
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 3,
  },
  step: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  iconCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: C.wine,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 22,
  },
  icon: {
    color: C.white,
    fontSize: 32,
    fontWeight: "700",
  },
  title: {
    color: C.dark,
    fontSize: 29,
    lineHeight: 36,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 28,
    paddingHorizontal: 8,
  },
  statusCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 19,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 17,
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusLabel: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  statusBadge: {
    backgroundColor: C.soft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusBadgeText: {
    color: C.wine,
    fontSize: 9,
    fontWeight: "800",
  },
  statusTitle: {
    color: C.dark,
    fontSize: 18,
    fontWeight: "800",
    marginTop: 17,
  },
  statusDescription: {
    color: C.muted,
    fontSize: 12,
    marginTop: 6,
  },
  summaryCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 19,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 17,
  },
  sectionTitle: {
    color: C.dark,
    fontSize: 17,
    fontWeight: "800",
  },
  divider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 15,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    gap: 12,
  },
  rowLabel: {
    color: C.muted,
    fontSize: 13,
  },
  rowValue: {
    color: C.dark,
    fontSize: 13,
    fontWeight: "700",
    flexShrink: 1,
    textAlign: "right",
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  paymentTitle: {
    color: C.dark,
    fontSize: 14,
    fontWeight: "800",
  },
  paymentDescription: {
    color: C.muted,
    fontSize: 12,
    marginTop: 5,
  },
  price: {
    color: C.wine,
    fontSize: 16,
    fontWeight: "900",
  },
  pendingNote: {
    color: C.muted,
    fontSize: 11,
    marginTop: 13,
    lineHeight: 17,
  },
  infoBox: {
    backgroundColor: C.soft,
    borderRadius: 15,
    padding: 17,
    marginBottom: 24,
  },
  infoTitle: {
    color: C.wine,
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 7,
  },
  infoText: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 19,
  },
  primaryButton: {
    height: 55,
    borderRadius: 14,
    backgroundColor: C.wine,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: C.white,
    fontSize: 14,
    fontWeight: "800",
  },
  secondaryButton: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  secondaryButtonText: {
    color: C.wine,
    fontSize: 13,
    fontWeight: "800",
  },
});
