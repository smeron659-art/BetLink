
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

const C = {
  background: "#F8F1E9",
  burgundy: "#702D3A",
  burgundyDark: "#51212B",
  gold: "#B18A58",
  text: "#292321",
  muted: "#9A918B",
  border: "#E9DED3",
  white: "#FFFCF8",
  green: "#42765C",
  lightGreen: "#EAF2EC",
  lightGold: "#F5EBDD",
  lightRed: "#F8E9E8",
};

const formatDate = (value) => {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Updated: include neighborhood, town, zone and region
const getLocation = (request) => {
  return [
    request.area,
    request.city,
    request.zone,
    request.region,
  ]
    .filter(Boolean)
    .join(", ") || "Location not specified";
};

const getBudget = (request) => {
  const min = request.minBudget;
  const max = request.maxBudget;

  if (min && max) return `${min} – ${max} ETB`;
  if (min) return `From ${min} ETB`;
  if (max) return `Up to ${max} ETB`;

  return "Not specified";
};

const getRequestStatus = (status) => {
  switch (status) {
    case "published":
      return {
        label: "Active",
        color: C.green,
        background: C.lightGreen,
        icon: "checkmark-circle-outline",
      };

    case "pending_payment":
      return {
        label: "Awaiting payment",
        color: "#A77935",
        background: C.lightGold,
        icon: "time-outline",
      };

    case "cancelled":
      return {
        label: "Cancelled",
        color: "#A34E4E",
        background: C.lightRed,
        icon: "close-circle-outline",
      };

    default:
      return {
        label: "Unknown",
        color: C.muted,
        background: C.background,
        icon: "help-circle-outline",
      };
  }
};

const getPaymentStatus = (status) => {
  switch (status) {
    case "paid":
      return "Payment completed";
    case "pending":
      return "Payment pending";
    case "failed":
      return "Payment failed";
    case "not_required":
      return "No payment required";
    default:
      return "Payment information unavailable";
  }
};

function InfoItem({ icon, label, value }) {
  return (
    <View style={styles.infoItem}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={17} color={C.burgundy} />
      </View>

      <View style={styles.infoText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue} numberOfLines={2}>
          {value}
        </Text>
      </View>
    </View>
  );
}

function RequestCard({ request, onDelete, deleting }) {
  const status = getRequestStatus(request.status);
  const isPriority = request.priority === "priority";

  return (
    <View style={styles.requestCard}>
      <View style={styles.cardTop}>
        <View style={styles.propertyIcon}>
          <Ionicons
            name="home-outline"
            size={24}
            color={C.burgundy}
          />
        </View>

        <View style={styles.cardHeading}>
          <Text style={styles.propertyType}>
            {request.propertyType || "Housing request"}
          </Text>

          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={14}
              color={C.muted}
            />
            <Text style={styles.locationText}>
              {getLocation(request)}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.planBadge,
            isPriority ? styles.priorityBadge : styles.freeBadge,
          ]}
        >
          <Ionicons
            name={isPriority ? "flash" : "leaf-outline"}
            size={12}
            color={isPriority ? C.gold : C.green}
          />
          <Text
            style={[
              styles.planText,
              { color: isPriority ? C.gold : C.green },
            ]}
          >
            {isPriority ? "PRIORITY" : "FREE"}
          </Text>
        </View>
      </View>

      <View style={styles.cardDivider} />

      <View style={styles.infoGrid}>
        <InfoItem
          icon="wallet-outline"
          label="Monthly budget"
          value={getBudget(request)}
        />

        <InfoItem
          icon="bed-outline"
          label="Bedrooms"
          value={request.bedrooms || "Not specified"}
        />

        <InfoItem
          icon="calendar-outline"
          label="Move-in date"
          value={request.moveInDate || "Flexible"}
        />

        <InfoItem
          icon="time-outline"
          label="Lease duration"
          value={request.leaseDuration || "Not specified"}
        />
      </View>

      {isPriority && (
        <View style={styles.priorityInformation}>
          <View style={styles.priorityIcon}>
            <Ionicons name="flash" size={17} color={C.gold} />
          </View>

          <View style={styles.priorityContent}>
            <Text style={styles.priorityTitle}>
              Priority request
            </Text>
            <Text style={styles.priorityDescription}>
              Priority service fee: 100 ETB
            </Text>
          </View>

          <Text style={styles.priorityAmount}>100 ETB</Text>
        </View>
      )}

      <View style={styles.statusSection}>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: status.background },
          ]}
        >
          <Ionicons
            name={status.icon}
            size={14}
            color={status.color}
          />
          <Text style={[styles.statusText, { color: status.color }]}>
            {status.label}
          </Text>
        </View>

        <Text style={styles.paymentText}>
          {getPaymentStatus(request.paymentStatus)}
        </Text>
      </View>

      <View style={styles.cardFooter}>
        <View>
          <Text style={styles.createdLabel}>REQUEST CREATED</Text>
          <Text style={styles.createdDate}>
            {formatDate(request.createdAt)}
          </Text>
        </View>

        <Pressable
          style={styles.deleteButton}
          onPress={() => onDelete(request)}
          disabled={deleting}
        >
          {deleting ? (
            <ActivityIndicator size="small" color="#A34E4E" />
          ) : (
            <>
              <Ionicons
                name="trash-outline"
                size={16}
                color="#A34E4E"
              />
              <Text style={styles.deleteText}>Delete</Text>
            </>
          )}
        </Pressable>
      </View>
    </View>
  );
}

