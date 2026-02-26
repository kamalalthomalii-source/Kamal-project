import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { ConvexError } from "convex/values";

// عرض جميع المدن النشطة
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("cities")
      .withIndex("by_active", (q) => q.eq("isActive", true))
      .order("desc")
      .collect();
  },
});

// عرض مدينة واحدة
export const get = query({
  args: { id: v.id("cities") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// عرض جميع المدن (للإدارة)
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }
    return await ctx.db.query("cities").order("desc").collect();
  },
});

// إضافة مدينة جديدة
export const create = mutation({
  args: {
    name: v.string(),
    nameEn: v.string(),
    region: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    return await ctx.db.insert("cities", {
      ...args,
      isActive: true,
    });
  },
});

// تحديث مدينة
export const update = mutation({
  args: {
    id: v.id("cities"),
    name: v.optional(v.string()),
    nameEn: v.optional(v.string()),
    region: v.optional(v.string()),
    isActive: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

// حذف مدينة
export const remove = mutation({
  args: { id: v.id("cities") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    await ctx.db.delete(args.id);
  },
});
