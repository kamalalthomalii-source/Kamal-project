import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Home, MapPin, DollarSign, Maximize } from "lucide-react";

export default function PropertiesManager() {
  const properties = useQuery(api.properties.list, {});
  const cities = useQuery(api.cities.list);
  const categories = useQuery(api.categories.list);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 text-start">جميع العقارات</h2>
        <p className="text-gray-600 text-start mt-1">
          عرض ومراجعة جميع العقارات المضافة
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties?.map((property) => {
          const city = cities?.find((c) => c._id === property.cityId);
          const category = categories?.find((c) => c._id === property.categoryId);

          return (
            <div
              key={property._id}
              className="bg-white rounded-xl overflow-hidden border-2 border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all"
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
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-start">{property.title}</h3>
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
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>🛏️ {property.bedrooms}</span>
                  <span>🚿 {property.bathrooms}</span>
                  <span>👁️ {property.views}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {properties?.length === 0 && (
        <div className="text-center py-12">
          <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">لا توجد عقارات</p>
        </div>
      )}
    </div>
  );
}
