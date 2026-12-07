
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

const requestChoices: Record<string, readonly string[]> = {
  locationFlexibility: ["Only this area", "Nearby areas are okay", "Anywhere in the city"],
  propertyType: ["Apartment", "House", "Villa", "Single room", "Shared room"],
  bedrooms: ["Studio", "1", "2", "3", "4+"],
  bathrooms: ["1", "2", "3+"],
  furnishing: ["Furnished", "Unfurnished", "Either"],
  kitchen: ["Private", "Shared", "Either"],
  floor: ["Ground", "Middle", "Top", "Any floor"],
  parking: ["Required", "Not required"],
  water: ["24-hour", "Regular", "Not important"],
  electricity: ["Reliable supply", "Not important"],
  outdoor: ["Balcony", "Garden", "Not necessary"],
  security: ["Security guard", "Gated compound", "Either"],
  occupants: ["1", "2", "3", "4", "5+"],
  leaseDuration: ["6 months", "1 year", "More than 1 year", "Flexible"],
  pets: ["I have pets", "No pets", "Not decided"],
};

function validateRequestFields(values: Record<string, unknown>) {
  const requiredText: Array<[string, string, number]> = [
    ["city", "Select a town.", 120],
    ["area", "Enter your preferred neighborhood.", 160],
    ["propertyType", "Choose a property type.", 80],
    ["bedrooms", "Choose the number of bedrooms.", 20],
    ["bathrooms", "Choose the number of bathrooms.", 20],
    ["moveInDate", "Enter when you plan to move.", 100],
    ["description", "Add a short description of your needs.", 5000],
  ];

  for (const [field, message, maxLength] of requiredText) {
    const value = values[field];
    if (typeof value !== "string" || !value.trim()) {
      throw new Error(message);
    }
    if (value.trim().length > maxLength) {
      throw new Error(`${field} must be ${maxLength} characters or fewer.`);
    }
  }

  for (const [field, choices] of Object.entries(requestChoices)) {
    const value = values[field];
    if (value !== undefined && (typeof value !== "string" || !choices.includes(value))) {
      throw new Error(`Choose a valid ${field} option.`);
    }
  }

  const minBudget = values.minBudget;
  const maxBudget = values.maxBudget;
  if (
    typeof minBudget !== "string" ||
    !/^\d+$/.test(minBudget) ||
    !Number.isSafeInteger(Number(minBudget)) ||
    Number(minBudget) <= 0
  ) {
    throw new Error("Enter a valid positive minimum monthly budget.");
  }
  if (
    typeof maxBudget !== "string" ||
    !/^\d+$/.test(maxBudget) ||
    !Number.isSafeInteger(Number(maxBudget)) ||
    Number(maxBudget) <= 0
  ) {
    throw new Error("Enter a valid positive maximum monthly budget.");
  }
  if (Number(maxBudget) < Number(minBudget)) {
    throw new Error("Your maximum budget must be equal to or higher than your minimum.");
  }

  for (const [field, value] of Object.entries(values)) {
    if (typeof value === "string" && value.length > 5000) {
      throw new Error(`${field} must be 5000 characters or fewer.`);
    }
  }
}

function trimRequestStrings<T extends Record<string, unknown>>(values: T): T {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim() : value,
    ])
  ) as T;
}

function requireTenant(user: any) {
  if (user.role !== "tenant") {
    throw new Error("Only tenant accounts can manage housing requests.");
  }
}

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
    requireTenant(user);
    const requestData = trimRequestStrings(args);
    validateRequestFields(requestData as Record<string, unknown>);
    const now = Date.now();
    const isPriority = args.priority === "priority";

    const requestId = await ctx.db.insert("requests", {
      tenantId: user._id,
      ...requestData,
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

    requireTenant(user);

    const { requestId, ...rawUpdates } = args;
    const updates = trimRequestStrings(rawUpdates);

    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(
        ([, value]) => value !== undefined
      )
    );

    validateRequestFields({ ...request, ...cleanUpdates });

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
    requireTenant(user);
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
    requireTenant(user);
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
