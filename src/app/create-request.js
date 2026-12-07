
import React, { useState } from "react";
import {
  Alert,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import RequestStep, { Field, Chips } from "../components/RequestStep";
import useRequestDraft from "../hooks/useRequestDraft";
import locationData from "../data/ethiopian_woredas.json";

const towns = locationData.basic_woreda_towns;

export default function CreateRequestScreen() {
  const { data, update, ready } = useRequestDraft();

  const [search, setSearch] = useState(data.city || "");
  const [selected, setSelected] = useState(
    towns.find((town) => town.name === data.city) || null
  );

  const results = towns
    .filter((town) => {
      const text = search.toLowerCase().trim();

      return (
        town.name.toLowerCase().includes(text) ||
        town.subcity_zone.name.toLowerCase().includes(text) ||
        town.subcity_zone.region_city.name.toLowerCase().includes(text)
      );
    })
    .slice(0, 8);

  const selectTown = (town) => {
    setSelected(town);
    setSearch(town.name);
    update("city", town.name);
  };

  const next = () => {
    if (!selected || !data.area?.trim()) {
      Alert.alert(
        "Location required",
        "Select a town and enter your preferred neighborhood."
      );
      return;
    }

    router.push("/request-preferences");
  };

  if (!ready) return null;

  return (
    <RequestStep
      step={1}
      title={"Where would you\nlike to live?"}
      subtitle="Search and select your preferred town in Ethiopia."
      onBack={() => router.back()}
      onContinue={next}
    >
      <Text style={styles.label}>SEARCH ETHIOPIAN TOWNS</Text>

      <TextInput
        style={styles.input}
        value={search}
        onChangeText={(value) => {
          setSearch(value);

          if (selected && value !== selected.name) {
            setSelected(null);
            update("city", "");
          }
        }}
        placeholder="Search town, zone or region..."
        placeholderTextColor="#999"
      />

      {search.length > 0 && !selected && (
        <View style={styles.dropdown}>
          <Text style={styles.resultHeading}>
            {results.length} LOCATIONS FOUND
          </Text>

          {results.map((town, index) => (
            <Pressable
              key={`${town.name}-${index}`}
              style={({ pressed }) => [
                styles.result,
                pressed && styles.resultPressed,
              ]}
              onPress={() => selectTown(town)}
            >
              <View style={styles.locationIcon}>
                <Text style={styles.pin}>⌖</Text>
              </View>

              <View style={styles.resultInfo}>
                <Text style={styles.town}>{town.name}</Text>

                <Text style={styles.details}>
                  {town.subcity_zone.name} Zone
                </Text>

                <Text style={styles.region}>
                  {town.subcity_zone.region_city.name}
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </Pressable>
          ))}

          {results.length === 0 && (
            <Text style={styles.empty}>
              No locations found. Try another name.
            </Text>
          )}
        </View>
      )}

      {selected && (
        <View style={styles.selected}>
          <View style={styles.selectedTop}>
            <View style={styles.locationIcon}>
              <Text style={styles.pin}>⌖</Text>
            </View>

            <View style={styles.resultInfo}>
              <Text style={styles.selectedTitle}>
                {selected.name}
              </Text>
              <Text style={styles.region}>
                {selected.subcity_zone.region_city.name}
              </Text>
            </View>

            <Text style={styles.check}>✓</Text>
          </View>

          <View style={styles.selectedDivider} />

          <Text style={styles.selectedDetails}>
            Zone: {selected.subcity_zone.name}
          </Text>
        </View>
      )}

      <Field
        label="PREFERRED NEIGHBORHOOD / KEBELE"
        value={data.area}
        onChangeText={(v) => update("area", v)}
        placeholder="Enter neighborhood or kebele"
      />

      <Chips
        label="LOCATION FLEXIBILITY"
        values={[
          "Only this area",
          "Nearby areas are okay",
          "Anywhere in the city",
        ]}
        selected={data.locationFlexibility}
        onSelect={(v) => update("locationFlexibility", v)}
      />
    </RequestStep>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.8,
    color: "#701F35",
    marginBottom: 9,
  },

  input: {
    borderWidth: 1,
    borderColor: "#E5DAD6",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 15,
    backgroundColor: "#FFFFFF",
    color: "#292323",
  },

  dropdown: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginTop: 10,
    marginBottom: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: "#EFE5E2",
    elevation: 4,
    shadowColor: "#351820",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },

  resultHeading: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#A18D91",
    paddingHorizontal: 5,
    paddingVertical: 8,
  },

  result: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 7,
    borderBottomWidth: 1,
    borderBottomColor: "#F4EFED",
  },

  resultPressed: {
    backgroundColor: "#FAF4F5",
    borderRadius: 12,
  },

  locationIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#F7ECEF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  pin: {
    fontSize: 24,
    color: "#701F35",
  },

  resultInfo: {
    flex: 1,
  },

  town: {
    fontSize: 15,
    fontWeight: "700",
    color: "#292323",
  },

  details: {
    fontSize: 12,
    color: "#827478",
    marginTop: 4,
  },

  region: {
    fontSize: 11,
    color: "#701F35",
    marginTop: 3,
    fontWeight: "600",
  },

  arrow: {
    fontSize: 25,
    color: "#B6A5A8",
    paddingHorizontal: 7,
  },

  empty: {
    padding: 16,
    color: "#817579",
    textAlign: "center",
    fontSize: 13,
  },

  selected: {
    backgroundColor: "#FAF2F4",
    borderWidth: 1,
    borderColor: "#EBD9DE",
    borderRadius: 16,
    padding: 14,
    marginTop: 12,
    marginBottom: 18,
  },

  selectedTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  selectedTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#292323",
  },

  check: {
    fontSize: 20,
    color: "#701F35",
    fontWeight: "800",
  },

  selectedDivider: {
    height: 1,
    backgroundColor: "#EBD9DE",
    marginVertical: 12,
  },

  selectedDetails: {
    fontSize: 12,
    color: "#827478",
  },
});
