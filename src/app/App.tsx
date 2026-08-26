import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LanguageProvider } from "./context/LanguageContext";
import { LanguageModal } from "./components/LanguageModal";
import { ScrollToTop } from "./components/ScrollToTop";

// Pages
import { LandingPage } from "./pages/LandingPage";
import { DirektoriIKM } from "./pages/DirektoriIKM";
import { DetailIKM } from "./pages/DetailIKM";
import { PotensiIndustri } from "./pages/PotensiIndustri";
import { PendampinganIKM } from "./pages/PendampinganIKM";
import { ProgramPembinaan } from "./pages/ProgramPembinaan";
import { TentangKami } from "./pages/TentangKami";
import { Kontak } from "./pages/Kontak";
import { SignUp } from "./pages/SignUp";
import { NotFound } from "./pages/NotFound";
import { LoginIKM } from "./pages/LoginIKM";
import { VerifySuccess } from "./pages/VerifySuccess";
import { TermsOfService } from "./pages/TermsOfService";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { LoginPetugas } from "./pages/LoginPetugas";
import { WaitingVerification } from "./pages/WaitingVerification";

// Routes that should NOT display the Navbar and Footer
const AUTH_ROUTES = ["/sign-in", "/sign-up", "/login-petugas", "/verify-success", "/waiting-verification"];

export default function App() {
  // State to track initial load animation
  const [isLoaded, setIsLoaded] = useState(false);
  const location = useLocation();

  // Check if current route is an auth page
  const isAuthPage = AUTH_ROUTES.includes(location.pathname);

  useEffect(() => {
    // Set loaded state after a brief delay for animation purposes
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageProvider>
      <div
        className={`min-h-screen flex flex-col transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"
          }`}
      >
        <ScrollToTop />
        {!isAuthPage && <Navbar />}
        <main className={`flex-1 ${isAuthPage ? "pt-0" : "pt-0"}`}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/direktori-ikm" element={<DirektoriIKM />} />
            <Route path="/direktori-ikm/:id" element={<DetailIKM />} />
            <Route path="/potensi-industri" element={<PotensiIndustri />} />
            <Route path="/pendampingan-ikm" element={<PendampinganIKM />} />
            <Route path="/program-pembinaan" element={<ProgramPembinaan />} />
            <Route path="/tentang-kami" element={<TentangKami />} />
            <Route path="/kontak" element={<Kontak />} />
            <Route path="/sign-in" element={<LoginIKM />} />
            <Route path="/sign-up" element={<SignUp />} />
            <Route path="/login-petugas" element={<LoginPetugas />} />
            <Route path="/verify-success" element={<VerifySuccess />} />
            <Route path="/waiting-verification" element={<WaitingVerification />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        {!isAuthPage && <Footer />}
        <LanguageModal />
      </div>
    </LanguageProvider>
  );
}