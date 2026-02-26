import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { X, Home, Maximize, Bed, Bath, MapPin, DollarSign, Star, TrendingUp, TrendingDown } from "lucide-react";
import { Id } from "../../convex/_generated/dataModel";

interface ComparePropertiesProps {
  propertyIds: Id<"properties">[];
  onRemove: (id: Id<"properties">) => void;
  onClose: () => void;
}

export default function CompareProperties({ propertyIds, onRemove, onClose }: ComparePropertiesProps) {
  const properties = propertyIds.map((id) => useQuery(api.properties.get, { id }));
  const categories = propertyIds.map((id) => {
    const property = useQuery(api.properties.get, { id });
    return property?.categoryId ? useQuery(api.categories.get, { id: property.categoryId }) : null;
  });
  const cities = propertyIds.map((id) => {
    const property = useQuery(api.properties.get, { id });
    return property?.cityId ? useQuery(api.cities.get, { id: property.cityId }) : null;
  });
  const ratings = propertyIds.map((id) => useQuery(api.reviews.getAverageRating, { propertyId: id }));

  // حساب أفضل قيمة لكل معيار
  const getBestValue = (field: "price" | "area" | "bedrooms" | "bathrooms") => {
    const values = properties
      .filter((p) => p !== undefined && p !== null)
      .map((p) => p![field] as number);
    
    if (field === "price") {
      return Math.min(...values); // أقل سعر هو الأفضل
    }
    return Math.max(...values); // أكبر قيمة هي الأفضل للمساحة والغرف
  };

  const isHighlighted = (propertyIndex: number, field: "price" | "area" | "bedrooms" | "bathrooms") => {
    const property = properties[propertyIndex];
    if (!property) return false;
    
    const bestValue = getBestValue(field);
    return property[field] === bestValue;
  };

  if (propertyIds.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <Home className="w-24 h-24 mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">لا توجد عقارات للمقارنة</h2>
            <p className="text-gray-600 mb-6">أضف عقارات من صفحة العقارات لبدء المقارنة</p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              العودة للعقارات
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 text-start mb-2">
              مقارنة العقارات ({propertyIds.length})
            </h1>
            <p className="text-gray-600 text-start">
              قارن بين العقارات لاختيار الأنسب لك
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all"
          >
            <X className="w-5 h-5" />
            إغلاق
          </button>
        </div>

        {/* مؤشر الأفضلية */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl p-6 mb-8 shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <Star className="w-6 h-6 fill-white" />
            <h3 className="text-xl font-bold">مؤشر الأفضلية</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm">أقل سعر</span>
              </div>
              <p className="text-2xl font-bold">
                {getBestValue("price").toLocaleString("ar-SA")} ريال
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">أكبر مساحة</span>
              </div>
              <p className="text-2xl font-bold">{getBestValue("area")} م²</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Bed className="w-4 h-4" />
                <span className="text-sm">أكثر غرف نوم</span>
              </div>
              <p className="text-2xl font-bold">{getBestValue("bedrooms")}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Bath className="w-4 h-4" />
                <span className="text-sm">أكثر حمامات</span>
              </div>
              <p className="text-2xl font-bold">{getBestValue("bathrooms")}</p>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-start font-semibold sticky right-0 bg-gradient-to-r from-emerald-500 to-teal-600 z-10">
                    المعلومات
                  </th>
                  {properties.map((property, index) => (
                    <th key={propertyIds[index]} className="px-6 py-4 text-center font-semibold min-w-[280px]">
                      <div className="flex items-center justify-between">
                        <span>عقار {index + 1}</span>
                        <button
                          onClick={() => onRemove(propertyIds[index])}
                          className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {/* الصورة */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    الصورة
                  </td>
                  {properties.map((property, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4">
                      {property && property.imageUrls && property.imageUrls.length > 0 ? (
                        <img
                          src={property.imageUrls[0] || ""}
                          alt={property.title}
                          className="w-full h-48 object-cover rounded-lg shadow-md hover:shadow-xl transition-shadow"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                          <Home className="w-12 h-12 text-gray-400" />
                        </div>
                      )}
                    </td>
                  ))}
                </tr>

                {/* العنوان */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    العنوان
                  </td>
                  {properties.map((property, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      <span className="font-semibold text-gray-900 text-lg">
                        {property?.title || "..."}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* السعر */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-emerald-600" />
                      السعر
                    </div>
                  </td>
                  {properties.map((property, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      <div className={`inline-block ${isHighlighted(index, "price") ? "bg-emerald-100 rounded-lg px-4 py-2" : ""}`}>
                        <span className={`text-2xl font-bold ${isHighlighted(index, "price") ? "text-emerald-700" : "text-gray-900"}`}>
                          {property?.price.toLocaleString("ar-SA")} ريال
                        </span>
                        {isHighlighted(index, "price") && (
                          <div className="text-xs text-emerald-600 mt-1 font-semibold">
                            ⭐ أفضل سعر
                          </div>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* المساحة */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    <div className="flex items-center gap-2">
                      <Maximize className="w-5 h-5 text-blue-600" />
                      المساحة
                    </div>
                  </td>
                  {properties.map((property, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      <div className={`inline-block ${isHighlighted(index, "area") ? "bg-blue-100 rounded-lg px-4 py-2" : ""}`}>
                        <span className={`text-lg font-semibold ${isHighlighted(index, "area") ? "text-blue-700" : "text-gray-900"}`}>
                          {property?.area} م²
                        </span>
                        {isHighlighted(index, "area") && (
                          <div className="text-xs text-blue-600 mt-1 font-semibold">
                            ⭐ أكبر مساحة
                          </div>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* غرف النوم */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    <div className="flex items-center gap-2">
                      <Bed className="w-5 h-5 text-purple-600" />
                      غرف النوم
                    </div>
                  </td>
                  {properties.map((property, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      <div className={`inline-block ${isHighlighted(index, "bedrooms") ? "bg-purple-100 rounded-lg px-4 py-2" : ""}`}>
                        <span className={`text-lg font-semibold ${isHighlighted(index, "bedrooms") ? "text-purple-700" : "text-gray-900"}`}>
                          {property?.bedrooms}
                        </span>
                        {isHighlighted(index, "bedrooms") && (
                          <div className="text-xs text-purple-600 mt-1 font-semibold">
                            ⭐ الأكثر
                          </div>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* دورات المياه */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    <div className="flex items-center gap-2">
                      <Bath className="w-5 h-5 text-cyan-600" />
                      دورات المياه
                    </div>
                  </td>
                  {properties.map((property, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      <div className={`inline-block ${isHighlighted(index, "bathrooms") ? "bg-cyan-100 rounded-lg px-4 py-2" : ""}`}>
                        <span className={`text-lg font-semibold ${isHighlighted(index, "bathrooms") ? "text-cyan-700" : "text-gray-900"}`}>
                          {property?.bathrooms}
                        </span>
                        {isHighlighted(index, "bathrooms") && (
                          <div className="text-xs text-cyan-600 mt-1 font-semibold">
                            ⭐ الأكثر
                          </div>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* التقييم */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                      التقييم
                    </div>
                  </td>
                  {ratings.map((rating, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      {rating && rating.count > 0 ? (
                        <div>
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                            <span className="text-lg font-bold text-gray-900">
                              {rating.average}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500">
                            ({rating.count} تقييم)
                          </span>
                        </div>
                      ) : (
                        <span className="text-gray-400">لا توجد تقييمات</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* النوع */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    النوع
                  </td>
                  {categories.map((category, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                        {category?.name || "..."}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* المدينة */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-red-600" />
                      المدينة
                    </div>
                  </td>
                  {cities.map((city, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      <span className="text-gray-900 font-medium">{city?.name || "..."}</span>
                    </td>
                  ))}
                </tr>

                {/* الحالة */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start sticky right-0 bg-white">
                    الحالة
                  </td>
                  {properties.map((property, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4 text-center">
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${property?.status === "للبيع" ? "bg-blue-100 text-blue-700" : property?.status === "للإيجار" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                        {property?.status || "..."}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* المميزات */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold text-gray-700 text-start align-top sticky right-0 bg-white">
                    المميزات
                  </td>
                  {properties.map((property, index) => (
                    <td key={propertyIds[index]} className="px-6 py-4">
                      <div className="flex flex-wrap gap-2 justify-center">
                        {property?.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ملخص المقارنة */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 text-start">
            ملخص المقارنة
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-50 rounded-lg p-4">
              <h4 className="font-semibold text-emerald-700 mb-2 text-start">
                💰 أفضل قيمة مقابل السعر
              </h4>
              <p className="text-sm text-gray-600 text-start">
                العقار بأقل سعر: {getBestValue("price").toLocaleString("ar-SA")} ريال
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-700 mb-2 text-start">
                📏 أكبر مساحة
              </h4>
              <p className="text-sm text-gray-600 text-start">
                المساحة الأكبر: {getBestValue("area")} متر مربع
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <h4 className="font-semibold text-purple-700 mb-2 text-start">
                🛏️ الأكثر غرفاً
              </h4>
              <p className="text-sm text-gray-600 text-start">
                عدد غرف النوم: {getBestValue("bedrooms")} غرفة
              </p>
            </div>
            <div className="bg-cyan-50 rounded-lg p-4">
              <h4 className="font-semibold text-cyan-700 mb-2 text-start">
                🚿 الأكثر حمامات
              </h4>
              <p className="text-sm text-gray-600 text-start">
                عدد الحمامات: {getBestValue("bathrooms")} حمام
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
