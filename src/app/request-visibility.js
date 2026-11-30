
import React from "react";
import { router } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import RequestStep, { OptionCard, C } from "../components/RequestStep";
import useRequestDraft from "../hooks/useRequestDraft";

export default function RequestVisibilityScreen() {
  const { data, update, ready } = useRequestDraft();

  if (!ready) return null;

  const selectedOption = data.priority || "free";

  return (
    <RequestStep
      step={4}
      title={"Choose your\nrequest visibility."}
      subtitle="Decide how you want landlords to see your housing request."
      onBack={() => router.back()}
      onContinue={() => router.push("/request-review")}
    >
      <View style={styles.intro}>
        <Text style={styles.label}>PUBLISHING OPTIONS</Text>
        <Text style={styles.description}>
          Choose one option. You can review your selection before publishing.
        </Text>
      </View>

      <OptionCard
        title="Standard request"
        description="Publish your housing request in the regular landlord request feed. No payment required."
        price="FREE"
        selected={selectedOption === "free"}
        onPress={() => update("priority", "free")}
      />

      <View style={styles.gap} />

      <OptionCard
        title="Priority request"
        description="Choose the paid priority option for priority placement in the landlord request feed."
        price="100 ETB"
        selected={selectedOption === "priority"}
        onPress={() => update("priority", "priority")}
        recommended
      />

      {selectedOption === "priority" && (
        <View style={styles.paymentNotice}>
          <Text style={styles.noticeTitle}>
            Payment information
          </Text>

          <Text style={styles.noticeText}>
            A one-time payment of 100 ETB is required. You will see the
            payment page after reviewing your request.
          </Text>

          <Text style={styles.noticeFoot}>
            Your request will only become a priority request after payment
            is successfully verified.
          </Text>
        </View>
      )}

      {selectedOption === "free" && (
        <View style={styles.freeNotice}>
          <Text style={styles.freeNoticeText}>
            No payment is required for the standard option.
          </Text>
        </View>
      )}
    </RequestStep>
  );
}

const styles = StyleSheet.create({
  intro: {
    marginBottom: 16,
  },
  label: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: C.muted,
    marginBottom: 7,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    color: C.muted,
  },
  gap: {
    height: 14,
  },
  paymentNotice: {
    marginTop: 20,
    padding: 17,
    borderRadius: 16,
    backgroundColor: "#F7F0E5",
    borderWidth: 1,
    borderColor: "#E7D7BA",
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#754B25",
    marginBottom: 7,
  },
  noticeText: {
    fontSize: 13,
    lineHeight: 20,
    color: "#66523C",
  },
  noticeFoot: {
    fontSize: 11,
    lineHeight: 17,
    color: "#8B765D",
    marginTop: 9,
  },
  freeNotice: {
    marginTop: 20,
    padding: 15,
    borderRadius: 14,
    backgroundColor: "#F1F3EF",
  },
  freeNoticeText: {
    fontSize: 12,
    color: "#596653",
    lineHeight: 19,
  },
});
