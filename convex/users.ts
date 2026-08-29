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

