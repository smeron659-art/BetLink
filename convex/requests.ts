
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Fields collected from the tenant's request forms
const requestFields = {
  city: v.optional(v.string()),
  zone: v.optional(v.string()),
  region: v.optional(v.string()),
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

// 1. Create a housing request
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
    const now = Date.now();
    const isPriority = args.priority === "priority";

    const requestId = await ctx.db.insert("requests", {
      tenantId: user._id,
      ...args,
      status: isPriority ? "pending_payment" : "published",
      paymentStatus: isPriority ? "pending" : "not_required",
      createdAt: now,
      updatedAt: now,
      isDeleted: false,
    });

    return {
      requestId,
      message: isPriority
        ? "Request created. Payment is required."
        : "Your request has been published.",
    };
  },
});

// 2. Get requests belonging to the signed-in account
export const getMyRequests = query({
  args: {},

  handler: async (ctx) => {
    const user = await getCurrentProfile(ctx);

    const requests = await ctx.db
      .query("requests")
      .withIndex("by_tenant", (q) =>
        q.eq("tenantId", user._id)
      )
      .order("desc")
      .collect();

    return requests.filter(
      (request) => request.isDeleted !== true
    );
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

    const activeRequests = requests.filter(
      (request) => request.isDeleted !== true
    );

    const results = await Promise.all(
      activeRequests.map(async (request) => {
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

// 4. Get one request belonging to the signed-in account
export const getMyRequestById = query({
  args: {
    requestId: v.id("requests"),
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);
    const request = await ctx.db.get(args.requestId);

    if (
      !request ||
      request.tenantId !== user._id ||
      request.isDeleted === true
    ) {
      throw new Error("Request not found.");
    }

    return request;
  },
});

// 5. Update an existing request
export const updateRequest = mutation({
  args: {
    requestId: v.id("requests"),
    ...requestFields,
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);
    const request = await ctx.db.get(args.requestId);

    if (
      !request ||
      request.tenantId !== user._id ||
      request.isDeleted === true
    ) {
      throw new Error("Request not found.");
    }

    if (request.status === "cancelled") {
      throw new Error("Cancelled requests cannot be edited.");
    }

    const { requestId, ...updates } = args;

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

// 6. Cancel a request
export const cancelRequest = mutation({
  args: {
    requestId: v.id("requests"),
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);
    const request = await ctx.db.get(args.requestId);

    if (
      !request ||
      request.tenantId !== user._id ||
      request.isDeleted === true
    ) {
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

// 7. Soft-delete a request
export const deleteRequest = mutation({
  args: {
    requestId: v.id("requests"),
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);
    const request = await ctx.db.get(args.requestId);

    if (
      !request ||
      request.tenantId !== user._id ||
      request.isDeleted === true
    ) {
      throw new Error("Request not found.");
    }

    const now = Date.now();

    await ctx.db.patch(args.requestId, {
      isDeleted: true,
      deletedAt: now,
      updatedAt: now,
    });

    return {
      success: true,
      message: "Your request has been deleted.",
    };
  },
});

// 8. Get overall BetLink statistics
export const getDashboardStats = query({
  args: {},

  handler: async (ctx) => {
    await getCurrentProfile(ctx);

    const [requests, users] = await Promise.all([
      ctx.db.query("requests").collect(),
      ctx.db.query("users").collect(),
    ]);

    const activeRequests = requests.filter(
      (request) => request.isDeleted !== true
    );

    const publishedRequests = activeRequests.filter(
      (request) => request.status === "published"
    );

    const priorityRequests = activeRequests.filter(
      (request) =>
        request.priority === "priority" &&
        request.paymentStatus === "paid" &&
        request.status === "published"
    );

    const registeredTenants = users.filter(
      (user) => user.role === "tenant"
    );

    return {
      totalRequests: activeRequests.length,
      publishedRequests: publishedRequests.length,
      priorityRequests: priorityRequests.length,
      registeredTenants: registeredTenants.length,
    };
  },
});

// 4. Get one published request for the landlord details page
export const getPublishedRequestById = query({
  args: {
    requestId: v.id("requests"),
  },

  handler: async (ctx, args) => {
    const user = await getCurrentProfile(ctx);

    if (user.role !== "landlord") {
      throw new Error("Only landlords can view request details.");
    }

    const request = await ctx.db.get(args.requestId);

    if (
      !request ||
      request.status !== "published" ||
      request.isDeleted === true
    ) {
      throw new Error("This request is no longer available.");
    }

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
  },
});
