
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import RequestStep from "../components/RequestStep";
import useRequestDraft from "../hooks/useRequestDraft";

const C = {
  wine: "#64283B",
  dark: "#321923",
  gold: "#C19A6B",
  white: "#FFFFFF",
  text: "#30272A",
  muted: "#948A85",
  border: "#EBE4DE",
  soft: "#F5EEE9",
  lightGold: "#F0E5D9",
};

function EditButton({ onPress }) {
  return (
    <TouchableOpacity
      style={styles.editButton}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.editText}>EDIT</Text>
      <Text style={styles.editArrow}>↗</Text>
    </TouchableOpacity>
  );
}

function SectionHeader({ number, title, subtitle, onEdit }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.headingLeft}>
        <View style={styles.numberBox}>
          <Text style={styles.numberText}>{number}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Text style={styles.sectionSubtitle}>{subtitle}</Text>
        </View>
      </View>

      <EditButton onPress={onEdit} />
    </View>
  );
}

function Detail({ label, value }) {
  return (
    <View style={styles.detailBox}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>
        {value || "Not specified"}
      </Text>
    </View>
  );
}

function Section({ number, title, subtitle, onEdit, children }) {
  return (
    <View style={styles.section}>
      <SectionHeader
        number={number}
        title={title}
        subtitle={subtitle}
        onEdit={onEdit}
      />
      {children}
    </View>
  );
}

function Tag({ value }) {
  if (!value) return null;

  return (
    <View style={styles.tag}>
      <Text style={styles.tagText}>{value}</Text>
    </View>
  );
}

