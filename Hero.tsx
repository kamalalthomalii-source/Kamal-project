import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState } from "react";
import { Home, MessageSquare, Settings, Plus } from "lucide-react";
import OfficeProperties from "./OfficeProperties";
import OfficeInquiries from "./OfficeInquiries";
import OfficeSettings from "./OfficeSettings";
import AddPropertyForm from "./AddPropertyForm";

export default function OfficeDashboard() {
  const office = useQuery(api.offices.getMine);
  const [activeTab, setActiveTab] = useState<"properties" | "inquiries" | "settings" | "add">("properties");

  if (!office) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            مرحباً بك في عين العقار
          </h2>
          <p className="text-gray-600 mb-6">
            يجب إنشاء مكتب عقاري أولاً للبدء
          </p>
          <button
            onClick={() => setActiveTab("settings")}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            إنشاء مكتب عقاري
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "properties" as const, label: "عقاراتي", icon: Home },
    { id: "add" as const, label: "إضافة عقار", icon: Plus },
    { id: "inquiries" as const, label: "الاستفسارات", icon: MessageSquare },
    { id: "settings" as const, label: "الإعدادات", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            {office.logoUrl && (
              <img
                src={office.logoUrl}
                alt={office.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 text-start">
                {office.name}
              </h1>
              <div className="flex gap-2 mt-1">
                {office.isVerified && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                    موثق ✓
                  </span>
                )}
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full">
                  {office.city}
                </span>
              </div>
            </div>
          </div>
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
          {activeTab === "properties" && <OfficeProperties />}
          {activeTab === "add" && <AddPropertyForm />}
          {activeTab === "inquiries" && <OfficeInquiries />}
          {activeTab === "settings" && <OfficeSettings office={office} />}
        </div>
      </div>
    </div>
  );
}
