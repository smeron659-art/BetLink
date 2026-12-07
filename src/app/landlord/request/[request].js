
import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Linking,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, router } from "expo-router";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";

const COLORS = {
  burgundy: "#701F35",
  burgundyLight: "#F8EEF1",
  background: "#F8F6F3",
  white: "#FFFFFF",
  text: "#292426",
  secondary: "#8B8284",
  border: "#EEE8E5",
  success: "#27845B",
};

function DetailRow({ label, value, icon }) {
  if (value === undefined || value === null || value === "") return null;

  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>
        <Ionicons name={icon} size={19} color={COLORS.burgundy} />
      </View>

      <View style={styles.detailContent}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

function DetailSection({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

export default function LandlordRequestDetailsScreen() {
  const { request } = useLocalSearchParams();

  const requestId = Array.isArray(request) ? request[0] : request;

  const data = useQuery(
    api.requests.getPublishedRequestById,
    requestId ? { requestId } : "skip"
  );

  const callTenant = async () => {
    const phone = data?.tenant?.phone;

    if (!phone) {
      Alert.alert(
        "Phone number unavailable",
        "The tenant has not provided a phone number."
      );
      return;
    }

    try {
      await Linking.openURL(`tel:${phone}`);
    } catch {
      Alert.alert(
        "Unable to call",
        "Your device could not open the phone app."
      );
    }
  };

  if (data === undefined) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.burgundy} />
        <Text style={styles.loadingText}>
          Loading request details...
        </Text>
      </SafeAreaView>
    );
  }

  if (!data) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.errorTitle}>Request not found</Text>

        <Text style={styles.errorText}>
          This request may have been removed or is no longer available.
        </Text>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const budget =
    data.minBudget || data.maxBudget
      ? `${data.minBudget || "Not specified"} – ${
          data.maxBudget || "Not specified"
        } ETB`
      : "Not specified";

  // Complete Ethiopian location hierarchy.
  const location = [
    data.area,
    data.city,
    data.zone,
    data.region,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top navigation */}
        <View style={styles.header}>
          <Pressable
            style={styles.backIcon}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={COLORS.text}
            />
          </Pressable>

          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Request Details</Text>
            <Text style={styles.headerSubtitle}>
              Complete housing requirements
            </Text>
          </View>
        </View>

        {/* Request overview */}
        <View style={styles.overviewCard}>
          <View style={styles.overviewTop}>
            <View style={styles.propertyIcon}>
              <Ionicons
                name="home-outline"
                size={25}
                color={COLORS.burgundy}
              />
            </View>

            <View style={styles.publishedBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.publishedText}>Published</Text>
            </View>
          </View>

          <Text style={styles.propertyTitle}>
            {data.propertyType || "Housing request"}
          </Text>

          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={17}
              color={COLORS.secondary}
            />

            <Text style={styles.locationText}>
              {location || "Location not specified"}
            </Text>
          </View>

          <View style={styles.overviewDivider} />

          <View style={styles.overviewStats}>
            <View style={styles.overviewStat}>
              <Text style={styles.statValue}>
                {data.bedrooms || "—"}
              </Text>
              <Text style={styles.statLabel}>Bedrooms</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.overviewStat}>
              <Text style={styles.statValue}>
                {data.bathrooms || "—"}
              </Text>
              <Text style={styles.statLabel}>Bathrooms</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.overviewStat}>
              <Text style={styles.statValue}>
                {data.occupants || "—"}
              </Text>
              <Text style={styles.statLabel}>Occupants</Text>
            </View>
          </View>
        </View>

        {/* Budget */}
        <View style={styles.budgetCard}>
          <View>
            <Text style={styles.budgetLabel}>Tenant's budget</Text>
            <Text style={styles.budgetValue}>{budget}</Text>
          </View>

          <View style={styles.budgetIcon}>
            <Ionicons
              name="wallet-outline"
              size={23}
              color={COLORS.burgundy}
            />
          </View>
        </View>

        {/* Updated location requirements */}
        <DetailSection title="Location Requirements">
          <DetailRow
            label="Town / City"
            value={data.city}
            icon="business-outline"
          />

          <DetailRow
            label="Zone"
            value={data.zone}
            icon="map-outline"
          />

          <DetailRow
            label="Region"
            value={data.region}
            icon="earth-outline"
          />

          <DetailRow
            label="Neighborhood / Kebele"
            value={data.area}
            icon="location-outline"
          />

          <DetailRow
            label="Location flexibility"
            value={data.locationFlexibility}
            icon="navigate-outline"
          />
        </DetailSection>

        {/* Property requirements */}
        <DetailSection title="Property Requirements">
          <DetailRow
            label="Property type"
            value={data.propertyType}
            icon="home-outline"
          />

          <DetailRow
            label="Bedrooms"
            value={data.bedrooms}
            icon="bed-outline"
          />

          <DetailRow
            label="Bathrooms"
            value={data.bathrooms}
            icon="water-outline"
          />

          <DetailRow
            label="Furnishing"
            value={data.furnishing}
            icon="bed-outline"
          />

          <DetailRow
            label="Kitchen"
            value={data.kitchen}
            icon="restaurant-outline"
          />

          <DetailRow
            label="Floor"
            value={data.floor}
            icon="layers-outline"
          />

          <DetailRow
            label="Parking"
            value={data.parking}
            icon="car-outline"
          />

          <DetailRow
            label="Water"
            value={data.water}
            icon="water-outline"
          />

          <DetailRow
            label="Electricity"
            value={data.electricity}
            icon="flash-outline"
          />

          <DetailRow
            label="Outdoor space"
            value={data.outdoor}
            icon="leaf-outline"
          />

          <DetailRow
            label="Security"
            value={data.security}
            icon="shield-checkmark-outline"
          />
        </DetailSection>

        {/* Budget and move-in */}
        <DetailSection title="Budget & Move-in">
          <DetailRow
            label="Minimum budget"
            value={data.minBudget ? `${data.minBudget} ETB` : null}
            icon="wallet-outline"
          />

          <DetailRow
            label="Maximum budget"
            value={data.maxBudget ? `${data.maxBudget} ETB` : null}
            icon="cash-outline"
          />

          <DetailRow
            label="Preferred move-in date"
            value={data.moveInDate}
            icon="calendar-outline"
          />

          <DetailRow
            label="Lease duration"
            value={data.leaseDuration}
            icon="time-outline"
          />

          <DetailRow
            label="Pets"
            value={data.pets}
            icon="paw-outline"
          />
        </DetailSection>

        {/* Description */}
        <DetailSection title="Request Description">
          <Text style={styles.descriptionText}>
            {data.description ||
              "The tenant did not provide a description."}
          </Text>
        </DetailSection>

        {/* Additional notes */}
        {data.extraNotes ? (
          <DetailSection title="Additional Notes">
            <Text style={styles.descriptionText}>
              {data.extraNotes}
            </Text>
          </DetailSection>
        ) : null}

        {/* Tenant information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Tenant Information
          </Text>

          <View style={styles.tenantCard}>
            <View style={styles.tenantAvatar}>
              <Ionicons
                name="person"
                size={24}
                color={COLORS.burgundy}
              />
            </View>

            <View style={styles.tenantInfo}>
              <Text style={styles.tenantName}>
                {data.tenant?.name || "Tenant"}
              </Text>

              <Text style={styles.tenantPhone}>
                {data.tenant?.phone || "Phone number unavailable"}
              </Text>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.contactButton,
              pressed && { opacity: 0.8 },
            ]}
            onPress={callTenant}
          >
            <Ionicons
              name="call-outline"
              size={19}
              color={COLORS.white}
            />

            <Text style={styles.contactButtonText}>
              Contact Tenant
            </Text>
          </Pressable>
        </View>

        <Text style={styles.footerText}>
          BetLink · Connecting landlords with tenants
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  loadingText: {
    marginTop: 13,
    color: COLORS.secondary,
    fontSize: 14,
  },

  errorTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: COLORS.text,
  },

  errorText: {
    fontSize: 14,
    color: COLORS.secondary,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },

  backButton: {
    backgroundColor: COLORS.burgundy,
    paddingHorizontal: 25,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 20,
  },

  backButtonText: {
    color: COLORS.white,
    fontWeight: "700",
  },

  scrollContent: {
    paddingHorizontal: 19,
    paddingTop: 12,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  backIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 13,
  },

  headerTextContainer: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.text,
  },

  headerSubtitle: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 4,
  },

  overviewCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  overviewTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  propertyIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.burgundyLight,
    alignItems: "center",
    justifyContent: "center",
  },

  publishedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EDF7F1",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.success,
  },

  publishedText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.success,
  },

  propertyTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 17,
    textTransform: "capitalize",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 5,
  },

  locationText: {
    flex: 1,
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 20,
  },

  overviewDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 19,
  },

  overviewStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  overviewStat: {
    flex: 1,
    alignItems: "center",
  },

  statValue: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.burgundy,
  },

  statLabel: {
    fontSize: 11,
    color: COLORS.secondary,
    marginTop: 5,
  },

  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.border,
  },

  budgetCard: {
    backgroundColor: COLORS.burgundyLight,
    borderRadius: 18,
    padding: 18,
    marginTop: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  budgetLabel: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: "600",
  },

  budgetValue: {
    color: COLORS.burgundy,
    fontSize: 19,
    fontWeight: "800",
    marginTop: 7,
  },

  budgetIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },

  section: {
    marginTop: 25,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 12,
  },

  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  detailIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.burgundyLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  detailContent: {
    flex: 1,
  },

  detailLabel: {
    fontSize: 11,
    color: COLORS.secondary,
    marginBottom: 4,
  },

  detailValue: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },

  descriptionText: {
    fontSize: 14,
    lineHeight: 23,
    color: COLORS.text,
    padding: 16,
  },

  tenantCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  tenantAvatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.burgundyLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  tenantInfo: {
    flex: 1,
  },

  tenantName: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.text,
  },

  tenantPhone: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 5,
  },

  contactButton: {
    height: 53,
    backgroundColor: COLORS.burgundy,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    marginTop: 13,
  },

  contactButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "700",
  },

  footerText: {
    textAlign: "center",
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 25,
  },
});
