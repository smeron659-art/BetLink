
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Fields collected from the tenant's request forms
const requestFields = {
  city: v.optional(v.string()),
  area: v.optional(v.string()),
  locationFlexibility: v.optional(v.string()),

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

  moveInDate: v.optional(v.string()),
  leaseDuration: v.optional(v.string()),
  pets: v.optional(v.string()),
  description: v.optional(v.string()),
  extraNotes: v.optional(v.string()),
};

// Get the authenticated user's profile
async function getCurrentProfile(ctx: any) {
  const userId = await getAuthUserId(ctx);

  if (!userId) {
    throw new Error("You must sign in first.");
  }

  const user = await ctx.db.get(userId);

  if (!user) {
    throw new Error("User profile not found.");
  }

  return user;
}

// 1. Create a tenant housing request
export const createRequest = mutation({
  args: {
    ...requestFields,

    priority: v.union(
      v.literal("free"),
      v.literal("priority")
    ),
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);

    if (user.role !== "tenant") {
      throw new Error("Only tenants can create housing requests.");
    }

    const now = Date.now();

    const isPriority = args.priority === "priority";

    const requestId = await ctx.db.insert("requests", {
      tenantId: user._id,

      ...args,

      status: isPriority ? "pending_payment" : "published",

      paymentStatus: isPriority ? "pending" : "not_required",

      createdAt: now,
      updatedAt: now,
    });

    return {
      requestId,
      message: isPriority
        ? "Request created. Payment is required."
        : "Your request has been published.",
    };
  },
});

// 2. Get all requests belonging to the signed-in tenant
export const getMyRequests = query({
  args: {},

  handler: async (ctx) => {
    const user = await getCurrentProfile(ctx);

    if (user.role !== "tenant") {
      throw new Error("Only tenants can view their requests.");
    }

    return await ctx.db
      .query("requests")
      .withIndex("by_tenant", (q) =>
        q.eq("tenantId", user._id)
      )
      .order("desc")
      .collect();
  },
});

// 3. Get published requests for landlords
export const getPublishedRequests = query({
  args: {},

  handler: async (ctx) => {
    const user = await getCurrentProfile(ctx);

    if (user.role !== "landlord") {
      throw new Error("Only landlords can view the landlord request feed.");
    }

    const requests = await ctx.db
      .query("requests")
      .withIndex("by_status", (q) =>
        q.eq("status", "published")
      )
      .order("desc")
      .collect();

    // Attach tenant contact information
    const results = await Promise.all(
      requests.map(async (request) => {
        const tenant = await ctx.db.get(request.tenantId);

        return {
          ...request,
          tenant: tenant
            ? {
                name: tenant.name,
                phone: tenant.phone,
              }
            : null,
        };
      })
    );

    return results;
  },
});

// 4. Get one request belonging to the signed-in tenant
export const getMyRequestById = query({
  args: {
    requestId: v.id("requests"),
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);

    if (user.role !== "tenant") {
      throw new Error("Only tenants can access this request.");
    }

    const request = await ctx.db.get(args.requestId);

    if (!request || request.tenantId !== user._id) {
      throw new Error("Request not found.");
    }

    return request;
  },
});

// 5. Update an existing tenant request
export const updateRequest = mutation({
  args: {
    requestId: v.id("requests"),
    ...requestFields,
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);

    if (user.role !== "tenant") {
      throw new Error("Only tenants can update requests.");
    }

    const request = await ctx.db.get(args.requestId);

    if (!request || request.tenantId !== user._id) {
      throw new Error("Request not found.");
    }

    if (request.status === "cancelled") {
      throw new Error("Cancelled requests cannot be edited.");
    }

    const {
      requestId,
      ...updates
    } = args;

    // Only update fields actually supplied by the form
    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(
        ([, value]) => value !== undefined
      )
    );

    await ctx.db.patch(requestId, {
      ...cleanUpdates,
      updatedAt: Date.now(),
    });

    return {
      success: true,
      message: "Your request has been updated.",
    };
  },
});

// 6. Cancel a tenant request
export const cancelRequest = mutation({
  args: {
    requestId: v.id("requests"),
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);

    if (user.role !== "tenant") {
      throw new Error("Only tenants can cancel requests.");
    }

    const request = await ctx.db.get(args.requestId);

    if (!request || request.tenantId !== user._id) {
      throw new Error("Request not found.");
    }

    await ctx.db.patch(args.requestId, {
      status: "cancelled",
      updatedAt: Date.now(),
    });

    return {
      success: true,
      message: "Request cancelled.",
    };
  },
});
