import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Edit, Trash2, Eye, MapPin, DollarSign, Maximize, Home } from "lucide-react";
import { toast } from "sonner";
import type { Id } from "../../../convex/_generated/dataModel";

export default function OfficeProperties() {
  const properties = useQuery(api.properties.listByOffice);
  const removeProperty = useMutation(api.properties.remove);
  const cities = useQuery(api.cities.list);
  const categories = useQuery(api.categories.list);

  const handleDelete = async (id: Id<"properties">) => {
    if (confirm("هل أنت متأكد من حذف هذا العقار؟")) {
      try {
        await removeProperty({ id });
        toast.success("تم حذف العقار بنجاح");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "حدث خطأ");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-start">عقاراتي</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties?.map((property) => {
          const city = cities?.find((c) => c._id === property.cityId);
          const category = categories?.find((c) => c._id === property.categoryId);

          return (
            <div
              key={property._id}
              className="bg-gradient-to-b from-white to-gray-50 rounded-xl overflow-hidden border-2 border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all"
            >
              {property.imageUrls && property.imageUrls[0] && (
                <img
                  src={property.imageUrls[0] || ""}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
                    {category?.name}
                  </span>
                  {property.featured && (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                      مميز ⭐
                    </span>
                  )}
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      property.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {property.isActive ? "نشط" : "معطل"}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-start line-clamp-1">
                  {property.title}
                </h3>
                <div className="space-y-1 mb-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{city?.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span>{property.price.toLocaleString()} ريال</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Maximize className="w-4 h-4" />
                    <span>{property.area} م²</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <span>🛏️ {property.bedrooms}</span>
                  <span>🚿 {property.bathrooms}</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {property.views}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-all font-medium">
                    <Edit className="w-4 h-4 inline me-1" />
                    تعديل
                  </button>
                  <button
                    onClick={() => handleDelete(property._id)}
                    className="flex-1 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-all font-medium"
                  >
                    <Trash2 className="w-4 h-4 inline me-1" />
                    حذف
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {properties?.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Home className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">لا توجد عقارات</h3>
          <p className="text-gray-600 mb-6">ابدأ بإضافة أول عقار لك</p>
        </div>
      )}
    </div>
  );
}
