import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import OrganizationProker from "../components/OrganizationProker";

export default function OrganizationPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl px-6 sm:px-10 md:px-14 pt-28 pb-20 md:pt-32">
        {/* Top Breadcrumb Bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-iron bg-charcoal/50 px-4 py-2.5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-ash"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-bone/80 hover:text-blood transition-colors"
          >
            <ArrowLeft
              size={13}
              className="text-blood transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>RETURN TO REALM</span>
          </Link>

          <span className="text-blood font-bold">
            GUILD ARCHIVE // 1-YEAR TENURE
          </span>
        </motion.div>

        {/* Konten Kepengurusan Himpunan & Daftar Program Kerja */}
        <OrganizationProker />
      </div>
    </MainLayout>
  );
}