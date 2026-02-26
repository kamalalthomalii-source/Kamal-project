import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { ConvexError } from "convex/values";

// عرض جميع التصنيفات النشطة
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("categories")
      .withIndex("by_active", (q) => q.eq("isActive", true))
      .order("desc")
      .collect();
  },
});

// عرض تصنيف واحد
export const get = query({
  args: { id: v.id("categories") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// عرض جميع التصنيفات (للإدارة)
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }
    return await ctx.db.query("categories").order("desc").collect();
  },
});

// إضافة تصنيف جديد
export const create = mutation({
  args: {
    name: v.string(),
    nameEn: v.string(),
    icon: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    return await ctx.db.insert("categories", {
      ...args,
      isActive: true,
    });
  },
});

// تحديث تصنيف
export const update = mutation({
  args: {
    id: v.id("categories"),
    name: v.optional(v.string()),
    nameEn: v.optional(v.string()),
    icon: v.optional(v.string()),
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

// حذف تصنيف
export const remove = mutation({
  args: { id: v.id("categories") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    await ctx.db.delete(args.id);
  },
});
