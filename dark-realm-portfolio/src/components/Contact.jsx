import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { panelReveal } from "../animations/variants";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-36">
      {/* Subtle Eclipse Ring Backdrop */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blood/25 bg-blood/5 blur-[2px]"
        aria-hidden="true"
      />

      <motion.div
        variants={panelReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-10"
      >
        <div className="mb-5 inline-flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-blood uppercase">
          <span className="h-[1px] w-8 bg-blood" />
          <span>CHAPTER 04 // THE SUMMONING</span>
          <span className="h-[1px] w-8 bg-blood" />
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-bone uppercase">
          HAVE A VISION <br />
          IN THE <span className="text-blood">SHADOWS?</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl font-heading italic text-2xl text-bone/85">
          &ldquo;Bring your idea into the Interstice. Together we will forge it
          into enduring form.&rdquo;
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:mutaz@darkrealm.dev"
            className="group inline-flex items-center gap-3 border border-blood bg-blood px-8 py-4 font-mono text-xs font-bold tracking-[0.22em] text-bone transition-all hover:bg-transparent hover:shadow-[0_0_30px_rgba(163,19,32,0.55)]"
          >
            <span>INITIATE TRANSMISSION</span>
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </motion.div>
    </section>
  );
}