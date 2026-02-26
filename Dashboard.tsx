import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { MessageSquare, Mail, Phone, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Id } from "../../../convex/_generated/dataModel";

export default function InquiriesManager() {
  const inquiries = useQuery(api.inquiries.listByOffice);
  const updateStatus = useMutation(api.inquiries.updateStatus);
  const removeInquiry = useMutation(api.inquiries.remove);

  const handleStatusChange = async (id: Id<"inquiries">, status: string) => {
    try {
      await updateStatus({ id, status });
      toast.success("تم تحديث الحالة");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "حدث خطأ");
    }
  };

  const handleDelete = async (id: Id<"inquiries">) => {
    if (confirm("هل أنت متأكد من حذف هذا الاستفسار؟")) {
      try {
        await removeInquiry({ id });
        toast.success("تم حذف الاستفسار");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "حدث خطأ");
      }
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 text-start">الاستفسارات</h2>
        <p className="text-gray-600 text-start mt-1">
          جميع الاستفسارات الواردة من الزوار
        </p>
      </div>

      <div className="space-y-4">
        {inquiries?.map((inquiry) => (
          <div
            key={inquiry._id}
            className="bg-gradient-to-b from-white to-gray-50 rounded-xl p-6 border-2 border-gray-200 hover:border-emerald-300 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-start">{inquiry.name}</h3>
                  <p className="text-sm text-gray-600 text-start">
                    {new Date(inquiry._creationTime).toLocaleDateString("ar-SA")}
                  </p>
                </div>
              </div>
              <select
                value={inquiry.status}
                onChange={(e) => handleStatusChange(inquiry._id, e.target.value)}
                className="px-3 py-1 rounded-lg border-2 border-gray-200 text-sm font-medium"
              >
                <option value="جديد">جديد</option>
                <option value="تم الرد">تم الرد</option>
                <option value="مغلق">مغلق</option>
              </select>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{inquiry.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{inquiry.phone}</span>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg p-4 mb-4">
              <p className="text-gray-700 text-start">{inquiry.message}</p>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => handleDelete(inquiry._id)}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <Trash2 className="w-4 h-4" />
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>

      {inquiries?.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">لا توجد استفسارات</p>
        </div>
      )}
    </div>
  );
}
