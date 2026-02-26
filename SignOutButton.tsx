import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Building2, Check, X } from "lucide-react";
import { toast } from "sonner";
import type { Id } from "../../../convex/_generated/dataModel";

export default function OfficesManager() {
  const offices = useQuery(api.offices.listAll);
  const updateOffice = useMutation(api.offices.update);

  const handleToggleVerified = async (id: Id<"offices">, currentStatus: boolean) => {
    try {
      await updateOffice({ id, isVerified: !currentStatus });
      toast.success(currentStatus ? "تم إلغاء التوثيق" : "تم توثيق المكتب بنجاح");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "حدث خطأ");
    }
  };

  const handleToggleActive = async (id: Id<"offices">, currentStatus: boolean) => {
    try {
      await updateOffice({ id, isActive: !currentStatus });
      toast.success(currentStatus ? "تم تعطيل المكتب" : "تم تفعيل المكتب");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "حدث خطأ");
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 text-start">إدارة المكاتب العقارية</h2>
        <p className="text-gray-600 text-start mt-1">
          مراجعة وتوثيق المكاتب العقارية المسجلة
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offices?.map((office) => (
          <div
            key={office._id}
            className="bg-gradient-to-b from-white to-gray-50 rounded-xl p-6 border-2 border-gray-200 hover:border-emerald-300 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {office.logoUrl ? (
                  <img
                    src={office.logoUrl}
                    alt={office.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-gray-900 text-start">{office.name}</h3>
                  <p className="text-sm text-gray-600 text-start">{office.licenseNumber}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <p className="text-sm text-gray-600 text-start">
                <span className="font-medium">المدينة:</span> {office.city}
              </p>
              <p className="text-sm text-gray-600 text-start">
                <span className="font-medium">الهاتف:</span> {office.phone}
              </p>
              <p className="text-sm text-gray-600 text-start">
                <span className="font-medium">البريد:</span> {office.email}
              </p>
            </div>

            <div className="flex gap-2 mb-4">
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full ${
                  office.isVerified
                    ? "bg-blue-100 text-blue-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {office.isVerified ? "موثق ✓" : "غير موثق"}
              </span>
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full ${
                  office.isActive
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {office.isActive ? "نشط" : "معطل"}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleToggleVerified(office._id, office.isVerified)}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                  office.isVerified
                    ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {office.isVerified ? "إلغاء التوثيق" : "توثيق"}
              </button>
              <button
                onClick={() => handleToggleActive(office._id, office.isActive)}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                  office.isActive
                    ? "bg-red-100 text-red-700 hover:bg-red-200"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                {office.isActive ? "تعطيل" : "تفعيل"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {offices?.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">لا توجد مكاتب عقارية مسجلة</p>
        </div>
      )}
    </div>
  );
}
