import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
 users: defineTable({
  name: v.string(),
  phone: v.string(),
  password: v.string(),
  role: v.union(
    v.literal("tenant"),
    v.literal("landlord"),
    v.literal("agent")
  ),
})

});
 