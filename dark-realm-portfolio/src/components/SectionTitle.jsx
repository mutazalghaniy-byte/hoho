import { motion } from "motion/react";
import { inkFade, slashLine } from "../animations/variants";

export default function SectionTitle({ chapter, title, subtitle }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-14 md:mb-20"
    >
      <motion.div variants={inkFade} className="flex items-center gap-3 mb-3">
        <span className="inline-block h-[1px] w-6 bg-blood" />
        <span className="font-mono text-xs tracking-[0.25em] text-blood uppercase">
          {chapter}
        </span>
      </motion.div>

      <motion.h2
        variants={inkFade}
        className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-bone uppercase"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={inkFade}
          className="mt-3 font-heading italic text-xl md:text-2xl text-ash max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}

      <div className="relative mt-6 h-[1px] w-full bg-iron">
        <motion.div
          variants={slashLine}
          className="absolute top-0 left-0 h-[2px] w-24 bg-blood shadow-[0_0_10px_#A31320]"
        />
      </div>
    </motion.div>
  );
}