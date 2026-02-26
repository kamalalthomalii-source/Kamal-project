import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { ConvexError } from "convex/values";

// إضافة تقييم جديد
export const addReview = mutation({
  args: {
    propertyId: v.id("properties"),
    userName: v.string(),
    rating: v.number(),
    comment: v.string(),
  },
  handler: async (ctx, args) => {
    // التحقق من أن التقييم بين 1 و 5
    if (args.rating < 1 || args.rating > 5) {
      throw new ConvexError("التقييم يجب أن يكون بين 1 و 5");
    }

    // التحقق من وجود العقار
    const property = await ctx.db.get(args.propertyId);
    if (!property) {
      throw new ConvexError("العقار غير موجود");
    }

    await ctx.db.insert("reviews", {
      propertyId: args.propertyId,
      userName: args.userName,
      rating: args.rating,
      comment: args.comment,
      isApproved: true, // يمكن تغييرها لـ false للمراجعة اليدوية
    });

    return { success: true };
  },
});

// الحصول على تقييمات عقار معين
export const getPropertyReviews = query({
  args: { propertyId: v.id("properties") },
  handler: async (ctx, args) => {
    const reviews = await ctx.db
      .query("reviews")
      .withIndex("by_property", (q) => q.eq("propertyId", args.propertyId))
      .filter((q) => q.eq(q.field("isApproved"), true))
      .collect();

    return reviews;
  },
});

// حساب متوسط التقييم
export const getAverageRating = query({
  args: { propertyId: v.id("properties") },
  handler: async (ctx, args) => {
    const reviews = await ctx.db
      .query("reviews")
      .withIndex("by_property", (q) => q.eq("propertyId", args.propertyId))
      .filter((q) => q.eq(q.field("isApproved"), true))
      .collect();

    if (reviews.length === 0) {
      return { average: 0, count: 0 };
    }

    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    const average = sum / reviews.length;

    return {
      average: Math.round(average * 10) / 10,
      count: reviews.length,
    };
  },
});

// حذف تقييم (للإدارة)
export const deleteReview = mutation({
  args: { reviewId: v.id("reviews") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.reviewId);
    return { success: true };
  },
});

// الحصول على جميع التقييمات (للإدارة)
export const getAllReviews = query({
  args: {},
  handler: async (ctx) => {
    const reviews = await ctx.db.query("reviews").collect();
    
    // جلب معلومات العقار لكل تقييم
    const reviewsWithProperty = await Promise.all(
      reviews.map(async (review) => {
        const property = await ctx.db.get(review.propertyId);
        return {
          ...review,
          propertyTitle: property?.title || "عقار محذوف",
        };
      })
    );

    return reviewsWithProperty;
  },
});
