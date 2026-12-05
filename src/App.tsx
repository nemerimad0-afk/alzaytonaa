import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import UserMenu from "./UserMenu";
import AdminDashboard from "./AdminDashboard";

const KALAK_FORM_URL =
  "https://docs.google.com/forms/u/1/d/e/1FAIpQLSdwFm5ngbvzAPtMmIOhKNBMakZa6Du_k80F4KfpuQzNsNfIyQ/viewform";

function KalakRedirect() {
  useEffect(() => {
    window.location.replace(KALAK_FORM_URL);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a120a] text-[#f5f0e6] p-6 text-center" dir="rtl">
      <p className="text-lg mb-3">جاري تحويلك إلى النموذج...</p>
      <a href={KALAK_FORM_URL} className="text-[#d4af37] underline">
        اضغط هنا إذا لم يتم التحويل تلقائياً
      </a>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const normalizedPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();
    if (normalizedPath === "/kalak") {
      window.location.replace(KALAK_FORM_URL);
    }
  }, []);

  return (
    <Routes>
      <Route path="/" element={<UserMenu />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/kalak" element={<KalakRedirect />} />
    </Routes>
  );
}
