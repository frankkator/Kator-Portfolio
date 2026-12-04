import { useState, type SVGProps } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Keyboard, A11y } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Layers,
} from "lucide-react";

import { projects } from "../../data";

import "swiper/css";

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Projects() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const currentProject = projects[activeIndex] ?? projects[0];

  if (!currentProject) return null;

  return (
    <section
      id="work"
      className="w-full bg-[#f0e68c] px-4 py-20 sm:px-6 lg:px-8 border-t border-amber-500/40"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/60 bg-amber-500/15 px-3.5 py-1 font-frank text-xs font-bold uppercase tracking-wider text-amber-950">
              <FolderGit2 className="h-3.5 w-3.5 text-amber-700" />
              <span>Selected Work</span>
            </span>
            <h2 className="mt-3 font-frank text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              My Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-stone-800/85 sm:text-base">
              Full-stack web applications, APIs, and interactive interfaces built from the ground up.
            </p>
          </div>

          {/* Slide Counter Badge */}
          <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-amber-500/60 bg-[#fffdf2]/90 px-4 py-2 font-frank text-sm font-bold text-amber-950 shadow-sm">
            <Layers className="h-4 w-4 text-amber-700" />
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </motion.div>

        {/* Quick-Jump Project Selector Pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {projects.map((project, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => swiperInstance?.slideToLoop(idx)}
                className={`rounded-full border px-3.5 py-1.5 font-frank text-xs font-bold transition cursor-pointer ${
                  isSelected
                    ? "border-amber-900 bg-amber-900 text-amber-50 shadow-sm"
                    : "border-amber-500/60 bg-[#fffdf2]/80 text-amber-950 hover:bg-amber-200/70"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}. {project.title}
              </button>
            );
          })}
        </div>

        {/* Main Showcase Card */}
        <div className="overflow-hidden rounded-3xl border border-amber-500/60 bg-[#fffdf2]/95 shadow-xl">
          {/* Browser-Style Top Bar */}
          <div className="flex items-center justify-between border-b border-amber-400/50 bg-amber-100/80 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-amber-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-300/90" />
              <span className="ml-2 font-frank text-xs font-bold uppercase tracking-wider text-amber-900/80 truncate max-w-[180px] sm:max-w-xs">
                {currentProject.title}
              </span>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => swiperInstance?.slidePrev()}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/60 bg-[#fffdf2] text-amber-950 hover:bg-amber-900 hover:text-amber-50 transition shadow-sm cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => swiperInstance?.slideNext()}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/60 bg-[#fffdf2] text-amber-950 hover:bg-amber-900 hover:text-amber-50 transition shadow-sm cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Top Media Viewport */}
          <div className="relative w-full aspect-video max-h-[500px] bg-stone-900/5 border-b border-amber-400/50">
            <Swiper
              modules={[Navigation, Keyboard, A11y]}
              loop={projects.length > 1}
              keyboard={{ enabled: true }}
              onSwiper={setSwiperInstance}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="w-full h-full"
            >
              {projects.map((project) => (
                <SwiperSlide key={project.id}>
                  <div
                    className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${project.color} p-4 sm:p-8`}
                  >
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-contain rounded-xl shadow-lg select-none"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-6">
                        <span className="font-frank text-2xl sm:text-4xl font-extrabold uppercase text-amber-950/50">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Synchronized Project Details Panel */}
          <div className="p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8"
              >
                {/* Left Column: Title, Category, Description, Stack */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-frank text-xs font-bold uppercase tracking-widest text-amber-800">
                      Project {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-amber-400/70 bg-amber-100/85 px-3 py-0.5 font-frank text-xs font-bold text-amber-900">
                      {currentProject.category}
                    </span>
                  </div>

                  <h3 className="mt-2 font-frank text-2xl sm:text-3xl font-extrabold text-stone-900">
                    {currentProject.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-700 max-w-2xl">
                    {currentProject.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {currentProject.tech.map((techItem, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-amber-400/60 bg-amber-200/60 px-2.5 py-1 font-frank text-xs font-semibold text-amber-950"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Action Buttons */}
                <div className="flex flex-row lg:flex-col gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-amber-300/70">
                  {currentProject.demo && (
                    <a
                      href={currentProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-900 px-5 py-3 font-frank text-sm font-bold text-amber-50 hover:bg-amber-800 transition shadow-sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {currentProject.github && (
                    <a
                      href={currentProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/80 bg-amber-100/60 px-5 py-3 font-frank text-sm font-bold text-amber-950 hover:bg-amber-200/80 transition"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
