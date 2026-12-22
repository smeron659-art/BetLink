
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { useRouter } from "expo-router";
import { api } from "../../../convex/_generated/api";

const BURGUNDY = "#701F35";

export default function LandlordHomeScreen() {
  const router = useRouter();

  // Load signed-in user's profile.
  const currentUser = useQuery(api.users.getCurrentUser);

  // Load published tenant requests after confirming landlord role.
  const requests = useQuery(
    api.requests.getPublishedRequests,
    currentUser?.role === "landlord" ? {} : "skip"
  );

  // Filter states.
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("All");
  const [bedrooms, setBedrooms] = useState("All");
  const [maxBudget, setMaxBudget] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Filter tenant requests.
  const filteredRequests = useMemo(() => {
    if (!requests) return [];

    return requests.filter((request) => {
      const searchText = search.trim().toLowerCase();

      // Search all Ethiopian location levels.
      const matchesSearch =
        !searchText ||
        request.area?.toLowerCase().includes(searchText) ||
        request.city?.toLowerCase().includes(searchText) ||
        request.zone?.toLowerCase().includes(searchText) ||
        request.region?.toLowerCase().includes(searchText) ||
        request.propertyType?.toLowerCase().includes(searchText);

      const matchesProperty =
        propertyType === "All" ||
        request.propertyType?.toLowerCase() ===
          propertyType.toLowerCase();

      const matchesBedrooms =
        bedrooms === "All" ||
        (bedrooms === "3+"
          ? Number(request.bedrooms) >= 3
          : Number(request.bedrooms) === Number(bedrooms));

      const budgetLimit = Number(maxBudget);
      const requestBudget = Number(request.maxBudget);

      const matchesBudget =
        !maxBudget ||
        (Number.isFinite(budgetLimit) &&
          Number.isFinite(requestBudget) &&
          requestBudget <= budgetLimit);

      return (
        matchesSearch &&
        matchesProperty &&
        matchesBedrooms &&
        matchesBudget
      );
    });
  }, [requests, search, propertyType, bedrooms, maxBudget]);

  // Wait for user profile.
  if (currentUser === undefined) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={BURGUNDY} />
        <Text style={styles.loadingText}>
          Loading landlord profile...
        </Text>
      </View>
    );
  }

  // Check landlord role.
  if (!currentUser || currentUser.role !== "landlord") {
    console.log("LANDLORD PROFILE DEBUG:", currentUser);

    return (
      <View style={styles.loading}>
        <Ionicons
          name="lock-closed-outline"
          size={35}
          color={BURGUNDY}
        />

        <Text style={styles.loadingTitle}>
          Landlord account required
        </Text>

        <Text style={styles.loadingText}>
          Your account is not currently recognized as a landlord.
        </Text>
      </View>
    );
  }

  // Wait for requests.
  if (requests === undefined) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={BURGUNDY} />
        <Text style={styles.loadingText}>
          Loading tenant requests...
        </Text>
      </View>
    );
  }

  // Clear filters.
  const clearFilters = () => {
    setSearch("");
    setPropertyType("All");
    setBedrooms("All");
    setMaxBudget("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>BETLINK</Text>
            <Text style={styles.welcome}>Welcome back,</Text>
            <Text style={styles.name}>
              {currentUser.name || "Landlord"}
            </Text>
          </View>

          <Pressable
            style={styles.profileButton}
            onPress={() => router.push("/landlord/profile")}
          >
            <Ionicons
              name="person-outline"
              size={23}
              color={BURGUNDY}
            />
          </Pressable>
        </View>

        {/* INTRODUCTION */}
        <View style={styles.hero}>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>
              Find your next tenant.
            </Text>

            <Text style={styles.heroSubtitle}>
              Explore people searching for a home.
            </Text>
          </View>

          <Ionicons
            name="home-outline"
            size={48}
            color="#E8C9D1"
          />
        </View>

        {/* STATISTICS */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons
                name="document-text-outline"
                size={22}
                color={BURGUNDY}
              />
            </View>

            <Text style={styles.statNumber}>
              {requests.length}
            </Text>

            <Text style={styles.statLabel}>
              Published requests
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons
                name="people-outline"
                size={22}
                color={BURGUNDY}
              />
            </View>

            <Text style={styles.statNumber}>
              {new Set(
                requests.map((item) => item.tenantId)
              ).size}
            </Text>

            <Text style={styles.statLabel}>
              Looking for homes
            </Text>
          </View>
        </View>

        {/* SEARCH */}
        <Text style={styles.sectionTitle}>
          Find tenant requests
        </Text>

        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#8A8181"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search town, zone, region or property..."
            placeholderTextColor="#A69D9D"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons
                name="close-circle"
                size={20}
                color="#999"
              />
            </Pressable>
          )}
        </View>

        {/* FILTER BUTTON */}
        <Pressable
          style={styles.filterButton}
          onPress={() =>
            setShowFilters((previous) => !previous)
          }
        >
          <Ionicons
            name="options-outline"
            size={20}
            color={BURGUNDY}
          />

          <Text style={styles.filterButtonText}>
            Filters
          </Text>

          <Ionicons
            name={showFilters ? "chevron-up" : "chevron-down"}
            size={18}
            color={BURGUNDY}
          />
        </Pressable>

        {/* FILTER OPTIONS */}
        {showFilters && (
          <View style={styles.filterPanel}>
            <Text style={styles.filterTitle}>
              Property type
            </Text>

            <View style={styles.chipRow}>
              {["All", "Apartment", "House", "Studio"].map(
                (item) => (
                  <Pressable
                    key={item}
                    onPress={() => setPropertyType(item)}
                    style={[
                      styles.chip,
                      propertyType === item && styles.activeChip,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        propertyType === item &&
                          styles.activeChipText,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                )
              )}
            </View>

            <Text style={styles.filterTitle}>
              Bedrooms
            </Text>

            <View style={styles.chipRow}>
              {["All", "1", "2", "3+"].map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setBedrooms(item)}
                  style={[
                    styles.chip,
                    bedrooms === item && styles.activeChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      bedrooms === item && styles.activeChipText,
                    ]}
                  >
                    {item === "All" ? "Any" : item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.filterTitle}>
              Maximum tenant budget (ETB)
            </Text>

            <TextInput
              style={styles.budgetInput}
              placeholder="Example: 10000"
              placeholderTextColor="#A69D9D"
              keyboardType="numeric"
              value={maxBudget}
              onChangeText={setMaxBudget}
            />

            <Pressable onPress={clearFilters}>
              <Text style={styles.clearFilters}>
                Clear all filters
              </Text>
            </Pressable>
          </View>
        )}

        {/* REQUEST COUNT */}
        <View style={styles.resultsHeader}>
          <Text style={styles.sectionTitle}>
            Tenant requests
          </Text>

          <Text style={styles.resultCount}>
            {filteredRequests.length} found
          </Text>
        </View>

        {/* REQUEST CARDS */}
        {filteredRequests.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons
              name="search-outline"
              size={38}
              color="#B6A6A8"
            />

            <Text style={styles.emptyTitle}>
              No requests found
            </Text>

            <Text style={styles.emptyText}>
              Try changing your search or filters.
            </Text>
          </View>
        ) : (
          filteredRequests.map((request) => (
            <View key={request._id} style={styles.requestCard}>
              <View style={styles.cardTop}>
                <View style={styles.locationIcon}>
                  <Ionicons
                    name="location-outline"
                    size={22}
                    color={BURGUNDY}
                  />
                </View>

                <View style={styles.locationDetails}>
                  <Text style={styles.city}>
                    {request.city || "Town not specified"}
                  </Text>

                  <Text style={styles.area}>
                    {[
                      request.area,
                      request.zone,
                      request.region,
                    ]
                      .filter(Boolean)
                      .join(", ") ||
                      "Location details unavailable"}
                  </Text>
                </View>

                <View style={styles.publishedBadge}>
                  <Text style={styles.publishedText}>
                    Published
                  </Text>
                </View>
              </View>

              <Text style={styles.propertyName}>
                {request.propertyType || "Housing request"}
              </Text>

              <View style={styles.features}>
                <View style={styles.feature}>
                  <Ionicons
                    name="bed-outline"
                    size={17}
                    color={BURGUNDY}
                  />
                  <Text style={styles.featureText}>
                    {request.bedrooms || "?"} beds
                  </Text>
                </View>

                <View style={styles.feature}>
                  <Ionicons
                    name="water-outline"
                    size={17}
                    color={BURGUNDY}
                  />
                  <Text style={styles.featureText}>
                    {request.bathrooms || "?"} baths
                  </Text>
                </View>

                <View style={styles.feature}>
                  <Ionicons
                    name="wallet-outline"
                    size={17}
                    color={BURGUNDY}
                  />
                  <Text style={styles.featureText}>
                    {request.minBudget || "?"} –{" "}
                    {request.maxBudget || "?"} ETB
                  </Text>
                </View>
              </View>

              <View style={styles.cardDivider} />

              <View style={styles.cardBottom}>
                <View>
                  <Text style={styles.tenantLabel}>
                    REQUESTED BY
                  </Text>

                  <Text style={styles.tenantName}>
                    {request.tenant?.name || "Tenant"}
                  </Text>
                </View>

                <Pressable
                  style={({ pressed }) => [
                    styles.detailsLink,
                    pressed && styles.pressedDetailsLink,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`View details for ${request.propertyType || "housing"} request`}
                  onPress={() =>
                    router.push({
                      pathname: "/landlord/request/[request]",
                      params: { request: String(request._id) },
                    })
                  }
                >
                  <Text style={styles.detailsText}>
                    View details
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={16}
                    color={BURGUNDY}
                  />
                </Pressable>
              </View>
            </View>
          ))
        )}

        <Text style={styles.footer}>
          BETLINK · Connecting people with homes
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F4F0",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  loading: {
    flex: 1,
    backgroundColor: "#F8F4F0",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  loadingTitle: {
    color: "#35131F",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 15,
  },

  loadingText: {
    marginTop: 12,
    color: "#71696A",
    fontSize: 14,
    textAlign: "center",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  brand: {
    color: BURGUNDY,
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 3,
    marginBottom: 13,
  },

  welcome: {
    color: "#817879",
    fontSize: 14,
  },

  name: {
    color: "#35131F",
    fontSize: 25,
    fontWeight: "800",
    marginTop: 3,
  },

  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#F0E3E5",
    alignItems: "center",
    justifyContent: "center",
  },

  hero: {
    backgroundColor: "#531A2D",
    borderRadius: 22,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  heroText: {
    flex: 1,
    paddingRight: 8,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
  },

  heroSubtitle: {
    color: "#E9D5DC",
    fontSize: 13,
    marginTop: 8,
  },

  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 28,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#EEE5E1",
    padding: 16,
  },

  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#F3E8EA",
    justifyContent: "center",
    alignItems: "center",
  },

  statNumber: {
    fontSize: 25,
    fontWeight: "800",
    color: "#35131F",
    marginTop: 10,
  },

  statLabel: {
    color: "#817879",
    fontSize: 11,
    marginTop: 4,
  },

  sectionTitle: {
    color: "#35131F",
    fontSize: 19,
    fontWeight: "800",
  },

  searchBox: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAE1DD",
    borderRadius: 14,
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: 15,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: "#35131F",
    fontSize: 13,
  },

  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    backgroundColor: "#F0E3E5",
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 12,
    marginTop: 12,
    marginBottom: 20,
  },

  filterButtonText: {
    color: BURGUNDY,
    fontWeight: "700",
    fontSize: 13,
  },

  filterPanel: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 17,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#EEE5E1",
  },

  filterTitle: {
    color: "#4B3038",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 8,
  },

  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },

  chip: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#F5F1EF",
    borderWidth: 1,
    borderColor: "#EAE1DD",
  },

  activeChip: {
    backgroundColor: BURGUNDY,
    borderColor: BURGUNDY,
  },

  chipText: {
    color: "#6F6264",
    fontSize: 12,
    fontWeight: "600",
  },

  activeChipText: {
    color: "#FFFFFF",
  },

  budgetInput: {
    height: 46,
    borderWidth: 1,
    borderColor: "#EAE1DD",
    borderRadius: 10,
    paddingHorizontal: 12,
    color: "#35131F",
  },

  clearFilters: {
    color: BURGUNDY,
    fontWeight: "700",
    fontSize: 12,
    marginTop: 16,
  },

  resultsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  resultCount: {
    color: "#817879",
    fontSize: 12,
  },

  requestCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 17,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EAE1DD",
  },

  pressedDetailsLink: {
    opacity: 0.85,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  locationIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#F3E8EA",
    justifyContent: "center",
    alignItems: "center",
  },

  locationDetails: {
    flex: 1,
    marginLeft: 11,
  },

  city: {
    color: "#35131F",
    fontSize: 15,
    fontWeight: "800",
  },

  area: {
    color: "#817879",
    fontSize: 12,
    marginTop: 4,
    lineHeight: 18,
  },

  publishedBadge: {
    backgroundColor: "#EAF3EC",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  publishedText: {
    color: "#39734B",
    fontSize: 10,
    fontWeight: "700",
  },

  propertyName: {
    color: "#4B3038",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 18,
  },

  features: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    marginTop: 14,
  },

  feature: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  featureText: {
    color: "#71696A",
    fontSize: 11,
  },

  cardDivider: {
    height: 1,
    backgroundColor: "#F0E9E6",
    marginVertical: 16,
  },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  tenantLabel: {
    color: "#A09797",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },

  tenantName: {
    color: "#4B3038",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 5,
  },

  detailsLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  detailsText: {
    color: BURGUNDY,
    fontSize: 12,
    fontWeight: "800",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAE1DD",
  },

  emptyTitle: {
    color: "#35131F",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 12,
  },

  emptyText: {
    color: "#817879",
    fontSize: 12,
    marginTop: 7,
    textAlign: "center",
  },

  footer: {
    textAlign: "center",
    color: "#A09797",
    fontSize: 10,
    marginTop: 25,
  },
});
