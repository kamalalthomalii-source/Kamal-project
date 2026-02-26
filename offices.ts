import { mutation } from "./_generated/server";
import { v } from "convex/values";

// إضافة بيانات تجريبية للمدن والتصنيفات
export const seedData = mutation({
  args: {},
  handler: async (ctx) => {
    // المدن
    const cities = [
      { name: "الرياض", nameEn: "Riyadh", region: "الوسطى", isActive: true },
      { name: "جدة", nameEn: "Jeddah", region: "الغربية", isActive: true },
      { name: "مكة المكرمة", nameEn: "Makkah", region: "الغربية", isActive: true },
      { name: "المدينة المنورة", nameEn: "Madinah", region: "الغربية", isActive: true },
      { name: "الدمام", nameEn: "Dammam", region: "الشرقية", isActive: true },
      { name: "الخبر", nameEn: "Khobar", region: "الشرقية", isActive: true },
      { name: "الطائف", nameEn: "Taif", region: "الغربية", isActive: true },
      { name: "تبوك", nameEn: "Tabuk", region: "الشمالية", isActive: true },
      { name: "أبها", nameEn: "Abha", region: "الجنوبية", isActive: true },
      { name: "الجبيل", nameEn: "Jubail", region: "الشرقية", isActive: true },
    ];

    for (const city of cities) {
      await ctx.db.insert("cities", city);
    }

    // التصنيفات
    const categories = [
      { name: "شقة", nameEn: "Apartment", icon: "🏢", isActive: true },
      { name: "فيلا", nameEn: "Villa", icon: "🏡", isActive: true },
      { name: "دوبلكس", nameEn: "Duplex", icon: "🏘️", isActive: true },
      { name: "مكتب", nameEn: "Office", icon: "🏢", isActive: true },
      { name: "أرض", nameEn: "Land", icon: "🌍", isActive: true },
      { name: "محل تجاري", nameEn: "Shop", icon: "🏪", isActive: true },
      { name: "مستودع", nameEn: "Warehouse", icon: "🏭", isActive: true },
      { name: "عمارة", nameEn: "Building", icon: "🏛️", isActive: true },
    ];

    for (const category of categories) {
      await ctx.db.insert("categories", category);
    }

    return { success: true, message: "تم إضافة البيانات التجريبية بنجاح" };
  },
});
