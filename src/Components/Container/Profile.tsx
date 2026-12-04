import { motion } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Building2,
  Code2,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";

const LANGUAGES = [
  "C",
  "JavaScript (JSX)",
  "TypeScript (TSX)",
  "Java",
  "Python",
];

export default function Profile() {
  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="about"
      className="w-full bg-[#f0e68c] px-4 py-20 sm:px-6 lg:px-8 border-t border-amber-500/40"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/60 bg-amber-500/15 px-3.5 py-1 font-frank text-xs font-bold uppercase tracking-wider text-amber-950">
            <User className="h-3.5 w-3.5 text-amber-700" />
            <span>About Me</span>
          </span>
          <h2 className="mt-3 font-frank text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Developer Profile
          </h2>
        </motion.div>

        {/* Main Profile Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-amber-500/60 bg-[#fffdf2]/95 p-6 sm:p-10 shadow-xl"
        >
          <div className="flex flex-col gap-6">
            {/* Name, Role & Location Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-amber-300/70 pb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-200/60 px-2.5 py-0.5 font-frank text-[11px] font-bold uppercase tracking-wider text-amber-900">
                  <Sparkles className="h-3 w-3 text-amber-700" />
                  <span>Full-Stack Software Engineer</span>
                </div>
                <h3 className="mt-2 font-frank text-3xl sm:text-4xl font-extrabold text-stone-900">
                  Frank Kator
                </h3>
                <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-700">
                  Computer Science student and full-stack builder focused on crafting responsive web interfaces, secure authentication flows, and scalable backend APIs.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-full border border-amber-400/70 bg-amber-100/80 px-4 py-1.5 font-frank text-xs font-bold text-amber-950 shrink-0">
                <MapPin className="h-3.5 w-3.5 text-amber-700" />
                <span>Abuja, Nigeria</span>
              </div>
            </div>

            {/* Education & Internship Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-amber-400/70 bg-amber-100/50 p-5">
                <div className="flex items-center gap-2 font-frank text-xs font-bold uppercase tracking-wider text-amber-800">
                  <GraduationCap className="h-4 w-4 text-amber-700 shrink-0" />
                  <span>University</span>
                </div>
                <p className="mt-1.5 font-frank text-lg font-bold text-stone-900">
                  Nile University of Nigeria
                </p>
              </div>

              <div className="rounded-2xl border border-amber-400/70 bg-amber-100/50 p-5">
                <div className="flex items-center gap-2 font-frank text-xs font-bold uppercase tracking-wider text-amber-800">
                  <Building2 className="h-4 w-4 text-amber-700 shrink-0" />
                  <span>Internship</span>
                </div>
                <p className="mt-1.5 font-frank text-lg font-bold text-stone-900">
                  Nigerian Communications Satellite (NIGCOMSAT)
                </p>
              </div>
            </div>

            {/* Programming Languages */}
            <div className="rounded-2xl border border-amber-400/70 bg-amber-100/50 p-5">
              <div className="flex items-center gap-2 font-frank text-xs font-bold uppercase tracking-wider text-amber-800">
                <Code2 className="h-4 w-4 text-amber-700 shrink-0" />
                <span>Programming Languages</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-amber-500/60 bg-[#fffdf2] px-3.5 py-1.5 font-frank text-xs font-bold text-amber-950 shadow-xs"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("experience")}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-amber-900 px-6 py-3.5 font-frank text-sm font-bold text-amber-50 hover:bg-amber-800 transition shadow-md cursor-pointer group"
              >
                <span>Experience Gained</span>
                <ArrowRight className="h-4 w-4 text-amber-300 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-amber-500/80 bg-amber-100/70 px-6 py-3.5 font-frank text-sm font-bold text-amber-950 hover:bg-amber-200/80 transition cursor-pointer group"
              >
                <span>Contact Me</span>
                <ArrowRight className="h-4 w-4 text-amber-800 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