export default function MyRequestsScreen() {
  const requests = useQuery(api.requests.getMyRequests);
  const deleteRequest = useMutation(api.requests.deleteRequest);

  const [selectedFilter, setSelectedFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);

  const filters = [
    { label: "All", value: "all" },
    { label: "Active", value: "published" },
    { label: "Pending", value: "pending_payment" },
    { label: "Cancelled", value: "cancelled" },
  ];

  const filteredRequests = useMemo(() => {
    if (!requests) return [];

    if (selectedFilter === "all") return requests;

    return requests.filter(
      (request) => request.status === selectedFilter
    );
  }, [requests, selectedFilter]);

  const activeCount = requests
    ? requests.filter(
        (request) => request.status === "published"
      ).length
    : 0;

  const pendingCount = requests
    ? requests.filter(
        (request) => request.status === "pending_payment"
      ).length
    : 0;

  const handleDelete = (request) => {
    Alert.alert(
      "Delete this request?",
      "This request will disappear from your account and from the landlord feed. Your record will be safely retained.",
      [
        {
          text: "Keep request",
          style: "cancel",
        },
        {
          text: "Delete request",
          style: "destructive",
          onPress: async () => {
            try {
              setDeletingId(request._id);

              await deleteRequest({
                requestId: request._id,
              });

              Alert.alert(
                "Request deleted",
                "Your request has been removed from your active requests."
              );
            } catch (error) {
              Alert.alert(
                "Unable to delete",
                error.message || "Please try again."
              );
            } finally {
              setDeletingId(null);
            }
          },
        },
      ]
    );
  };

  if (requests === undefined) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={C.burgundy} />
        <Text style={styles.loadingText}>
          Loading your requests...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Page heading */}
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>YOUR ACTIVITY</Text>
            <Text style={styles.pageTitle}>My Requests</Text>
            <Text style={styles.pageSubtitle}>
              Manage your housing preferences in one place.
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="document-text-outline"
              size={25}
              color={C.burgundy}
            />
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryMain}>
            <Text style={styles.summaryLabel}>
              TOTAL REQUESTS
            </Text>
            <Text style={styles.summaryNumber}>
              {requests.length}
            </Text>
            <Text style={styles.summaryCaption}>
              Your housing requests
            </Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryStats}>
            <View style={styles.summaryStat}>
              <View style={styles.statDot} />
              <View>
                <Text style={styles.statNumber}>{activeCount}</Text>
                <Text style={styles.statLabel}>Active</Text>
              </View>
            </View>

            <View style={styles.summaryStat}>
              <View
                style={[
                  styles.statDot,
                  { backgroundColor: C.gold },
                ]}
              />
              <View>
                <Text style={styles.statNumber}>{pendingCount}</Text>
                <Text style={styles.statLabel}>Pending payment</Text>
              </View>
            </View>
          </View>
        </View>

        {/* List heading */}
        <View style={styles.listHeading}>
          <View>
            <Text style={styles.sectionTitle}>
              Your housing requests
            </Text>
            <Text style={styles.sectionSubtitle}>
              View and manage the requests you have created.
            </Text>
          </View>

          <Text style={styles.requestCount}>
            {filteredRequests.length} shown
          </Text>
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map((filter) => {
            const selected = selectedFilter === filter.value;

            return (
              <Pressable
                key={filter.value}
                onPress={() => setSelectedFilter(filter.value)}
                style={[
                  styles.filterButton,
                  selected && styles.selectedFilter,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.selectedFilterText,
                  ]}
                >
                  {filter.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Requests */}
        {filteredRequests.length > 0 ? (
          filteredRequests.map((request) => (
            <RequestCard
              key={request._id}
              request={request}
              onDelete={handleDelete}
              deleting={deletingId === request._id}
            />
          ))
        ) : (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="file-tray-outline"
                size={34}
                color={C.burgundy}
              />
            </View>

            <Text style={styles.emptyTitle}>
              {requests.length === 0
                ? "No requests yet"
                : "No requests in this category"}
            </Text>

            <Text style={styles.emptyDescription}>
              {requests.length === 0
                ? "Your housing requests will appear here after you complete the request form."
                : "Try selecting another filter to see your requests."}
            </Text>
          </View>
        )}

        {/* Footer note */}
        <View style={styles.footerNote}>
          <Ionicons
            name="shield-checkmark-outline"
            size={18}
            color={C.green}
          />
          <Text style={styles.footerNoteText}>
            Your request information is securely managed by BetLink.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 35,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: C.background,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    color: C.muted,
    fontSize: 14,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 23,
  },

  eyebrow: {
    color: C.gold,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 7,
  },

  pageTitle: {
    fontSize: 29,
    fontWeight: "800",
    color: C.burgundyDark,
    letterSpacing: -0.7,
  },

  pageSubtitle: {
    fontSize: 13,
    color: C.muted,
    marginTop: 6,
  },

  headerIcon: {
    width: 51,
    height: 51,
    borderRadius: 17,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },

  summaryCard: {
    backgroundColor: C.burgundy,
    borderRadius: 21,
    padding: 21,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  summaryMain: {
    flex: 1,
  },

  summaryLabel: {
    color: "#E6CFC8",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  summaryNumber: {
    color: C.white,
    fontSize: 37,
    fontWeight: "800",
    marginTop: 5,
  },

  summaryCaption: {
    color: "#E6CFC8",
    fontSize: 11,
    marginTop: 1,
  },

  summaryDivider: {
    width: 1,
    height: 67,
    backgroundColor: "#986C73",
    marginHorizontal: 18,
  },

  summaryStats: {
    flex: 1,
    gap: 17,
  },

  summaryStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#A8C6AD",
  },

  statNumber: {
    color: C.white,
    fontSize: 16,
    fontWeight: "800",
  },

  statLabel: {
    color: "#E6CFC8",
    fontSize: 10,
    marginTop: 1,
  },

  listHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 16,
  },

  sectionTitle: {
    color: C.text,
    fontSize: 18,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },

  requestCount: {
    color: C.burgundy,
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 2,
  },

  filterContainer: {
    gap: 9,
    paddingBottom: 18,
  },

  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.white,
  },

  selectedFilter: {
    backgroundColor: C.burgundy,
    borderColor: C.burgundy,
  },

  filterText: {
    color: C.muted,
    fontSize: 12,
    fontWeight: "700",
  },

  selectedFilterText: {
    color: C.white,
  },

  requestCard: {
    backgroundColor: C.white,
    borderRadius: 19,
    padding: 17,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 15,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  propertyIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#F4E9E6",
    alignItems: "center",
    justifyContent: "center",
  },

  cardHeading: {
    flex: 1,
    marginLeft: 12,
    marginRight: 6,
  },

  propertyType: {
    color: C.text,
    fontSize: 16,
    fontWeight: "800",
    textTransform: "capitalize",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  locationText: {
    color: C.muted,
    fontSize: 11,
    marginLeft: 3,
    flexShrink: 1,
  },

  planBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
  },

  priorityBadge: {
    backgroundColor: "#F5EBDD",
  },

  freeBadge: {
    backgroundColor: "#EAF2EC",
  },

  planText: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  cardDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 17,
  },

  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 19,
  },

  infoItem: {
    width: "50%",
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 7,
  },

  infoIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: C.background,
    alignItems: "center",
    justifyContent: "center",
  },

  infoText: {
    flex: 1,
    marginLeft: 8,
  },

  infoLabel: {
    color: C.muted,
    fontSize: 9,
    marginBottom: 4,
  },

  infoValue: {
    color: C.text,
    fontSize: 11,
    fontWeight: "700",
  },

  priorityInformation: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAF5EC",
    borderRadius: 12,
    padding: 11,
    marginTop: 19,
  },

  priorityIcon: {
    width: 31,
    height: 31,
    borderRadius: 9,
    backgroundColor: "#F0E1C8",
    alignItems: "center",
    justifyContent: "center",
  },

  priorityContent: {
    flex: 1,
    marginLeft: 9,
  },

  priorityTitle: {
    color: C.text,
    fontSize: 11,
    fontWeight: "800",
  },

  priorityDescription: {
    color: C.muted,
    fontSize: 9,
    marginTop: 3,
  },

  priorityAmount: {
    color: C.gold,
    fontSize: 12,
    fontWeight: "900",
  },

  statusSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
    flexWrap: "wrap",
    gap: 8,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },

  statusText: {
    fontSize: 10,
    fontWeight: "800",
  },

  paymentText: {
    color: C.muted,
    fontSize: 10,
  },

  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    marginTop: 16,
    paddingTop: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  createdLabel: {
    color: C.muted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  createdDate: {
    color: C.text,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 4,
  },

  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: "#EED7D5",
    backgroundColor: "#FFF8F7",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 9,
  },

  deleteText: {
    color: "#A34E4E",
    fontSize: 11,
    fontWeight: "700",
  },

  emptyCard: {
    backgroundColor: C.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 25,
    paddingVertical: 38,
    alignItems: "center",
  },

  emptyIcon: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: "#F4E9E6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },

  emptyTitle: {
    color: C.text,
    fontSize: 17,
    fontWeight: "800",
  },

  emptyDescription: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 8,
  },

  footerNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 23,
    paddingHorizontal: 8,
  },

  footerNoteText: {
    color: C.muted,
    fontSize: 10,
    flexShrink: 1,
  },
});
