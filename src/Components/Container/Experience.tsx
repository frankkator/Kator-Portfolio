import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: "Full-time" | "Contract" | "Internship" | "Leadership";
  summary: string;
  highlights: string[];
  stack: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "found-it",
    role: "Full-Stack Developer & Creator",
    company: "Found It",
    companyUrl: "https://found-it-08.netlify.app",
    location: "Abuja, Nigeria",
    period: "2026 — Present",
    type: "Contract",
    summary:
      "Architected and deployed a community-driven lost-and-found web platform enabling users to report items, verify ownership, and coordinate recoveries in real time.",
    highlights: [
      "Built a responsive React, TypeScript, and Tailwind CSS frontend with Framer Motion animations and dark-mode support.",
      "Engineered Supabase authentication (email OTP verification, username login), Row-Level Security policies, and cloud photo storage.",
      "Implemented real-time activity feeds, reward suggestions, and two-way verification workflows between finders and item owners.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion", "Vercel"],
  },
  {
    id: "sitm-api",
    role: "Backend Engineer",
    company: "Student Industrial Training Matcher (SITM)",
    location: "Abuja, Nigeria",
    period: "2026",
    type: "Contract",
    summary:
      "Designed a relational REST API matching university students with industrial training (SIWES) placements based on skills, location, and availability.",
    highlights: [
      "Modeled normalized SQLAlchemy schemas and versioned migrations using Alembic for students, employers, and placement applications.",
      "Developed modular FastAPI endpoints with strict Pydantic validation and role-based access controls.",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "MySQL"],
  },
  {
    id: "tech-chapter",
    role: "Frontend Web Developer & Community Organizer",
    company: "Student Tech & Games Community",
    location: "Abuja, Nigeria",
    period: "2025 — 2026",
    type: "Leadership",
    summary:
      "Built web platforms and organized weekly technical workshops, coding sessions, and campus gaming events for student developers.",
    highlights: [
      "Developed a responsive chapter showcase site highlighting hackathons, workshops, and community onboarding.",
      "Coordinated weekly tournaments and interactive sessions, boosting recurring student participation.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Swiper"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="mb-14"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          <Briefcase className="h-3.5 w-3.5" />
          <span>Experience</span>
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
          Where I&apos;ve Built &amp; Shipped
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-stone-600 dark:text-stone-400 sm:text-base">
          Full-stack products, backend APIs, and community engineering initiatives.
        </p>
      </motion.div>

      {/* Vertical Timeline */}
      <div className="relative border-l border-stone-200 dark:border-stone-800 ml-3 sm:ml-4 space-y-10">
        {EXPERIENCES.map((exp, index) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="relative pl-7 sm:pl-9"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-emerald-500 bg-white dark:bg-stone-950"
            />

            {/* Card */}
            <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/80 p-6 shadow-sm hover:border-emerald-500/40 transition-colors">
              {/* Top Row: Role, Company, Period */}
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 sm:text-xl">
                      {exp.role}
                    </h3>
                    <span className="rounded-full bg-stone-100 dark:bg-stone-800 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                      {exp.type}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>{exp.company}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span>{exp.company}</span>
                    )}

                    <span className="inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 self-start rounded-lg bg-stone-100 dark:bg-stone-800/90 px-3 py-1 text-xs font-semibold text-stone-600 dark:text-stone-300 shrink-0">
                  <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                  {exp.period}
                </span>
              </div>

              {/* Summary */}
              <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                {exp.summary}
              </p>

              {/* Key Highlights */}
              <ul className="mt-4 space-y-2">
                {exp.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-stone-600 dark:text-stone-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Pills */}
              <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-stone-100 dark:border-stone-800">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
