import MyLogo from "../SVG/MyLogo.svg";
import { motion, type Variants } from "framer-motion";
import CountUpModule from "react-countup";
import { ArrowRight, Sparkles, Briefcase, FolderGit2, Users } from "lucide-react";

const CountUp =
  (CountUpModule as { CountUp?: React.ElementType; default?: React.ElementType })
    .CountUp ||
  (CountUpModule as { default?: React.ElementType }).default ||
  (CountUpModule as unknown as React.ElementType);

const statsContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const statCardVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 16 },
  },
};

const STATS = [
  {
    id: "clients",
    end: 1,
    label: "Clients Served",
    icon: Users,
  },
  {
    id: "worked-on",
    end: 10,
    label: "Projects Worked On",
    icon: Briefcase,
  },
  {
    id: "completed",
    end: 7,
    label: "Projects Completed",
    icon: FolderGit2,
  },
];

export default function WelcomePage() {
  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="welcome"
      className="w-full min-h-screen bg-[#f0e68c] px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl flex flex-col items-center">
        {/* Top Title Pill & Heading */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/60 bg-amber-500/15 px-4 py-1.5 font-frank text-xs font-bold uppercase tracking-wider text-amber-950">
            <Sparkles className="h-3.5 w-3.5 text-amber-700" />
            <span>Software Developer &amp; Web Designer</span>
          </span>

          <h1 className="mt-4 font-frank text-4xl sm:text-6xl font-extrabold tracking-tight text-stone-900">
            Kator&apos;s Portfolio
          </h1>
        </motion.div>

        {/* Main Hero Grid: Logo + Intro Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center">
          {/* Left Column: Framed Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="flex items-center justify-center rounded-3xl border border-amber-500/60 bg-[#fffdf2]/90 p-8 shadow-xl w-full max-w-sm aspect-square">
              <img
                src={MyLogo}
                alt="Frank Kator Brand Logo"
                className="w-full max-w-[260px] h-auto object-contain select-none"
              />
            </div>
          </motion.div>

          {/* Right Column: Bio Intro & Callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <div className="rounded-3xl border border-amber-500/60 bg-[#fffdf2]/95 p-6 sm:p-8 shadow-xl">
              <p className="font-frank text-2xl sm:text-3xl font-extrabold leading-snug text-stone-900">
                Hi there! I&apos;m{" "}
                <span className="text-amber-800">Frank Kator</span>, a software
                developer and web designer. I build modern, interactive digital
                experiences and I&apos;d love to work with you.
              </p>

              <p className="mt-4 border-t border-amber-300/70 pt-4 text-sm sm:text-base font-medium leading-relaxed text-stone-700">
                Explore the full-stack projects and AI prompt showcases I&apos;ve
                built below, and reach out if you&apos;d like to collaborate.
              </p>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("work")}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-amber-900 px-6 py-3.5 font-frank text-sm font-bold text-amber-50 hover:bg-amber-800 transition shadow-md cursor-pointer group"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 text-amber-300 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("prompts")}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-amber-500/80 bg-amber-100/70 px-6 py-3.5 font-frank text-sm font-bold text-amber-950 hover:bg-amber-200/80 transition cursor-pointer group"
                >
                  <span>View Prompts</span>
                  <ArrowRight className="h-4 w-4 text-amber-800 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section: Animated Stats Counter Cards */}
        <motion.div
          className="w-full mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6"
          variants={statsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                variants={statCardVariants}
                className="flex flex-col items-center justify-center rounded-2xl border border-amber-500/60 bg-[#fffdf2]/90 p-6 text-center shadow-md hover:border-amber-600 transition-colors"
              >
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/70 bg-amber-100/80 text-amber-800">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="font-frank text-5xl sm:text-6xl font-extrabold text-amber-950">
                  <CountUp
                    start={0}
                    end={stat.end}
                    duration={1.2}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  +
                </div>
                <p className="mt-1.5 font-frank text-sm sm:text-base font-bold text-amber-900/85">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