export default function RequestReviewScreen() {
  const { data, ready } = useRequestDraft();

  const createRequest = useMutation(api.requests.createRequest);
  const [submitting, setSubmitting] = useState(false);

  if (!ready) return null;

  const isPriority = data.priority === "priority";

  // SAVE THE REQUEST TO CONVEX
  const finishReview = async () => {
    if (submitting) return;

    setSubmitting(true);

    try {
      const fields = [
        "city",
        "zone",
        "region",
        "area",
        "locationFlexibility",
        "propertyType",
        "bedrooms",
        "bathrooms",
        "furnishing",
        "kitchen",
        "floor",
        "parking",
        "water",
        "electricity",
        "outdoor",
        "security",
        "occupants",
        "minBudget",
        "maxBudget",
        "moveInDate",
        "leaseDuration",
        "pets",
        "description",
        "extraNotes",
      ];

      const requestData = Object.fromEntries(
        fields
          .filter((field) => data[field] !== undefined)
          .map((field) => [field, data[field]])
      );

      const result = await createRequest({
        ...requestData,
        priority: isPriority ? "priority" : "free",
      });

      // PRIORITY REQUEST
      if (isPriority) {
        router.push({
          pathname: "/request-payment",
          params: {
            requestId: String(result.requestId),
          },
        });
      } else {
        // STANDARD REQUEST
        router.replace("/(tenant)/home");
      }
    } catch (error) {
      Alert.alert(
        "Submission failed",
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <RequestStep
      step={5}
      title={"Your home request"}
      subtitle="Review your information carefully before continuing."
      onBack={() => router.back()}
      onContinue={finishReview}
      buttonLabel={
        submitting
          ? "Saving your request..."
          : isPriority
          ? "Continue to payment"
          : "Confirm my request"
      }
    >
      {/* HOME SUMMARY */}
      <View style={styles.heroWrapper}>
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroEyebrow}>
                BETLINK COLLECTION
              </Text>

              <Text style={styles.heroTitle}>
                Your home brief
              </Text>
            </View>

            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>05 / 05</Text>
            </View>
          </View>

          <View style={styles.heroLocation}>
            <View style={styles.pinCircle}>
              <Text style={styles.pinText}>⌖</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.heroArea}>
                {data.area || "Preferred neighborhood"}
              </Text>

              <Text style={styles.heroCity}>
                {data.city || "Preferred city"}
              </Text>
            </View>
          </View>

          <View style={styles.heroDivider} />

          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatLabel}>PROPERTY</Text>
              <Text style={styles.heroStatValue}>
                {data.propertyType || "—"}
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.heroStat}>
              <Text style={styles.heroStatLabel}>BEDROOMS</Text>
              <Text style={styles.heroStatValue}>
                {data.bedrooms || "—"}
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.heroStat}>
              <Text style={styles.heroStatLabel}>BATHROOMS</Text>
              <Text style={styles.heroStatValue}>
                {data.bathrooms || "—"}
              </Text>
            </View>
          </View>

          <View style={styles.heroDecoration} />
        </View>
      </View>

      {/* MONTHLY BUDGET */}
      <View style={styles.budgetCard}>
        <View style={styles.budgetHeader}>
          <View>
            <Text style={styles.budgetTitle}>
              YOUR MONTHLY BUDGET
            </Text>

            <Text style={styles.budgetSubtitle}>
              Your preferred rental price range
            </Text>
          </View>

          <View style={styles.currencyBadge}>
            <Text style={styles.currencyText}>ETB</Text>
          </View>
        </View>

        <View style={styles.budgetNumbers}>
          <View>
            <Text style={styles.budgetSmallLabel}>MINIMUM</Text>
            <Text style={styles.budgetAmount}>
              {data.minBudget || "—"}
            </Text>
          </View>

          <View style={styles.budgetLine} />

          <View>
            <Text style={styles.budgetSmallLabel}>MAXIMUM</Text>
            <Text style={styles.budgetAmount}>
              {data.maxBudget || "—"}
            </Text>
          </View>
        </View>

        <Text style={styles.budgetFooter}>
          MONTHLY RENT • ETHIOPIAN BIRR
        </Text>
      </View>

      {/* LOCATION */}
      <Section
        number="01"
        title="Location"
        subtitle="Where you want to live"
        onEdit={() => router.replace("/create-request")}
      >
        <View style={styles.detailGrid}>
          <Detail label="Town" value={data.city} />
          <Detail label="Zone" value={data.zone} />
          <Detail label="Region" value={data.region} />
          <Detail label="Neighborhood" value={data.area} />
        </View>

        <View style={styles.tagContainer}>
          <Text style={styles.tagLabel}>
            LOCATION FLEXIBILITY
          </Text>

          <Tag value={data.locationFlexibility} />
        </View>
      </Section>

      {/* HOME PREFERENCES */}
      <Section
        number="02"
        title="Home preferences"
        subtitle="Your ideal property details"
        onEdit={() => router.replace("/request-preferences")}
      >
        <View style={styles.preferenceGrid}>
          {[
            ["Property type", data.propertyType],
            ["Bedrooms", data.bedrooms],
            ["Bathrooms", data.bathrooms],
            ["Furnishing", data.furnishing],
            ["Kitchen", data.kitchen],
            ["Floor", data.floor],
            ["Parking", data.parking],
            ["Water supply", data.water],
            ["Electricity", data.electricity],
            ["Outdoor space", data.outdoor],
            ["Security", data.security],
            ["Occupants", data.occupants],
          ].map(([label, value]) => (
            <View style={styles.preferenceItem} key={label}>
              <Text style={styles.preferenceLabel}>
                {label}
              </Text>

              <Text style={styles.preferenceValue}>
                {value || "Not specified"}
              </Text>
            </View>
          ))}
        </View>
      </Section>

      {/* MOVE-IN REQUIREMENTS */}
      <Section
        number="03"
        title="Move-in requirements"
        subtitle="Your timing and special requests"
        onEdit={() => router.replace("/request-requirements")}
      >
        <View style={styles.detailGrid}>
          <Detail label="Move-in date" value={data.moveInDate} />
          <Detail label="Lease duration" value={data.leaseDuration} />
          <Detail label="Pets" value={data.pets} />
        </View>

        <View style={styles.descriptionCard}>
          <Text style={styles.descriptionLabel}>
            YOUR DESCRIPTION
          </Text>

          <Text style={styles.descriptionText}>
            {data.description || "No description provided."}
          </Text>
        </View>

        {data.extraNotes ? (
          <View style={styles.descriptionCard}>
            <Text style={styles.descriptionLabel}>
              ADDITIONAL NOTES
            </Text>

            <Text style={styles.descriptionText}>
              {data.extraNotes}
            </Text>
          </View>
        ) : null}
      </Section>

      {/* REQUEST VISIBILITY */}
      <Section
        number="04"
        title="Request option"
        subtitle="Your selected publishing plan"
        onEdit={() => router.replace("/request-visibility")}
      >
        <View style={styles.planCard}>
          <View
            style={[
              styles.planIcon,
              isPriority && styles.priorityIcon,
            ]}
          >
            <Text style={styles.planIconText}>
              {isPriority ? "✦" : "✓"}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.planName}>
              {isPriority ? "Priority request" : "Standard request"}
            </Text>

            <Text style={styles.planDescription}>
              {isPriority
                ? "One-time payment required"
                : "No payment required"}
            </Text>
          </View>

          <Text style={styles.planPrice}>
            {isPriority ? "100 ETB" : "FREE"}
          </Text>
        </View>

        {isPriority && (
          <View style={styles.paymentSummary}>
            <Text style={styles.paymentSummaryTitle}>
              PAYMENT SUMMARY
            </Text>

            <View style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>
                Priority request fee
              </Text>

              <Text style={styles.paymentValue}>
                100 ETB
              </Text>
            </View>

            <View style={styles.paymentRow}>
              <Text style={styles.paymentLabel}>
                Payment status
              </Text>

              <Text style={styles.unpaidText}>
                Not paid yet
              </Text>
            </View>
          </View>
        )}
      </Section>

      {/* FINAL NOTICE */}
      <View style={styles.finalCard}>
        <View style={styles.finalIcon}>
          <Text style={styles.finalIconText}>✓</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.finalTitle}>
            {isPriority ? "One more step!" : "Ready to continue?"}
          </Text>

          <Text style={styles.finalDescription}>
            {isPriority
              ? "Continue to the payment page. Your priority status will only activate after successful payment verification."
              : "Your standard request does not require payment. Continue to submit your request."}
          </Text>
        </View>
      </View>
    </RequestStep>
  );
}

