import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getuser = query({
  handler: async (ctx) => {
    const users = await ctx.db.query("users").collect();
    return users;
  },
});

export const createuser = mutation({
  args :{
 name: v.string(),
    phone: v.string(),
    password: v.string(),
     role: v.union(
      v.literal("tenant"),
      v.literal("landlord")
    ),

  },
  handler: async (ctx, args) => {
      const  newuser= await ctx.db.insert("users" , args);
    return newuser;
  },
}); 

export const signin = mutation({
  args: {
    phone: v.string(),
    password: v.string(),
  },

  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("phone"), args.phone))
      .first();

    if (!user) {
      return null;
    }

    if (user.password !== args.password) {
      return null;
    }
    return {
      _id: user._id,
      name: user.name,
      phone: user.phone,
      role: user.role,
    };
  },
});

