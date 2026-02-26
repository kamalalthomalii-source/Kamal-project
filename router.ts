import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

const applicationTables = {
  // جدول المدن
  cities: defineTable({
    name: v.string(),
    nameEn: v.string(),
    region: v.string(), // المنطقة (الوسطى، الغربية، الشرقية، إلخ)
    isActive: v.boolean(),
  }).index("by_active", ["isActive"]),

  // جدول التصنيفات
  categories: defineTable({
    name: v.string(),
    nameEn: v.string(),
    icon: v.optional(v.string()),
    isActive: v.boolean(),
  }).index("by_active", ["isActive"]),

  // جدول المكاتب العقارية
  offices: defineTable({
    userId: v.id("users"),
    name: v.string(),
    licenseNumber: v.string(),
    phone: v.string(),
    email: v.string(),
    address: v.string(),
    city: v.string(),
    logo: v.optional(v.id("_storage")),
    isVerified: v.boolean(),
    isActive: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_verified", ["isVerified"])
    .index("by_active", ["isActive"]),

  // جدول العقارات
  properties: defineTable({
    title: v.string(),
    description: v.string(),
    categoryId: v.id("categories"),
    cityId: v.id("cities"),
    price: v.number(),
    area: v.number(), // بالمتر المربع
    bedrooms: v.number(),
    bathrooms: v.number(),
    address: v.string(),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
    status: v.string(), // للبيع، للإيجار، مباع
    features: v.array(v.string()), // مسبح، حديقة، موقف سيارات، إلخ
    images: v.array(v.id("_storage")),
    image360Url: v.optional(v.string()), // رابط الجولة 360
    officeId: v.id("offices"), // المكتب العقاري المالك
    views: v.number(),
    featured: v.boolean(),
    isActive: v.boolean(),
  })
    .index("by_office", ["officeId"])
    .index("by_status", ["status"])
    .index("by_category", ["categoryId"])
    .index("by_city", ["cityId"])
    .index("by_featured", ["featured"])
    .index("by_active", ["isActive"]),

  // جدول الاستفسارات
  inquiries: defineTable({
    propertyId: v.id("properties"),
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    message: v.string(),
    status: v.string(), // جديد، تم الرد، مغلق
  })
    .index("by_property", ["propertyId"])
    .index("by_status", ["status"]),

  // جدول التقييمات والمراجعات
  reviews: defineTable({
    propertyId: v.id("properties"),
    userId: v.optional(v.id("users")),
    userName: v.string(),
    rating: v.number(), // من 1 إلى 5
    comment: v.string(),
    isApproved: v.boolean(),
  })
    .index("by_property", ["propertyId"])
    .index("by_approved", ["isApproved"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
