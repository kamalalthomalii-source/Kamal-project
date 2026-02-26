import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState } from "react";
import { Plus, Edit, Trash2, MapPin } from "lucide-react";
import { toast } from "sonner";
import type { Id } from "../../../convex/_generated/dataModel";

export default function CitiesManager() {
  const cities = useQuery(api.cities.listAll);
  const createCity = useMutation(api.cities.create);
  const updateCity = useMutation(api.cities.update);
  const removeCity = useMutation(api.cities.remove);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<Id<"cities"> | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    nameEn: "",
    region: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateCity({ id: editingId, ...formData });
        toast.success("تم تحديث المدينة بنجاح");
      } else {
        await createCity(formData);
        toast.success("تم إضافة المدينة بنجاح");
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({ name: "", nameEn: "", region: "" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "حدث خطأ");
    }
  };

  const handleEdit = (city: any) => {
    setEditingId(city._id);
    setFormData({
      name: city.name,
      nameEn: city.nameEn,
      region: city.region,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: Id<"cities">) => {
    if (confirm("هل أنت متأكد من حذف هذه المدينة؟")) {
      try {
        await removeCity({ id });
        toast.success("تم حذف المدينة بنجاح");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "حدث خطأ");
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 text-start">إدارة المدن</h2>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
            setFormData({ name: "", nameEn: "", region: "" });
          }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          إضافة مدينة
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-emerald-50 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 text-start">
            {editingId ? "تعديل المدينة" : "إضافة مدينة جديدة"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                اسم المدينة (عربي)
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                اسم المدينة (English)
              </label>
              <input
                type="text"
                value={formData.nameEn}
                onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                المنطقة
              </label>
              <select
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              >
                <option value="">اختر المنطقة</option>
                <option value="الوسطى">الوسطى</option>
                <option value="الغربية">الغربية</option>
                <option value="الشرقية">الشرقية</option>
                <option value="الشمالية">الشمالية</option>
                <option value="الجنوبية">الجنوبية</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all"
            >
              {editingId ? "تحديث" : "إضافة"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full">
          <thead className="bg-gradient-to-b from-gray-50 to-gray-100">
            <tr>
              <th className="px-6 py-3 text-start text-xs font-semibold text-gray-700 uppercase">
                اسم المدينة
              </th>
              <th className="px-6 py-3 text-start text-xs font-semibold text-gray-700 uppercase">
                الاسم بالإنجليزية
              </th>
              <th className="px-6 py-3 text-start text-xs font-semibold text-gray-700 uppercase">
                المنطقة
              </th>
              <th className="px-6 py-3 text-start text-xs font-semibold text-gray-700 uppercase">
                الحالة
              </th>
              <th className="px-6 py-3 text-end text-xs font-semibold text-gray-700 uppercase">
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {cities?.map((city) => (
              <tr key={city._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900 text-start">{city.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600 text-start">{city.nameEn}</td>
                <td className="px-6 py-4 text-sm text-gray-600 text-start">{city.region}</td>
                <td className="px-6 py-4 text-sm text-start">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      city.isActive
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {city.isActive ? "نشط" : "غير نشط"}
                  </span>
                </td>
                <td className="px-6 py-4 text-end text-sm">
                  <button
                    onClick={() => handleEdit(city)}
                    className="text-blue-600 hover:text-blue-800 font-medium me-4"
                  >
                    <Edit className="w-4 h-4 inline" />
                  </button>
                  <button
                    onClick={() => handleDelete(city._id)}
                    className="text-red-600 hover:text-red-800 font-medium"
                  >
                    <Trash2 className="w-4 h-4 inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
