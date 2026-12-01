import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import { useScrollProgress } from "../hooks/useScrollProgress";

export default function MainLayout({ children }) {
  const scrollProgress = useScrollProgress();

  return (
    <div className="relative flex min-h-screen flex-col bg-[#090909] text-[#E8E2D6] selection:bg-[#A31320] selection:text-[#E8E2D6] overflow-x-hidden">
      {/* Global Paper & Film Grain Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-50 realm-grain opacity-45 mix-blend-overlay"
        aria-hidden="true"
      />

      {/* Custom Crimson Cursor (Desktop) */}
      <CustomCursor />

      {/* Crimson Scroll Progress Blade */}
      <div
        className="fixed top-0 left-0 z-[60] h-[2px] bg-[#A31320] shadow-[0_0_12px_#A31320] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Floating Sigil Navbar */}
      <Navbar />

      {/* Main Content Area:
          - pt-24 md:pt-28 memberi jarak aman di bawah fixed Navbar
          - Pembungkus kontainer menjaga margin kiri-kanan global agar teks tidak mentok ke pinggir layar */}
      <main className="relative z-10 flex-1 w-full pt-24 md:pt-28">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
          {children}
        </div>
      </main>

      {/* Dark Realm Footer */}
      <Footer />
    </div>
  );
}