
import {
  internalMutation,
  mutation,
  query,
} from "./_generated/server";

import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
const userRole = v.union(
  v.literal("tenant"),
  v.literal("landlord")
);

// Create a user document when someone signs up.
export const createUser = internalMutation({
  args: {
    method: v.object({
      name: v.literal("usernamePassword"),
      profile: v.object({}),
    }),
  },

  returns: v.id("users"),

  handler: async (ctx) => {
    return await ctx.db.insert("users", {});
  },
});

// Save the user's profile.
export const saveProfile = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    role: userRole,
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("You must be signed in.");
    }

    await ctx.db.patch(userId, {
      name: args.name,
      phone: args.phone,
      role: args.role,
    });

    return userId;
  },
});

// Let signed-in users complete older profiles that have no role yet.
export const saveRole = mutation({
  args: {
    role: userRole,
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("You must be signed in.");
    }
   
    await ctx.db.patch(userId, { role: args.role });

    return userId;
  },
});           

// Get the currently signed-in user's profile.
export const getCurrentUser = query({
  args: {},

  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      return null;
    }

    return await ctx.db.get(userId);
  },
});
export const debugCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    const userId = await getAuthUserId(ctx);

    const user = userId ? await ctx.db.get(userId) : null;

    return {
      identitySubject: identity?.subject ?? null,
      authenticated: !!identity,
      authUserId: userId,
      profileExists: !!user,
      profile: user
        ? {
            name: user.name ?? null,
            phone: user.phone ?? null,
            role: user.role ?? null,
          }
        : null,
    };
  },
});