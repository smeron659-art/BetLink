import React, { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
export default function RequestPreferences() {
  const router = useRouter();

  const [bathrooms, setBathrooms] = useState("2");
  const [furnished, setFurnished] = useState("Any");
  const [floor, setFloor] = useState("Any");

  const [parking, setParking] = useState(true);
  const [elevator, setElevator] = useState(false);
  const [petFriendly, setPetFriendly] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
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
            More Preferences
          </Text>

          <View style={styles.headerSpace} />
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressItem}>
            <View style={styles.doneCircle}>
              <Text style={styles.doneText}>1</Text>
            </View>

            <View style={styles.doneLine} />
          </View>

          <View style={styles.progressItem}>
            <View style={[styles.circle, styles.activeCircle]}>
              <Text style={styles.activeNumber}>2</Text>
            </View>

            <View style={styles.line} />
          </View>

          <View style={styles.progressItem}>
            <View style={styles.circle}>
              <Text style={styles.number}>3</Text>
            </View>

            <View style={styles.line} />
          </View>

          <View style={styles.circle}>
            <Text style={styles.number}>4</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          House Details
        </Text>

        {/* Bathrooms */}
        <Text style={styles.label}>
          Bathrooms
        </Text>

        <View style={styles.optionsRow}>
          {["1", "2", "3", "4+"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                bathrooms === item &&
                  styles.selectedOption,
              ]}
              onPress={() => setBathrooms(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  bathrooms === item &&
                    styles.selectedOptionText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Furnished */}
        <Text style={styles.label}>
          Furnished
        </Text>

        <View style={styles.threeOptions}>
          {["Any", "Furnished", "Unfurnished"].map(
            (item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.largeOption,
                  furnished === item &&
                    styles.selectedOption,
                ]}
                onPress={() => setFurnished(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    furnished === item &&
                      styles.selectedOptionText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )
          )}
        </View>

        {/* Floor */}
        <Text style={styles.label}>
          Floor Preference
        </Text>

        <View style={styles.threeOptions}>
          {[
            "Any",
            "Ground Floor",
            "Upper Floor",
          ].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.largeOption,
                floor === item &&
                  styles.selectedOption,
              ]}
              onPress={() => setFloor(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  floor === item &&
                    styles.selectedOptionText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Parking */}
        <PreferenceSwitch
          title="Parking"
          value={parking}
          onChange={setParking}
        />

        {/* Elevator */}
        <PreferenceSwitch
          title="Elevator"
          value={elevator}
          onChange={setElevator}
        />

        {/* Pet Friendly */}
        <PreferenceSwitch
          title="Pet Friendly"
          value={petFriendly}
          onChange={setPetFriendly}
        />

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() =>
            router.push("/review-request")
          }
        >
          <Text style={styles.nextText}>
            Next
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function PreferenceSwitch({
  title,
  value,
  onChange,
}) {
  return (
    <View style={styles.switchRow}>
      <Text style={styles.switchTitle}>
        {title}
      </Text>

      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{
          false: "#E1E6E3",
          true: "#087A5B",
        }}
        thumbColor="#FFFFFF"
      />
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

  header: {
    height: 58,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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

  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 27,
  },

  progressItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#E8ECEA",
    alignItems: "center",
    justifyContent: "center",
  },

  doneCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#087A5B",
    alignItems: "center",
    justifyContent: "center",
  },

  activeCircle: {
    backgroundColor: "#087A5B",
  },

  number: {
    fontSize: 10,
    color: "#68716C",
  },

  activeNumber: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "700",
  },

  doneText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "700",
  },

  line: {
    width: 42,
    height: 1,
    backgroundColor: "#DCE2DE",
  },

  doneLine: {
    width: 42,
    height: 1,
    backgroundColor: "#087A5B",
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#26312B",
    marginBottom: 13,
  },

  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#303A34",
    marginTop: 15,
    marginBottom: 8,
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
    justifyContent: "center",
    alignItems: "center",
  },

  selectedOption: {
    backgroundColor: "#087A5B",
    borderColor: "#087A5B",
  },

  optionText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#59625D",
  },

  selectedOptionText: {
    color: "#FFFFFF",
  },

  threeOptions: {
    flexDirection: "row",
    gap: 7,
  },

  largeOption: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#DEE4E0",
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
  },

  switchRow: {
    height: 54,
    borderBottomWidth: 1,
    borderBottomColor: "#ECEFEC",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  switchTitle: {
    fontSize: 13,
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