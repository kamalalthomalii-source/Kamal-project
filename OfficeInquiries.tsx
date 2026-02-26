import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Toaster } from "sonner";
import { Home, Building2, Search, Menu, X, Shield, LogIn, GitCompare } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PropertyList from "./components/PropertyList";
import PropertyDetails from "./components/PropertyDetails";
import Dashboard from "./components/Dashboard";
import OfficeDashboard from "./components/office/OfficeDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import Hero from "./components/Hero";
import CompareProperties from "./components/CompareProperties";
import { SignOutButton } from "./SignOutButton";
import { SignInForm } from "./SignInForm";
import { Id } from "../convex/_generated/dataModel";

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "properties" | "dashboard" | "office" | "admin" | "details" | "login" | "compare">("home");
  const [selectedPropertyId, setSelectedPropertyId] = useState<Id<"properties"> | null>(null);
  const [compareList, setCompareList] = useState<Id<"properties">[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const loggedInUser = useQuery(api.auth.loggedInUser);

  const handlePropertyClick = (id: Id<"properties">) => {
    setSelectedPropertyId(id);
    setCurrentView("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToList = () => {
    setCurrentView("properties");
    setSelectedPropertyId(null);
  };

  const handleAddToCompare = (id: Id<"properties">) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter((item) => item !== id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, id]);
    }
  };

  const handleRemoveFromCompare = (id: Id<"properties">) => {
    setCompareList(compareList.filter((item) => item !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50" dir="rtl" lang="ar">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setCurrentView("home")}
            >
              <img 
                src="https://polished-pony-114.convex.cloud/api/storage/f5b12a9f-fa47-4890-821a-74b0bd509d96" 
                alt="عين العقار" 
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent leading-tight">
                  عين العقار
                </span>
                <span className="text-xs text-gray-500 leading-tight">عينك اللي ما تخونك</span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-4">
              <button
                onClick={() => setCurrentView("home")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  currentView === "home"
                    ? "bg-emerald-100 text-emerald-700 font-semibold"
                    : "text-gray-600 hover:text-emerald-600 hover:bg-emerald-50"
                }`}
              >
                <Home className="w-4 h-4" />
                الرئيسية
              </button>
              <button
                onClick={() => setCurrentView("properties")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  currentView === "properties"
                    ? "bg-emerald-100 text-emerald-700 font-semibold"
                    : "text-gray-600 hover:text-emerald-600 hover:bg-emerald-50"
                }`}
              >
                <Search className="w-4 h-4" />
                العقارات
              </button>
              {compareList.length > 0 && (
                <button
                  onClick={() => setCurrentView("compare")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all relative ${
                    currentView === "compare"
                      ? "bg-emerald-100 text-emerald-700 font-semibold"
                      : "text-gray-600 hover:text-emerald-600 hover:bg-emerald-50"
                  }`}
                >
                  <GitCompare className="w-4 h-4" />
                  المقارنة
                  <span className="absolute -top-1 -left-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {compareList.length}
                  </span>
                </button>
              )}
              {loggedInUser && (
                <>
                  <button
                    onClick={() => setCurrentView("office")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      currentView === "office"
                        ? "bg-emerald-100 text-emerald-700 font-semibold"
                        : "text-gray-600 hover:text-emerald-600 hover:bg-emerald-50"
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    مكتبي
                  </button>
                  <button
                    onClick={() => setCurrentView("admin")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      currentView === "admin"
                        ? "bg-emerald-100 text-emerald-700 font-semibold"
                        : "text-gray-600 hover:text-emerald-600 hover:bg-emerald-50"
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    الإدارة
                  </button>
                </>
              )}
            </nav>

            {/* Auth Button */}
            <div className="hidden md:block">
              {loggedInUser ? (
                <SignOutButton />
              ) : (
                <button
                  onClick={() => setCurrentView("login")}
                  className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  تسجيل الدخول
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-emerald-50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-emerald-100 py-4"
              >
                <nav className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setCurrentView("home");
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-3 rounded-lg text-start hover:bg-emerald-50 transition-colors"
                  >
                    <Home className="w-4 h-4" />
                    الرئيسية
                  </button>
                  <button
                    onClick={() => {
                      setCurrentView("properties");
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 px-4 py-3 rounded-lg text-start hover:bg-emerald-50 transition-colors"
                  >
                    <Search className="w-4 h-4" />
                    العقارات
                  </button>
                  {compareList.length > 0 && (
                    <button
                      onClick={() => {
                        setCurrentView("compare");
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-2 px-4 py-3 rounded-lg text-start hover:bg-emerald-50 transition-colors relative"
                    >
                      <GitCompare className="w-4 h-4" />
                      المقارنة
                      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                        {compareList.length}
                      </span>
                    </button>
                  )}
                  {loggedInUser && (
                    <>
                      <button
                        onClick={() => {
                          setCurrentView("office");
                          setMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-2 px-4 py-3 rounded-lg text-start hover:bg-emerald-50 transition-colors"
                      >
                        <Building2 className="w-4 h-4" />
                        مكتبي
                      </button>
                      <button
                        onClick={() => {
                          setCurrentView("admin");
                          setMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-2 px-4 py-3 rounded-lg text-start hover:bg-emerald-50 transition-colors"
                      >
                        <Shield className="w-4 h-4" />
                        الإدارة
                      </button>
                    </>
                  )}
                  <div className="px-4 py-2">
                    {loggedInUser ? (
                      <SignOutButton />
                    ) : (
                      <button
                        onClick={() => {
                          setCurrentView("login");
                          setMobileMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                      >
                        <LogIn className="w-4 h-4" />
                        تسجيل الدخول
                      </button>
                    )}
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-4rem)]">
        <AnimatePresence mode="wait">
          {currentView === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onExplore={() => setCurrentView("properties")} />
            </motion.div>
          )}
          {currentView === "properties" && (
            <motion.div
              key="properties"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PropertyList 
                onPropertyClick={handlePropertyClick}
                compareList={compareList}
                onAddToCompare={handleAddToCompare}
              />
            </motion.div>
          )}
          {currentView === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Dashboard />
            </motion.div>
          )}
          {currentView === "office" && (
            <motion.div
              key="office"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <OfficeDashboard />
            </motion.div>
          )}
          {currentView === "admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AdminDashboard />
            </motion.div>
          )}
          {currentView === "details" && selectedPropertyId && (
            <motion.div
              key="details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PropertyDetails propertyId={selectedPropertyId} onBack={handleBackToList} />
            </motion.div>
          )}
          {currentView === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12"
            >
              <SignInForm />
            </motion.div>
          )}
          {currentView === "compare" && (
            <motion.div
              key="compare"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CompareProperties
                propertyIds={compareList}
                onRemove={handleRemoveFromCompare}
                onClose={() => setCurrentView("properties")}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/f5b12a9f-fa47-4890-821a-74b0bd509d96" 
                  alt="عين العقار" 
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex flex-col">
                  <span className="text-xl font-bold">عين العقار</span>
                  <span className="text-xs text-gray-500">عينك اللي ما تخونك</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                منصة عقارية تفاعلية لعرض العقارات بجولات 360° واقعية
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">روابط سريعة</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">الرئيسية</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">العقارات</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">من نحن</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">اتصل بنا</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">أنواع العقارات</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">شقق</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">فلل</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">مكاتب</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">أراضي</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">تواصل معنا</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  جدة - المملكة العربية السعودية
                </li>
                <li>info@ainaleqar.com</li>
                <li dir="ltr" className="text-right">+966 54 968 0430</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 عين العقار. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>

      <Toaster position="top-center" />
    </div>
  );
}