const styles = StyleSheet.create({
  heroWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 19,
  },
  hero: {
    width: "94%",
    minHeight: 235,
    backgroundColor: C.dark,
    borderRadius: 26,
    padding: 22,
    justifyContent: "center",
    overflow: "hidden",
    elevation: 7,
    shadowColor: "#321923",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.19,
    shadowRadius: 14,
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroEyebrow: {
    color: "#D0B08A",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: C.white,
    fontSize: 25,
    fontWeight: "900",
    marginTop: 8,
  },
  heroBadge: {
    borderWidth: 1,
    borderColor: "#75535C",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },
  heroBadgeText: {
    color: "#E6CDB2",
    fontSize: 10,
    fontWeight: "800",
  },
  heroLocation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 25,
  },
  pinCircle: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#50343D",
    alignItems: "center",
    justifyContent: "center",
  },
  pinText: {
    color: "#E8CBA7",
    fontSize: 27,
  },
  heroArea: {
    color: C.white,
    fontSize: 17,
    fontWeight: "800",
  },
  heroCity: {
    color: "#D0BCB6",
    fontSize: 12,
    marginTop: 5,
  },
  heroDivider: {
    height: 1,
    backgroundColor: "#634851",
    marginVertical: 21,
  },
  heroStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroStat: {
    flex: 1,
  },
  heroStatLabel: {
    color: "#C5A68C",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.7,
  },
  heroStatValue: {
    color: C.white,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 7,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: "#634851",
    marginHorizontal: 10,
  },
  heroDecoration: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: "#50343D",
    right: -55,
    top: -55,
  },
  budgetCard: {
    backgroundColor: "#EEE4DA",
    borderRadius: 20,
    padding: 19,
    marginBottom: 17,
  },
  budgetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  budgetTitle: {
    color: C.wine,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  budgetSubtitle: {
    color: "#8D796B",
    fontSize: 10,
    marginTop: 5,
  },
  currencyBadge: {
    backgroundColor: C.white,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  currencyText: {
    color: C.wine,
    fontSize: 10,
    fontWeight: "900",
  },
  budgetNumbers: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 22,
  },
  budgetSmallLabel: {
    color: "#907B6C",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },
  budgetAmount: {
    color: C.dark,
    fontSize: 25,
    fontWeight: "900",
    marginTop: 6,
  },
  budgetLine: {
    width: 35,
    height: 2,
    backgroundColor: C.gold,
    marginTop: 15,
  },
  budgetFooter: {
    color: "#9A8373",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    marginTop: 17,
  },
  section: {
    backgroundColor: C.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: C.border,
    padding: 17,
    marginBottom: 14,
    elevation: 2,
    shadowColor: "#38252B",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
  },
  headingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 11,
  },
  numberBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: C.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  numberText: {
    color: C.wine,
    fontSize: 11,
    fontWeight: "900",
  },
  sectionTitle: {
    color: C.dark,
    fontSize: 14,
    fontWeight: "900",
  },
  sectionSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: C.soft,
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 8,
    marginLeft: 5,
  },
  editText: {
    color: C.wine,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.7,
  },
  editArrow: {
    color: C.wine,
    fontSize: 12,
    marginLeft: 5,
  },
  detailGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  detailBox: {
    backgroundColor: "#F8F6F3",
    borderRadius: 12,
    padding: 12,
    flex: 1,
    minWidth: "44%",
  },
  detailLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "600",
  },
  detailValue: {
    color: C.text,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 6,
  },
  tagContainer: {
    marginTop: 15,
  },
  tagLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.7,
    marginBottom: 9,
  },
  tag: {
    alignSelf: "flex-start",
    backgroundColor: C.lightGold,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  tagText: {
    color: C.wine,
    fontSize: 10,
    fontWeight: "800",
  },
  preferenceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    borderTopWidth: 1,
    borderTopColor: C.border,
  },
  preferenceItem: {
    width: "50%",
    paddingVertical: 12,
    paddingRight: 7,
    borderBottomWidth: 1,
    borderBottomColor: "#F1ECE7",
  },
  preferenceLabel: {
    color: C.muted,
    fontSize: 9,
  },
  preferenceValue: {
    color: C.text,
    fontSize: 11,
    fontWeight: "800",
    marginTop: 5,
  },
  descriptionCard: {
    backgroundColor: "#F8F6F3",
    borderRadius: 12,
    padding: 13,
    marginTop: 12,
  },
  descriptionLabel: {
    color: C.wine,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  descriptionText: {
    color: C.text,
    fontSize: 12,
    lineHeight: 19,
  },
  planCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F5F1",
    borderRadius: 13,
    padding: 13,
    gap: 11,
  },
  planIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#EDE2D8",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  priorityIcon: {
    backgroundColor: "#F0E5D9",
  },
  planIconText: {
    color: C.wine,
    fontSize: 20,
    fontWeight: "900",
  },
  planName: {
    color: C.dark,
    fontSize: 12,
    fontWeight: "900",
  },
  planDescription: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  planPrice: {
    color: C.wine,
    fontSize: 12,
    fontWeight: "900",
  },
  paymentSummary: {
    backgroundColor: "#F8F6F3",
    borderRadius: 12,
    padding: 13,
    marginTop: 12,
  },
  paymentSummaryTitle: {
    color: C.wine,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
    marginBottom: 12,
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 7,
  },
  paymentLabel: {
    color: C.muted,
    fontSize: 11,
  },
  paymentValue: {
    color: C.dark,
    fontSize: 11,
    fontWeight: "900",
  },
  unpaidText: {
    color: "#A56C2D",
    fontSize: 10,
    fontWeight: "800",
  },
  finalCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#EEE7DF",
    borderRadius: 17,
    padding: 16,
    gap: 12,
    marginBottom: 12,
  },
  finalIcon: {
    width: 33,
    height: 33,
    borderRadius: 11,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "center",
  },
  finalIconText: {
    color: C.wine,
    fontSize: 17,
    fontWeight: "900",
  },
  finalTitle: {
    color: C.dark,
    fontSize: 13,
    fontWeight: "900",
  },
  finalDescription: {
    color: "#796C64",
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },
});
