import React, { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
export default function CreateRequest() {
  const router = useRouter();

  const [location, setLocation] = useState("Bole, Addis Ababa");
  const [houseType, setHouseType] = useState("Apartment");
  const [bedrooms, setBedrooms] = useState("2");
  const [minBudget, setMinBudget] = useState("12,000");
  const [maxBudget, setMaxBudget] = useState("15,000");
  const [moveInDate, setMoveInDate] = useState("Sep 1, 2024");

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
            Create Request
          </Text>

          <View style={styles.headerSpace} />
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressItem}>
            <View style={[styles.progressCircle, styles.activeCircle]}>
              <Text style={styles.activeNumber}>1</Text>
            </View>

            <View style={styles.progressLineActive} />
          </View>

          <View style={styles.progressItem}>
            <View style={styles.progressCircle}>
              <Text style={styles.number}>2</Text>
            </View>

            <View style={styles.progressLine} />
          </View>

          <View style={styles.progressItem}>
            <View style={styles.progressCircle}>
              <Text style={styles.number}>3</Text>
            </View>

            <View style={styles.progressLine} />
          </View>

          <View>
            <View style={styles.progressCircle}>
              <Text style={styles.number}>4</Text>
            </View>
          </View>
        </View>

        {/* Location */}
        <Text style={styles.label}>Location</Text>

        <View style={styles.inputContainer}>
          <TextInput
            value={location}
            onChangeText={setLocation}
            style={styles.input}
            placeholder="Enter location"
            placeholderTextColor="#9AA19D"
          />
        </View>

        {/* House Type */}
        <Text style={styles.label}>House Type</Text>

        <TouchableOpacity style={styles.selectContainer}>
          <Text style={styles.selectText}>
            {houseType}
          </Text>

          <Ionicons
            name="chevron-down"
            size={18}
            color="#6F7772"
          />
        </TouchableOpacity>

        {/* Bedrooms */}
        <Text style={styles.label}>Bedrooms</Text>

        <View style={styles.optionsRow}>
          {["1", "2", "3", "4+"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                bedrooms === item && styles.selectedOption,
              ]}
              onPress={() => setBedrooms(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  bedrooms === item && styles.selectedOptionText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Budget */}
        <Text style={styles.label}>
          Budget (ETB / month)
        </Text>

        <View style={styles.budgetRow}>
          <TextInput
            value={minBudget}
            onChangeText={setMinBudget}
            style={styles.budgetInput}
            placeholder="Min 12,000"
            placeholderTextColor="#9AA19D"
            keyboardType="numeric"
          />

          <TextInput
            value={maxBudget}
            onChangeText={setMaxBudget}
            style={styles.budgetInput}
            placeholder="Max 15,000"
            placeholderTextColor="#9AA19D"
            keyboardType="numeric"
          />
        </View>

        {/* Move in */}
        <Text style={styles.label}>Move-in Date</Text>

        <View style={styles.inputContainer}>
          <TextInput
            value={moveInDate}
            onChangeText={setMoveInDate}
            style={styles.input}
            placeholder="Select date"
            placeholderTextColor="#9AA19D"
          />

          <Ionicons
            name="calendar-outline"
            size={19}
            color="#6F7772"
          />
        </View>

        {/* Next */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() =>
            router.push("/request-preferences")
          }
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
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

  header: {
    height: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 38,
    height: 38,
    alignItems: "center",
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

  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 28,
  },

  progressItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  progressCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#E8ECEA",
    alignItems: "center",
    justifyContent: "center",
  },

  activeCircle: {
    backgroundColor: "#087A5B",
  },

  number: {
    fontSize: 10,
    fontWeight: "600",
    color: "#68716C",
  },

  activeNumber: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  progressLine: {
    width: 42,
    height: 1,
    backgroundColor: "#DCE2DE",
  },

  progressLineActive: {
    width: 42,
    height: 1,
    backgroundColor: "#087A5B",
  },

  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#303A34",
    marginBottom: 7,
    marginTop: 14,
  },

  inputContainer: {
    height: 47,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DEE4E0",
    borderRadius: 10,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
  },

  input: {
    flex: 1,
    fontSize: 12,
    color: "#303A34",
  },

  selectContainer: {
    height: 47,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DEE4E0",
    borderRadius: 10,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  selectText: {
    fontSize: 12,
    color: "#303A34",
  },

  optionsRow: {
    flexDirection: "row",
    gap: 8,
  },

  option: {
    flex: 1,
    height: 40,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DEE4E0",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  selectedOption: {
    backgroundColor: "#087A5B",
    borderColor: "#087A5B",
  },

  optionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#59625D",
  },

  selectedOptionText: {
    color: "#FFFFFF",
  },

  budgetRow: {
    flexDirection: "row",
    gap: 9,
  },

  budgetInput: {
    flex: 1,
    height: 47,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DEE4E0",
    borderRadius: 10,
    paddingHorizontal: 13,
    fontSize: 12,
    color: "#303A34",
  },

  nextButton: {
    height: 48,
    backgroundColor: "#087A5B",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },

  nextText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});