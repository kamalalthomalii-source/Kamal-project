import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { ConvexError } from "convex/values";

// إرسال استفسار
export const create = mutation({
  args: {
    propertyId: v.id("properties"),
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const property = await ctx.db.get(args.propertyId);
    if (!property) {
      throw new ConvexError("العقار غير موجود");
    }

    return await ctx.db.insert("inquiries", {
      ...args,
      status: "جديد",
    });
  },
});

// عرض استفسارات عقار معين
export const listByProperty = query({
  args: { propertyId: v.id("properties") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("inquiries")
      .withIndex("by_property", (q) => q.eq("propertyId", args.propertyId))
      .order("desc")
      .collect();
  },
});

// عرض جميع الاستفسارات للمكتب العقاري
export const listByOffice = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    // الحصول على مكتب المستخدم
    const office = await ctx.db
      .query("offices")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!office) return [];

    // الحصول على عقارات المكتب
    const properties = await ctx.db
      .query("properties")
      .withIndex("by_office", (q) => q.eq("officeId", office._id))
      .collect();

    const propertyIds = properties.map((p) => p._id);

    // الحصول على جميع الاستفسارات
    const allInquiries = await ctx.db.query("inquiries").order("desc").collect();

    // تصفية الاستفسارات الخاصة بعقارات المكتب
    return allInquiries.filter((inquiry) =>
      propertyIds.includes(inquiry.propertyId)
    );
  },
});

// تحديث حالة استفسار
export const updateStatus = mutation({
  args: {
    id: v.id("inquiries"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    await ctx.db.patch(args.id, { status: args.status });
  },
});

// حذف استفسار
export const remove = mutation({
  args: { id: v.id("inquiries") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    await ctx.db.delete(args.id);
  },
});
