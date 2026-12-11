
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useConvexAuth, useQuery } from "convex/react";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { api } from "../../../convex/_generated/api";

const C = {
  background: "#F7F3EE",
  white: "#FFFFFF",
  burgundy: "#702D3A",
  burgundyDark: "#51212B",
  gold: "#B18A58",
  text: "#292321",
  muted: "#89817B",
  border: "#EAE2DA",
  green: "#42765C",
  lightGreen: "#EAF2EC",
  lightGold: "#F5EDE1",
  lightRed: "#F7EAEC",
};

function formatDate(timestamp) {
  if (!timestamp) return "Recently submitted";

  return new Date(timestamp).toLocaleDateString("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatStatus(status) {
  switch (status) {
    case "published":
      return "Published";
    case "pending_payment":
      return "Payment pending";
    case "cancelled":
      return "Cancelled";
    default:
      return "Processing";
  }
}

function StatusBadge({ status }) {
  const published = status === "published";
  const cancelled = status === "cancelled";

  const background = published
    ? C.lightGreen
    : cancelled
      ? C.lightRed
      : C.lightGold;

  const color = published
    ? C.green
    : cancelled
      ? C.burgundy
      : C.gold;

  return (
    <View style={[styles.statusBadge, { backgroundColor: background }]}>
      <View style={[styles.statusDot, { backgroundColor: color }]} />
      <Text style={[styles.statusText, { color }]}>
        {formatStatus(status)}
      </Text>
    </View>
  );
}

function StatCard({ title, value, subtitle, icon, color, background }) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statCardTop}>
        <View style={[styles.statIcon, { backgroundColor: background }]}>
          <Ionicons name={icon} size={21} color={color} />
        </View>
        <Ionicons name="trending-up-outline" size={17} color="#C5B9AF" />
      </View>

      <Text style={styles.statValue}>
        {(value ?? 0).toLocaleString()}
      </Text>

      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statSubtitle}>{subtitle}</Text>
    </View>
  );
}

