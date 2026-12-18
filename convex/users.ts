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

function validateProfile(name: string, phone: string) {
  const cleanName = name.trim();
  const cleanPhone = phone.trim();
  const phoneDigits = cleanPhone.replace(/\D/g, "");

  if (!cleanName) {
    throw new Error("Your name is required.");
  }
  if (cleanName.length > 100) {
    throw new Error("Your name must be 100 characters or fewer.");
  }
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    throw new Error("Enter a valid phone number with 9 to 15 digits.");
  }

  return { name: cleanName, phone: cleanPhone };
}

async function getSignedInProfile(ctx: any) {
  const userId = await getAuthUserId(ctx);
  if (!userId) {
    throw new Error("You must be signed in.");
  }

  const user = await ctx.db.get(userId);
  if (!user) {
    throw new Error("User profile not found.");
  }

  return { userId, user };
}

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

// Complete or repair the signed-in user's profile. A role may be selected
// once, but an existing role cannot be changed by a client mutation.
export const saveProfile = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    role: userRole,
    expectedUserId: v.optional(v.id("users")),
  },

  handler: async (ctx, args) => {
    const { userId, user } = await getSignedInProfile(ctx);

    // During signup, the client must not save the new account's profile while
    // Convex is still sending mutations with a previous account's session.
    if (args.expectedUserId && userId !== args.expectedUserId) {
      throw new Error(
        "AUTH_IDENTITY_MISMATCH: Sign-in is still switching to the new account."
      );
    }

    if (user.role && user.role !== args.role) {
      throw new Error("Your account type cannot be changed.");
    }

    const profile = validateProfile(args.name, args.phone);

    await ctx.db.patch(userId, {
      ...profile,
      role: user.role ?? args.role,
    });

    return userId;
  },
});

// Backward-compatible role completion for older clients. It only works when
// no role has been assigned and the account already has a valid profile.
export const saveRole = mutation({
  args: {
    role: userRole,
  },

  handler: async (ctx, args) => {
    const { userId, user } = await getSignedInProfile(ctx);

    if (user.role) {
      throw new Error("Your account type has already been set.");
    }

    if (!user.name || !user.phone) {
      throw new Error("Complete your name and phone number before choosing an account type.");
    }

    const profile = validateProfile(user.name, user.phone);
    await ctx.db.patch(userId, {
      ...profile,
      role: args.role,
    });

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
