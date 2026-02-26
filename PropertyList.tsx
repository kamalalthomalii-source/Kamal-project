import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";
import type { Id } from "../../../convex/_generated/dataModel";

export default function AddPropertyForm() {
  const cities = useQuery(api.cities.list);
  const categories = useQuery(api.categories.list);
  const createProperty = useMutation(api.properties.create);
  const generateUploadUrl = useMutation(api.properties.generateUploadUrl);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    categoryId: "" as Id<"categories"> | "",
    cityId: "" as Id<"cities"> | "",
    price: 0,
    area: 0,
    bedrooms: 0,
    bathrooms: 0,
    address: "",
    status: "للبيع",
    features: [] as string[],
    image360Url: "",
    featured: false,
  });

  const [uploadedImages, setUploadedImages] = useState<Id<"_storage">[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const uploadUrl = await generateUploadUrl();
        const result = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": file.type },
          body: file,
        });
        const { storageId } = await result.json();
        setUploadedImages((prev) => [...prev, storageId]);
      }
      toast.success("تم رفع الصور بنجاح");
    } catch (error) {
      toast.error("فشل رفع الصور");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.categoryId || !formData.cityId) {
      toast.error("يرجى اختيار المدينة والتصنيف");
      return;
    }

    if (uploadedImages.length === 0) {
      toast.error("يرجى رفع صورة واحدة على الأقل");
      return;
    }

    try {
      await createProperty({
        ...formData,
        categoryId: formData.categoryId as Id<"categories">,
        cityId: formData.cityId as Id<"cities">,
        images: uploadedImages,
      });
      toast.success("تم إضافة العقار بنجاح");
      // Reset form
      setFormData({
        title: "",
        description: "",
        categoryId: "",
        cityId: "",
        price: 0,
        area: 0,
        bedrooms: 0,
        bathrooms: 0,
        address: "",
        status: "للبيع",
        features: [],
        image360Url: "",
        featured: false,
      });
      setUploadedImages([]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "حدث خطأ");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-start">إضافة عقار جديد</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* معلومات أساسية */}
        <div className="bg-emerald-50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-start">المعلومات الأساسية</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                عنوان العقار
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                الوصف
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                التصنيف
              </label>
              <select
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value as Id<"categories"> })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              >
                <option value="">اختر التصنيف</option>
                {categories?.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                المدينة
              </label>
              <select
                value={formData.cityId}
                onChange={(e) => setFormData({ ...formData, cityId: e.target.value as Id<"cities"> })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              >
                <option value="">اختر المدينة</option>
                {cities?.map((city) => (
                  <option key={city._id} value={city._id}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* التفاصيل */}
        <div className="bg-emerald-50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-start">التفاصيل</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                السعر (ريال)
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                المساحة (م²)
              </label>
              <input
                type="number"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: Number(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                عدد الغرف
              </label>
              <input
                type="number"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: Number(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                عدد الحمامات
              </label>
              <input
                type="number"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: Number(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                العنوان
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                الحالة
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
              >
                <option value="للبيع">للبيع</option>
                <option value="للإيجار">للإيجار</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                رابط الجولة 360° (اختياري)
              </label>
              <input
                type="url"
                value={formData.image360Url}
                onChange={(e) => setFormData({ ...formData, image360Url: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        {/* الصور */}
        <div className="bg-emerald-50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-start">الصور</h3>
          <div className="mb-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-dashed border-gray-300 rounded-lg hover:border-emerald-500 transition-all"
            >
              <Upload className="w-5 h-5" />
              {uploading ? "جاري الرفع..." : "رفع الصور"}
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {uploadedImages.map((imageId, index) => (
              <div key={index} className="relative">
                <div className="aspect-square bg-gray-200 rounded-lg"></div>
                <button
                  type="button"
                  onClick={() => setUploadedImages(uploadedImages.filter((_, i) => i !== index))}
                  className="absolute top-2 left-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-xl hover:shadow-xl transition-all"
        >
          إضافة العقار
        </button>
      </form>
    </div>
  );
}
