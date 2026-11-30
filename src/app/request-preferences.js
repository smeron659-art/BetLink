
import React from "react";
import { Alert, View, Text, StyleSheet } from "react-native";
import { router } from "expo-router";
import RequestStep, { Field, Chips, C } from "../components/RequestStep";
import useRequestDraft from "../hooks/useRequestDraft";

export default function RequestPreferencesScreen() {
  const { data, update, ready } = useRequestDraft();

  const next = () => {
    const min = Number(data.minBudget);
    const max = Number(data.maxBudget);

    if (!data.propertyType || !data.bedrooms || !data.bathrooms) {
      Alert.alert("Missing details", "Choose the property type, bedrooms and bathrooms.");
      return;
    }

    if (!data.minBudget || !data.maxBudget || min <= 0 || max <= 0) {
      Alert.alert("Budget required", "Enter your minimum and maximum monthly budget.");
      return;
    }

    if (max < min) {
      Alert.alert("Invalid budget", "Your maximum budget must be higher than your minimum.");
      return;
    }

    router.push("/request-requirements");
  };

  if (!ready) return null;

  return (
    <RequestStep
      step={2}
      title={"Describe your\nideal home."}
      subtitle="The more we understand your preferences, the better landlords can match your request."
      onBack={() => router.back()}
      onContinue={next}
    >
      <Chips
        label="PROPERTY TYPE"
        values={["Apartment", "House", "Villa", "Single room", "Shared room"]}
        selected={data.propertyType}
        onSelect={(v) => update("propertyType", v)}
      />

      <Chips
        label="BEDROOMS"
        values={["Studio", "1", "2", "3", "4+"]}
        selected={data.bedrooms}
        onSelect={(v) => update("bedrooms", v)}
      />

      <Chips
        label="BATHROOMS"
        values={["1", "2", "3+"]}
        selected={data.bathrooms}
        onSelect={(v) => update("bathrooms", v)}
      />

      <Chips
        label="FURNISHING"
        values={["Furnished", "Unfurnished", "Either"]}
        selected={data.furnishing}
        onSelect={(v) => update("furnishing", v)}
      />

      <Chips
        label="KITCHEN"
        values={["Private", "Shared", "Either"]}
        selected={data.kitchen}
        onSelect={(v) => update("kitchen", v)}
      />

      <Chips
        label="PREFERRED FLOOR"
        values={["Ground", "Middle", "Top", "Any floor"]}
        selected={data.floor}
        onSelect={(v) => update("floor", v)}
      />

      <Chips
        label="PARKING"
        values={["Required", "Not required"]}
        selected={data.parking}
        onSelect={(v) => update("parking", v)}
      />

      <Chips
        label="WATER SUPPLY"
        values={["24-hour", "Regular", "Not important"]}
        selected={data.water}
        onSelect={(v) => update("water", v)}
      />

      <Chips
        label="ELECTRICITY"
        values={["Reliable supply", "Not important"]}
        selected={data.electricity}
        onSelect={(v) => update("electricity", v)}
      />

      <Chips
        label="OUTDOOR SPACE"
        values={["Balcony", "Garden", "Not necessary"]}
        selected={data.outdoor}
        onSelect={(v) => update("outdoor", v)}
      />

      <Chips
        label="SECURITY"
        values={["Security guard", "Gated compound", "Either"]}
        selected={data.security}
        onSelect={(v) => update("security", v)}
      />

      <Chips
        label="NUMBER OF OCCUPANTS"
        values={["1", "2", "3", "4", "5+"]}
        selected={data.occupants}
        onSelect={(v) => update("occupants", v)}
      />

      <View style={styles.budgetCard}>
        <Text style={styles.budgetTitle}>Your monthly budget</Text>
        <Text style={styles.budgetDescription}>
          Set a comfortable price range in Ethiopian Birr.
        </Text>

        <View style={styles.budgetRow}>
          <View style={styles.budgetColumn}>
            <Field
              label="MINIMUM (ETB)"
              value={data.minBudget}
              onChangeText={(v) => update("minBudget", v.replace(/[^0-9]/g, ""))}
              placeholder="3,000"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.budgetColumn}>
            <Field
              label="MAXIMUM (ETB)"
              value={data.maxBudget}
              onChangeText={(v) => update("maxBudget", v.replace(/[^0-9]/g, ""))}
              placeholder="8,000"
              keyboardType="numeric"
            />
          </View>
        </View>
        <Text style={styles.budgetHint}>
          Your maximum amount should be equal to or higher than your minimum.
        </Text>
      </View>
    </RequestStep>
  );
}

const styles = StyleSheet.create({
  budgetCard: {
    backgroundColor: "#F0E9E2",
    borderRadius: 16,
    padding: 15,
    marginBottom: 22,
  },
  budgetTitle: {
    color: C.text,
    fontSize: 17,
    fontWeight: "800",
  },
  budgetDescription: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
    marginBottom: 15,
  },
  budgetRow: {
    flexDirection: "row",
    gap: 10,
  },
  budgetColumn: {
    flex: 1,
  },
  budgetHint: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 15,
  },
});
