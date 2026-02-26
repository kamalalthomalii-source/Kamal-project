import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState } from "react";
import { 
  Building2, 
  MapPin, 
  Tag, 
  MessageSquare, 
  Home,
  Plus,
  Edit,
  Trash2,
  Check,
  X
} from "lucide-react";
import { toast } from "sonner";
import CitiesManager from "./CitiesManager";
import CategoriesManager from "./CategoriesManager";
import OfficesManager from "./OfficesManager";
import PropertiesManager from "./PropertiesManager";
import InquiriesManager from "./InquiriesManager";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"properties" | "cities" | "categories" | "offices" | "inquiries">("properties");
  const seedData = useMutation(api.seed.seedData);

  const handleSeedData = async () => {
    try {
      await seedData();
      toast.success("تم إضافة البيانات التجريبية بنجاح! ✅");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "حدث خطأ أثناء إضافة البيانات");
    }
  };

  const tabs = [
    { id: "properties" as const, label: "العقارات", icon: Home },
    { id: "cities" as const, label: "المدن", icon: MapPin },
    { id: "categories" as const, label: "التصنيفات", icon: Tag },
    { id: "offices" as const, label: "المكاتب العقارية", icon: Building2 },
    { id: "inquiries" as const, label: "الاستفسارات", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 text-start mb-2">
              لوحة التحكم الإدارية
            </h1>
            <p className="text-gray-600 text-start">
              إدارة كاملة لمنصة عين العقار
            </p>
          </div>
          <button
            onClick={handleSeedData}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            <Plus className="w-5 h-5" />
            إضافة بيانات تجريبية
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg p-2 mb-6">
          <div className="flex gap-2 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          {activeTab === "properties" && <PropertiesManager />}
          {activeTab === "cities" && <CitiesManager />}
          {activeTab === "categories" && <CategoriesManager />}
          {activeTab === "offices" && <OfficesManager />}
          {activeTab === "inquiries" && <InquiriesManager />}
        </div>
      </div>
    </div>
  );
}
