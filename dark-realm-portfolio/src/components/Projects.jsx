import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { projectsData } from "../data/projects";
import { staggerContainer, panelReveal } from "../animations/variants";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-iron py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          chapter="CHAPTER 03 // CHRONICLES"
          title="ARTIFACTS BROUGHT TO LIFE"
          subtitle="Documented works forged at the intersection of shadow, grid, and interaction."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-12"
        >
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              variants={panelReveal}
              className="manga-panel group grid grid-cols-1 lg:grid-cols-12 overflow-hidden transition-colors hover:border-blood/70"
            >
              {/* Manga Illustration / Preview Frame */}
              <div
                className={`relative min-h-[290px] lg:col-span-6 bg-obsidian overflow-hidden border-b lg:border-b-0 border-iron ${
                  index % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover grayscale contrast-125 opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-80"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 manga-screentone opacity-40 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-obsidian/30 to-blood/15 pointer-events-none" />

                {/* Corner Chapter Stamp */}
                <div className="absolute top-4 left-4 border border-iron bg-obsidian/90 px-3 py-1 font-mono text-xs tracking-[0.2em] text-blood">
                  VOL.{project.id}
                </div>
                <div className="absolute bottom-4 right-4 border border-iron bg-obsidian/90 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-ash">
                  {project.year} // ARCHIVE
                </div>
              </div>

              {/* Project Chronicle Details */}
              <div
                className={`flex flex-col justify-between p-8 md:p-10 lg:col-span-6 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div>
                  <span className="block font-mono text-xs tracking-[0.22em] text-blood mb-3">
                    {project.chapter}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-bone mb-4">
                    {project.title}
                  </h3>

                  <p className="font-heading italic text-xl text-bone/90 mb-4">
                    {project.summary}
                  </p>

                  <p className="text-sm leading-relaxed text-ash mb-6">
                    {project.details}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="border border-iron bg-obsidian px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-bone"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-iron font-mono text-xs tracking-[0.2em]">
                    <span className="text-ash">{project.role}</span>
                    <a
                      href={project.liveUrl}
                      className="inline-flex items-center gap-2 text-bone transition-colors hover:text-blood"
                    >
                      <span>INSPECT RECORD</span>
                      <ArrowUpRight size={15} className="text-blood" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}