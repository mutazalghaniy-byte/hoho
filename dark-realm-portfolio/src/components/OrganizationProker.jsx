import { motion } from "motion/react";
import { ShieldCheck, Users, CheckCircle2, FolderKanban } from "lucide-react";
import { organizationArchive } from "../data/organization";

export default function OrganizationProker() {
  return (
    <section
      id="organization"
      className="relative border-t border-iron py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Kepengurusan */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-blood">
              <Users size={13} />
              {organizationArchive.period}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-bone uppercase">
              TENURE &amp; <span className="text-blood">WORK PROGRAMS</span>
            </h2>
            <p className="mt-2 max-w-2xl font-heading italic text-lg sm:text-xl text-ash">
              {organizationArchive.overview}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 border border-blood/60 bg-blood/15 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-bone">
            <ShieldCheck size={14} className="text-[#ff2a3c]" />
            <span>{organizationArchive.role}</span>
          </div>
        </div>

        {/* Grid Daftar Program Kerja */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {organizationArchive.programs.map((proker, index) => (
            <motion.article
              key={proker.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="group flex flex-col justify-between border border-iron bg-obsidian p-6 sm:p-7 transition-colors hover:border-[#ff2a3c]/70"
            >
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-iron pb-3 font-mono text-[10px] tracking-[0.2em]">
                  <span className="inline-flex items-center gap-1.5 text-blood font-bold">
                    <FolderKanban size={12} />
                    {proker.code}
                  </span>
                  <span className="inline-flex items-center gap-1 text-bone/80">
                    <CheckCircle2 size={11} className="text-[#ff2a3c]" />
                    {proker.status}
                  </span>
                </div>

                <span className="block font-mono text-[10px] tracking-[0.18em] text-ash mb-1">
                  {proker.division}
                </span>

                <h3 className="font-display text-xl font-bold tracking-wide text-bone group-hover:text-[#ff2a3c] transition-colors">
                  {proker.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ash">
                  {proker.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-iron/70 pt-4">
                {proker.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-iron bg-charcoal px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-bone/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}