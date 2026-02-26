import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { ConvexError } from "convex/values";

// عرض جميع العقارات النشطة
export const list = query({
  args: {
    categoryId: v.optional(v.id("categories")),
    cityId: v.optional(v.id("cities")),
    status: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let properties;

    if (args.categoryId) {
      properties = await ctx.db
        .query("properties")
        .withIndex("by_category", (q) => q.eq("categoryId", args.categoryId!))
        .filter((q) => q.eq(q.field("isActive"), true))
        .order("desc")
        .collect();
    } else if (args.cityId) {
      properties = await ctx.db
        .query("properties")
        .withIndex("by_city", (q) => q.eq("cityId", args.cityId!))
        .filter((q) => q.eq(q.field("isActive"), true))
        .order("desc")
        .collect();
    } else if (args.status) {
      properties = await ctx.db
        .query("properties")
        .withIndex("by_status", (q) => q.eq("status", args.status!))
        .filter((q) => q.eq(q.field("isActive"), true))
        .order("desc")
        .collect();
    } else {
      properties = await ctx.db
        .query("properties")
        .withIndex("by_active", (q) => q.eq("isActive", true))
        .order("desc")
        .collect();
    }

    return await Promise.all(
      properties.map(async (property) => ({
        ...property,
        imageUrls: await Promise.all(
          property.images.map((id) => ctx.storage.getUrl(id))
        ),
      }))
    );
  },
});

// عرض العقارات المميزة
export const listFeatured = query({
  args: {},
  handler: async (ctx) => {
    const properties = await ctx.db
      .query("properties")
      .withIndex("by_featured", (q) => q.eq("featured", true))
      .filter((q) => q.eq(q.field("isActive"), true))
      .order("desc")
      .take(6);

    return await Promise.all(
      properties.map(async (property) => ({
        ...property,
        imageUrls: await Promise.all(
          property.images.map((id) => ctx.storage.getUrl(id))
        ),
      }))
    );
  },
});

// عرض تفاصيل عقار واحد
export const get = query({
  args: { id: v.id("properties") },
  handler: async (ctx, args) => {
    const property = await ctx.db.get(args.id);
    if (!property) return null;

    return {
      ...property,
      imageUrls: await Promise.all(
        property.images.map((id) => ctx.storage.getUrl(id))
      ),
    };
  },
});

// زيادة عدد المشاهدات
export const incrementViews = mutation({
  args: { id: v.id("properties") },
  handler: async (ctx, args) => {
    const property = await ctx.db.get(args.id);
    if (!property) return;

    await ctx.db.patch(args.id, {
      views: property.views + 1,
    });
  },
});

// عرض عقارات المكتب العقاري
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

    const properties = await ctx.db
      .query("properties")
      .withIndex("by_office", (q) => q.eq("officeId", office._id))
      .order("desc")
      .collect();

    return await Promise.all(
      properties.map(async (property) => ({
        ...property,
        imageUrls: await Promise.all(
          property.images.map((id) => ctx.storage.getUrl(id))
        ),
      }))
    );
  },
});

// إضافة عقار جديد
export const create = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    categoryId: v.id("categories"),
    cityId: v.id("cities"),
    price: v.number(),
    area: v.number(),
    bedrooms: v.number(),
    bathrooms: v.number(),
    address: v.string(),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
    status: v.string(),
    features: v.array(v.string()),
    images: v.array(v.id("_storage")),
    image360Url: v.optional(v.string()),
    featured: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول لإضافة عقار");
    }

    // الحصول على مكتب المستخدم
    const office = await ctx.db
      .query("offices")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!office) {
      throw new ConvexError("يجب إنشاء مكتب عقاري أولاً");
    }

    return await ctx.db.insert("properties", {
      ...args,
      officeId: office._id,
      views: 0,
      isActive: true,
    });
  },
});

// تحديث عقار
export const update = mutation({
  args: {
    id: v.id("properties"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    categoryId: v.optional(v.id("categories")),
    cityId: v.optional(v.id("cities")),
    price: v.optional(v.number()),
    area: v.optional(v.number()),
    bedrooms: v.optional(v.number()),
    bathrooms: v.optional(v.number()),
    address: v.optional(v.string()),
    status: v.optional(v.string()),
    features: v.optional(v.array(v.string())),
    image360Url: v.optional(v.string()),
    featured: v.optional(v.boolean()),
    isActive: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    const property = await ctx.db.get(args.id);
    if (!property) {
      throw new ConvexError("العقار غير موجود");
    }

    // التحقق من الصلاحية
    const office = await ctx.db.get(property.officeId);
    if (!office || office.userId !== userId) {
      throw new ConvexError("ليس لديك صلاحية لتعديل هذا العقار");
    }

    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

// حذف عقار
export const remove = mutation({
  args: { id: v.id("properties") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }

    const property = await ctx.db.get(args.id);
    if (!property) {
      throw new ConvexError("العقار غير موجود");
    }

    const office = await ctx.db.get(property.officeId);
    if (!office || office.userId !== userId) {
      throw new ConvexError("ليس لديك صلاحية لحذف هذا العقار");
    }

    await ctx.db.delete(args.id);
  },
});

// توليد رابط رفع صورة
export const generateUploadUrl = mutation({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("يجب تسجيل الدخول");
    }
    return await ctx.storage.generateUploadUrl();
  },
});
