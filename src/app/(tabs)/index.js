import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import RequestCard from "../../component/RequestCard";
import { SafeAreaView } from "react-native-safe-area-context";
export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Welcome back</Text>
            <Text style={styles.name}>Hi, Meron 👋</Text>
          </View>

          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons
              name="notifications-outline"
              size={23}
              color="#26312B"
            />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.introduction}>
          <Text style={styles.introductionTitle}>
            Find a place that fits your needs.
          </Text>

          <Text style={styles.introductionText}>
            Tell landlords what kind of home you are looking for and let them
            find you.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My rental request</Text>

          <TouchableOpacity onPress={() => router.push("/request")}>
            <Text style={styles.viewText}>View</Text>
          </TouchableOpacity>
        </View>

        <RequestCard />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Need a home urgently?
          </Text>
        </View>

        <View style={styles.priorityCard}>
          <View style={styles.priorityIcon}>
            <Ionicons
              name="flash-outline"
              size={24}
              color="#315C4C"
            />
          </View>

          <View style={styles.priorityContent}>
            <Text style={styles.priorityTitle}>
              Make your request a priority
            </Text>

            <Text style={styles.priorityDescription}>
              Get more visibility from landlords when you need a home quickly.
            </Text>

            <View style={styles.priorityBottom}>
              <Text style={styles.price}>100 ETB</Text>

              <TouchableOpacity
                style={styles.priorityButton}
                onPress={() => router.push("/priority")}
              >
                <Text style={styles.priorityButtonText}>
                  Make Priority
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            How BetLink works
          </Text>
        </View>

        <View style={styles.stepsContainer}>
          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>

            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                Create your request
              </Text>

              <Text style={styles.stepDescription}>
                Tell landlords about the home you need.
              </Text>
            </View>
          </View>

          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>

            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                Landlords find you
              </Text>

              <Text style={styles.stepDescription}>
                Landlords can discover your request and profile.
              </Text>
            </View>
          </View>

          <View style={styles.stepLast}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>

            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                Connect directly
              </Text>

              <Text style={styles.stepDescription}>
                Interested landlords can contact you.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9F7",
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  welcome: {
    fontSize: 13,
    color: "#7A817D",
    marginBottom: 4,
  },

  name: {
    fontSize: 25,
    fontWeight: "700",
    color: "#1F2924",
  },

  notificationButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E8E5",
  },

  notificationDot: {
    position: "absolute",
    top: 11,
    right: 12,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#315C4C",
  },

  introduction: {
    marginTop: 28,
    marginBottom: 28,
  },

  introductionTitle: {
    fontSize: 22,
    lineHeight: 29,
    fontWeight: "700",
    color: "#1F2924",
    maxWidth: 330,
  },

  introductionText: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: "#727A75",
    maxWidth: 350,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#26312B",
  },

  viewText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#315C4C",
  },

  priorityCard: {
    backgroundColor: "#EEF3F0",
    borderRadius: 18,
    padding: 17,
    flexDirection: "row",
    marginBottom: 28,
  },

  priorityIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  priorityContent: {
    flex: 1,
    marginLeft: 13,
  },

  priorityTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#26312B",
  },

  priorityDescription: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 19,
    color: "#6E7771",
  },

  priorityBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
  },

  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#315C4C",
  },

  priorityButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DCE3DE",
  },

  priorityButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#315C4C",
  },

  stepsContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E8E5",
  },

  step: {
    flexDirection: "row",
    marginBottom: 20,
  },

  stepLast: {
    flexDirection: "row",
  },

  stepNumber: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#EEF3F0",
    alignItems: "center",
    justifyContent: "center",
  },

  stepNumberText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#315C4C",
  },

  stepContent: {
    flex: 1,
    marginLeft: 12,
  },

  stepTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2B352F",
  },

  stepDescription: {
    marginTop: 3,
    fontSize: 12,
    lineHeight: 18,
    color: "#777F7A",
  },

  bottomSpace: {
    height: 30,
  },
});