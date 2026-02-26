import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState, useRef } from "react";
import { Building2, Upload } from "lucide-react";
import { toast } from "sonner";

interface OfficeSettingsProps {
  office: any;
}

export default function OfficeSettings({ office }: OfficeSettingsProps) {
  const updateOffice = useMutation(api.offices.update);
  const createOffice = useMutation(api.offices.create);
  const generateUploadUrl = useMutation(api.offices.generateUploadUrl);

  const [formData, setFormData] = useState({
    name: office?.name || "",
    licenseNumber: office?.licenseNumber || "",
    phone: office?.phone || "",
    email: office?.email || "",
    address: office?.address || "",
    city: office?.city || "",
  });

  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const uploadUrl = await generateUploadUrl();
      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      const { storageId } = await result.json();
      
      if (office) {
        await updateOffice({ id: office._id, logo: storageId });
      }
      toast.success("تم رفع الشعار بنجاح");
    } catch (error) {
      toast.error("فشل رفع الشعار");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (office) {
        await updateOffice({ id: office._id, ...formData });
        toast.success("تم تحديث المعلومات بنجاح");
      } else {
        await createOffice(formData);
        toast.success("تم إنشاء المكتب بنجاح");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "حدث خطأ");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-start">
        {office ? "إعدادات المكتب" : "إنشاء مكتب عقاري"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* الشعار */}
        <div className="bg-emerald-50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-start">الشعار</h3>
          <div className="flex items-center gap-6">
            {office?.logoUrl ? (
              <img
                src={office.logoUrl}
                alt={office.name}
                className="w-24 h-24 rounded-xl object-cover"
              />
            ) : (
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-12 h-12 text-white" />
              </div>
            )}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 rounded-lg hover:border-emerald-500 transition-all"
              >
                <Upload className="w-5 h-5" />
                {uploading ? "جاري الرفع..." : "رفع شعار"}
              </button>
            </div>
          </div>
        </div>

        {/* المعلومات */}
        <div className="bg-emerald-50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 text-start">معلومات المكتب</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                اسم المكتب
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
                رقم الترخيص
              </label>
              <input
                type="text"
                value={formData.licenseNumber}
                onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                رقم الهاتف
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-start">
                المدينة
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                required
              />
            </div>
            <div>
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
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-xl hover:shadow-xl transition-all"
        >
          {office ? "حفظ التغييرات" : "إنشاء المكتب"}
        </button>
      </form>
    </div>
  );
}
