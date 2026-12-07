
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // User accounts
  users: defineTable({
    name: v.optional(v.string()),
    phone: v.optional(v.string()),

    role: v.optional(
      v.union(
        v.literal("tenant"),
        v.literal("landlord")
      )
    ),

    authSubject: v.optional(v.string()),
  }).index("by_authSubject", ["authSubject"]),

  // Tenant housing requests
  requests: defineTable({
    tenantId: v.id("users"),

    // Location
    city: v.optional(v.string()),
    zone: v.optional(v.string()),
    region: v.optional(v.string()),
    area: v.optional(v.string()),
    locationFlexibility: v.optional(v.string()),

    // Home preferences
    propertyType: v.optional(v.string()),
    bedrooms: v.optional(v.string()),
    bathrooms: v.optional(v.string()),
    furnishing: v.optional(v.string()),
    kitchen: v.optional(v.string()),
    floor: v.optional(v.string()),
    parking: v.optional(v.string()),
    water: v.optional(v.string()),
    electricity: v.optional(v.string()),
    outdoor: v.optional(v.string()),
    security: v.optional(v.string()),
    occupants: v.optional(v.string()),
    minBudget: v.optional(v.string()),
    maxBudget: v.optional(v.string()),

    // Move-in requirements
    moveInDate: v.optional(v.string()),
    leaseDuration: v.optional(v.string()),
    pets: v.optional(v.string()),
    description: v.optional(v.string()),
    extraNotes: v.optional(v.string()),

    // Publishing option
    priority: v.union(
      v.literal("free"),
      v.literal("priority")
    ),

    // Request status
    status: v.union(
      v.literal("pending_payment"),
      v.literal("published"),
      v.literal("cancelled")
    ),

    // Payment information
    paymentStatus: v.union(
      v.literal("not_required"),
      v.literal("pending"),
      v.literal("paid"),
      v.literal("failed")
    ),

    paymentProvider: v.optional(
      v.union(
        v.literal("telebirr"),
        v.literal("cbe"),
        v.literal("chapa")
      )
    ),

    paymentReference: v.optional(v.string()),

    // Creation and update dates
    createdAt: v.number(),
    updatedAt: v.number(),

    // Soft deletion
    isDeleted: v.optional(v.boolean()),
    deletedAt: v.optional(v.number()),
  })
    .index("by_tenant", ["tenantId"])
    .index("by_status", ["status"])
    .index("by_status_createdAt", ["status", "createdAt"]),
});
