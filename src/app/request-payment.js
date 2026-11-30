
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";
import RequestStep from "../components/RequestStep";
import useRequestDraft from "../hooks/useRequestDraft";

const COLORS = {
  wine: "#64283B",
  dark: "#321923",
  gold: "#C19A6B",
  cream: "#F7F4F0",
  white: "#FFFFFF",
  text: "#30272A",
  muted: "#948A85",
  border: "#EBE4DE",
  soft: "#F5EEE9",
};

const PAYMENT_METHODS = [
  {
    id: "telebirr",
    name: "Telebirr",
    description: "Pay using your Telebirr account",
    symbol: "T",
  },
  {
    id: "cbe",
    name: "CBE Birr",
    description: "Pay using CBE Birr",
    symbol: "C",
  },
  {
    id: "chapa",
    name: "Chapa",
    description: "Continue through Chapa payment gateway",
    symbol: "CH",
  },
];

function PaymentMethod({ item, selected, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.methodCard,
        selected && styles.methodSelected,
      ]}
    >
      <View
        style={[
          styles.methodIcon,
          selected && styles.methodIconSelected,
        ]}
      >
        <Text
          style={[
            styles.methodSymbol,
            selected && styles.methodSymbolSelected,
          ]}
        >
          {item.symbol}
        </Text>
      </View>

      <View style={styles.methodInfo}>
        <Text style={styles.methodName}>{item.name}</Text>
        <Text style={styles.methodDescription}>
          {item.description}
        </Text>
      </View>

      <View
        style={[
          styles.radio,
          selected && styles.radioSelected,
        ]}
      >
        {selected && <View style={styles.radioInner} />}
      </View>
    </TouchableOpacity>
  );
}