function SectionHeading({ title, subtitle, action, onAction }) {
  return (
    <View style={styles.sectionHeading}>
      <View style={{ flex: 1 }}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {!!subtitle && (
          <Text style={styles.sectionSubtitle}>{subtitle}</Text>
        )}
      </View>

      {!!action && (
        <TouchableOpacity onPress={onAction}>
          <Text style={styles.sectionAction}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

function RequestCard({ request }) {
  // Show the complete selected location
  const location = [
    request.area,
    request.city,
    request.zone,
    request.region,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.requestCard}
      onPress={() =>
        router.push({
          pathname: "/(tenant)/my-requests",
        })
      }
    >
      <View style={styles.requestTop}>
        <View style={styles.requestIcon}>
          <Ionicons
            name="home-outline"
            size={21}
            color={C.burgundy}
          />
        </View>

        <View style={styles.requestMain}>
          <Text style={styles.requestTitle} numberOfLines={1}>
            {request.propertyType || "Housing request"}
          </Text>

          <Text style={styles.requestLocation} numberOfLines={2}>
            {location || "Location not specified"}
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={19}
          color="#B7AAA0"
        />
      </View>

      <View style={styles.requestDivider} />

      <View style={styles.requestBottom}>
        <View>
          <Text style={styles.requestDateLabel}>SUBMITTED</Text>
          <Text style={styles.requestDate}>
            {formatDate(request.createdAt)}
          </Text>
        </View>

        <View style={{ alignItems: "flex-end", gap: 7 }}>
          <StatusBadge status={request.status} />
          <Text style={styles.planText}>
            {request.priority === "priority"
              ? "PRIORITY PLAN"
              : "FREE PLAN"}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function TenantHome() {
  const { isAuthenticated, isLoading: authLoading } = useConvexAuth();
  const stats = useQuery(
    api.requests.getDashboardStats,
    isAuthenticated ? {} : "skip"
  );
  const myRequests = useQuery(
    api.requests.getMyRequests,
    isAuthenticated ? {} : "skip"
  );

  if (authLoading || !isAuthenticated || stats === undefined || myRequests === undefined) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={C.burgundy} />
        <Text style={styles.loadingText}>
          {authLoading
            ? "Restoring your sign-in session..."
            : !isAuthenticated
              ? "Your sign-in session has ended. Sign in to see your requests."
              : "Preparing your dashboard..."}
        </Text>
        {!authLoading && !isAuthenticated && (
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.replace("/signIn")}
          >
            <Text style={styles.emptyButtonText}>Sign in again</Text>
            <Ionicons name="arrow-forward" size={16} color={C.white} />
          </TouchableOpacity>
        )}
      </View>
    );
  }

  const recentRequests = [...myRequests]
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    .slice(0, 3);

  const publishedMine = myRequests.filter(
    (request) => request.status === "published"
  ).length;

  const pendingMine = myRequests.filter(
    (request) => request.status === "pending_payment"
  ).length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Top navigation */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>BETLINK</Text>
          <Text style={styles.headerSubtitle}>TENANT DASHBOARD</Text>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.onlineIndicator}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>ACTIVE</Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="home-outline"
              size={21}
              color={C.burgundy}
            />
          </View>
        </View>
      </View>

      {/* Welcome hero */}
      <View style={styles.hero}>
        <View style={styles.heroDecoration} />

        <Text style={styles.heroEyebrow}>WELCOME TO BETLINK</Text>

        <Text style={styles.heroTitle}>
          Find a place{"\n"}to call home.
        </Text>

        <Text style={styles.heroDescription}>
          Your housing journey starts here. Manage your requests
          and stay updated as landlords discover your needs.
        </Text>

        <TouchableOpacity
          style={styles.heroButton}
          activeOpacity={0.85}
          onPress={() => router.push("/create-request")}
        >
          <Ionicons name="add-circle-outline" size={19} color={C.burgundy} />
          <Text style={styles.heroButtonText}>Create a request</Text>
          <Ionicons name="arrow-forward" size={17} color={C.burgundy} />
        </TouchableOpacity>

        <View style={styles.heroFooter}>
          <Ionicons name="shield-checkmark-outline" size={15} color="#E5CDBF" />
          <Text style={styles.heroFooterText}>
            Your housing needs, organized in one place
          </Text>
        </View>
      </View>

      {/* Personal overview */}
      <SectionHeading
        title="Your activity"
        subtitle="An overview of your housing requests"
      />

      <View style={styles.personalSummary}>
        <View style={styles.personalItem}>
          <Text style={styles.personalNumber}>{myRequests.length}</Text>
          <Text style={styles.personalLabel}>My requests</Text>
        </View>

        <View style={styles.summaryDivider} />

        <View style={styles.personalItem}>
          <Text style={[styles.personalNumber, { color: C.green }]}>
            {publishedMine}
          </Text>
          <Text style={styles.personalLabel}>Published</Text>
        </View>

        <View style={styles.summaryDivider} />

        <View style={styles.personalItem}>
          <Text style={[styles.personalNumber, { color: C.gold }]}>
            {pendingMine}
          </Text>
          <Text style={styles.personalLabel}>Pending</Text>
        </View>
      </View>

      {/* Platform statistics */}
      <SectionHeading
        title="BetLink community"
        subtitle="Live statistics across the platform"
      />

      <View style={styles.statsGrid}>
        <StatCard
          title="Total requests"
          value={stats.totalRequests}
          subtitle="All submitted"
          icon="documents-outline"
          color={C.burgundy}
          background={C.lightRed}
        />

        <StatCard
          title="Published"
          value={stats.publishedRequests}
          subtitle="Visible to landlords"
          icon="checkmark-circle-outline"
          color={C.green}
          background={C.lightGreen}
        />

        <StatCard
          title="Priority"
          value={stats.priorityRequests}
          subtitle="Paid and published"
          icon="ribbon-outline"
          color={C.gold}
          background={C.lightGold}
        />

        <StatCard
          title="Tenants"
          value={stats.registeredTenants}
          subtitle="Registered accounts"
          icon="people-outline"
          color="#806B91"
          background="#F0EBF4"
        />
      </View>

      {/* Recent requests */}
      <SectionHeading
        title="Recent requests"
        subtitle="Your latest housing activity"
        action="View all"
        onAction={() => router.push("/(tenant)/my-requests")}
      />

      {recentRequests.length > 0 ? (
        <View style={styles.recentList}>
          {recentRequests.map((request) => (
            <RequestCard
              key={request._id}
              request={request}
            />
          ))}
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="document-text-outline"
              size={27}
              color={C.burgundy}
            />
          </View>

          <Text style={styles.emptyTitle}>No requests yet</Text>

          <Text style={styles.emptyDescription}>
            Your housing requests will appear here after you
            complete and submit the request form.
          </Text>

          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.push("/create-request")}
          >
            <Text style={styles.emptyButtonText}>
              Start your first request
            </Text>
            <Ionicons name="arrow-forward" size={16} color={C.white} />
          </TouchableOpacity>
        </View>
      )}

      {/* How BetLink works */}
      <View style={styles.guideCard}>
        <View style={styles.guideHeader}>
          <View style={styles.guideIcon}>
            <Ionicons name="compass-outline" size={21} color={C.gold} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.guideTitle}>Your journey with BetLink</Text>
            <Text style={styles.guideSubtitle}>
              Three simple steps to get started
            </Text>
          </View>
        </View>

        <View style={styles.guideStep}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>01</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Tell us what you need</Text>
            <Text style={styles.stepDescription}>
              Complete your housing request with your preferred
              location, budget and property details.
            </Text>
          </View>
        </View>

        <View style={styles.guideStep}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>02</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Your request gets published</Text>
            <Text style={styles.stepDescription}>
              Once published, landlords can discover your housing
              requirements.
            </Text>
          </View>
        </View>

        <View style={styles.guideStep}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>03</Text>
          </View>
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Connect with landlords</Text>
            <Text style={styles.stepDescription}>
              Interested landlords can contact you using your
              provided contact details.
            </Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerBrand}>BETLINK</Text>
        <Text style={styles.footerText}>
          FIND YOUR PLACE. MAKE IT HOME.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.background,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: C.background,
  },

  loadingText: {
    marginTop: 13,
    color: C.muted,
    fontSize: 13,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  brand: {
    color: C.burgundy,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: 3,
  },

  headerSubtitle: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: 4,
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  onlineIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: C.lightGreen,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
  },

  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.green,
  },

  onlineText: {
    color: C.green,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },

  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },

  hero: {
    backgroundColor: C.burgundy,
    borderRadius: 25,
    padding: 23,
    marginBottom: 30,
    overflow: "hidden",
  },

  heroDecoration: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
    right: -70,
    top: -75,
  },

  heroEyebrow: {
    color: "#D9B9B0",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 14,
  },

  heroTitle: {
    color: C.white,
    fontSize: 32,
    lineHeight: 39,
    fontWeight: "900",
  },

  heroDescription: {
    color: "#E9D9D5",
    fontSize: 12,
    lineHeight: 20,
    marginTop: 12,
    maxWidth: 290,
  },

  heroButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: C.white,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    marginTop: 22,
  },

  heroButtonText: {
    color: C.burgundy,
    fontSize: 12,
    fontWeight: "800",
  },

  heroFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 20,
  },

  heroFooterText: {
    color: "#E5CDBF",
    fontSize: 10,
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
    marginTop: 2,
  },

  sectionTitle: {
    color: C.text,
    fontSize: 19,
    fontWeight: "900",
  },

  sectionSubtitle: {
    color: C.muted,
    fontSize: 11,
    marginTop: 5,
  },

  sectionAction: {
    color: C.burgundy,
    fontSize: 11,
    fontWeight: "800",
  },

  personalSummary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: C.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    paddingVertical: 19,
    marginBottom: 29,
  },

  personalItem: {
    flex: 1,
    alignItems: "center",
  },

  personalNumber: {
    color: C.burgundy,
    fontSize: 25,
    fontWeight: "900",
  },

  personalLabel: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "600",
    marginTop: 5,
  },

  summaryDivider: {
    width: 1,
    height: 38,
    backgroundColor: C.border,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
    marginBottom: 29,
  },

  statCard: {
    width: "48.3%",
    backgroundColor: C.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    padding: 15,
    minHeight: 151,
  },

  statCardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  statIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },

  statValue: {
    color: C.text,
    fontSize: 27,
    fontWeight: "900",
  },

  statTitle: {
    color: C.text,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 3,
  },

  statSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },

  recentList: {
    gap: 12,
    marginBottom: 28,
  },

  requestCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 18,
    padding: 15,
  },

  requestTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  requestIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: C.lightRed,
    alignItems: "center",
    justifyContent: "center",
  },

  requestMain: {
    flex: 1,
  },

  requestTitle: {
    color: C.text,
    fontSize: 13,
    fontWeight: "800",
  },

  requestLocation: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },

  requestDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 14,
  },

  requestBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  requestDateLabel: {
    color: "#A69A91",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  requestDate: {
    color: C.text,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 5,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  statusText: {
    fontSize: 9,
    fontWeight: "800",
  },

  planText: {
    color: C.muted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  emptyCard: {
    alignItems: "center",
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 20,
    padding: 24,
    marginBottom: 28,
  },

  emptyIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: C.lightRed,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  emptyTitle: {
    color: C.text,
    fontSize: 16,
    fontWeight: "900",
  },

  emptyDescription: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 8,
    maxWidth: 260,
  },

  emptyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: C.burgundy,
    borderRadius: 11,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 18,
  },

  emptyButtonText: {
    color: C.white,
    fontSize: 11,
    fontWeight: "800",
  },

  guideCard: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 20,
    padding: 18,
    marginBottom: 28,
  },

  guideHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 23,
  },

  guideIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: C.lightGold,
    alignItems: "center",
    justifyContent: "center",
  },

  guideTitle: {
    color: C.text,
    fontSize: 14,
    fontWeight: "900",
  },

  guideSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },

  guideStep: {
    flexDirection: "row",
    gap: 13,
    marginBottom: 20,
  },

  stepNumber: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: C.lightRed,
    alignItems: "center",
    justifyContent: "center",
  },

  stepNumberText: {
    color: C.burgundy,
    fontSize: 10,
    fontWeight: "900",
  },

  stepContent: {
    flex: 1,
    paddingTop: 2,
  },

  stepTitle: {
    color: C.text,
    fontSize: 12,
    fontWeight: "800",
  },

  stepDescription: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 17,
    marginTop: 5,
  },

  footer: {
    alignItems: "center",
    paddingTop: 5,
  },

  footerBrand: {
    color: C.burgundy,
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 3,
  },

  footerText: {
    color: "#A69A91",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginTop: 6,
  },
});