export default function RequestPaymentScreen() {
  const { data, update, ready } = useRequestDraft();

  if (!ready) return null;

  const selectedMethod = data.paymentProvider || "";

  const handlePayment = () => {
    if (!selectedMethod) {
      Alert.alert(
        "Select a payment method",
        "Please choose how you want to pay the 100 ETB priority fee."
      );
      return;
    }

    Alert.alert(
      "Payment gateway not connected",
      "Your payment method has been saved. We still need to connect the payment provider before you can make a real payment.",
      [{ text: "OK" }]
    );
  };

  return (
    <RequestStep
      step={6}
      title={"Complete your\npriority payment."}
      subtitle="Choose your preferred payment method to continue."
      onBack={() => router.back()}
      onContinue={handlePayment}
      buttonLabel="Continue to secure payment"
    >
      {/* PAYMENT AMOUNT */}
      <View style={styles.amountCard}>
        <View style={styles.amountTop}>
          <View>
            <Text style={styles.amountEyebrow}>
              BETLINK PRIORITY
            </Text>
            <Text style={styles.amountTitle}>
              Priority request fee
            </Text>
          </View>

          <View style={styles.priorityBadge}>
            <Text style={styles.priorityBadgeText}>✦ PRIORITY</Text>
          </View>
        </View>

        <View style={styles.amountDivider} />

        <Text style={styles.amountLabel}>TOTAL TO PAY</Text>

        <View style={styles.priceRow}>
          <Text style={styles.amount}>100</Text>
          <Text style={styles.currency}>ETB</Text>
        </View>

        <Text style={styles.amountFooter}>
          One-time payment • No monthly subscription
        </Text>
      </View>

      {/* PAYMENT METHODS */}
      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>
          Choose payment method
        </Text>

        <Text style={styles.sectionSubtitle}>
          Select one available payment option.
        </Text>
      </View>

      {PAYMENT_METHODS.map((item) => (
        <PaymentMethod
          key={item.id}
          item={item}
          selected={selectedMethod === item.id}
          onPress={() => update("paymentProvider", item.id)}
        />
      ))}

      {/* PAYMENT SUMMARY */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>
          PAYMENT SUMMARY
        </Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>
            Priority request
          </Text>
          <Text style={styles.summaryValue}>
            100 ETB
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>
            Payment frequency
          </Text>
          <Text style={styles.summaryValue}>
            One time
          </Text>
        </View>

        <View style={styles.summaryDivider} />

        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>100 ETB</Text>
        </View>
      </View>

      {/* SECURITY INFORMATION */}
      <View style={styles.securityCard}>
        <View style={styles.securityIcon}>
          <Text style={styles.securityIconText}>✓</Text>
        </View>

        <View style={styles.securityContent}>
          <Text style={styles.securityTitle}>
            Your payment matters
          </Text>

          <Text style={styles.securityDescription}>
            BetLink will activate your priority request only
            after the payment provider confirms the transaction.
          </Text>
        </View>
      </View>

      <Text style={styles.bottomNote}>
        Never share your payment PIN or password with anyone.
      </Text>
    </RequestStep>
  );
}

const styles = StyleSheet.create({
  amountCard: {
    backgroundColor: COLORS.dark,
    borderRadius: 23,
    padding: 22,
    marginTop: 8,
    marginBottom: 27,
    elevation: 5,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  amountTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  amountEyebrow: {
    color: "#D0B08A",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  amountTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "800",
    marginTop: 7,
  },
  priorityBadge: {
    borderWidth: 1,
    borderColor: "#80616A",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  priorityBadgeText: {
    color: "#E7C8A6",
    fontSize: 9,
    fontWeight: "900",
  },
  amountDivider: {
    height: 1,
    backgroundColor: "#634851",
    marginVertical: 22,
  },
  amountLabel: {
    color: "#C5A68C",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.4,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 5,
  },
  amount: {
    color: COLORS.white,
    fontSize: 48,
    fontWeight: "900",
  },
  currency: {
    color: "#E3C6A7",
    fontSize: 17,
    fontWeight: "800",
    marginLeft: 9,
    marginBottom: 9,
  },
  amountFooter: {
    color: "#C8B5B1",
    fontSize: 10,
    marginTop: 8,
  },
  sectionHeading: {
    marginBottom: 14,
  },
  sectionTitle: {
    color: COLORS.dark,
    fontSize: 17,
    fontWeight: "900",
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 11,
  },
  methodSelected: {
    borderColor: COLORS.wine,
    borderWidth: 1.5,
    backgroundColor: "#FBF7F5",
  },
  methodIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  methodIconSelected: {
    backgroundColor: "#EBDDE0",
  },
  methodSymbol: {
    color: COLORS.wine,
    fontSize: 15,
    fontWeight: "900",
  },
  methodSymbolSelected: {
    color: COLORS.wine,
  },
  methodInfo: {
    flex: 1,
    marginLeft: 12,
  },
  methodName: {
    color: COLORS.dark,
    fontSize: 13,
    fontWeight: "800",
  },
  methodDescription: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 5,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#CFC4BE",
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    borderColor: COLORS.wine,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.wine,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 17,
    padding: 17,
    marginTop: 13,
  },
  summaryTitle: {
    color: COLORS.wine,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.3,
    marginBottom: 14,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 7,
  },
  summaryLabel: {
    color: COLORS.muted,
    fontSize: 11,
  },
  summaryValue: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "800",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  totalLabel: {
    color: COLORS.dark,
    fontSize: 13,
    fontWeight: "900",
  },
  totalValue: {
    color: COLORS.wine,
    fontSize: 16,
    fontWeight: "900",
  },
  securityCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#F0EBE5",
    borderRadius: 15,
    padding: 15,
    marginTop: 17,
  },
  securityIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  securityIconText: {
    color: COLORS.wine,
    fontWeight: "900",
    fontSize: 16,
  },
  securityContent: {
    flex: 1,
    marginLeft: 11,
  },
  securityTitle: {
    color: COLORS.dark,
    fontSize: 12,
    fontWeight: "900",
  },
  securityDescription: {
    color: "#796C64",
    fontSize: 10,
    lineHeight: 17,
    marginTop: 5,
  },
  bottomNote: {
    color: COLORS.muted,
    fontSize: 9,
    textAlign: "center",
    lineHeight: 15,
    marginTop: 17,
    marginBottom: 10,
  },
});
