import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Keyboard, A11y } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  Copy,
  Check,
  Terminal,
} from "lucide-react";

import "swiper/css";

export interface PromptShowcaseItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  promptText: string;
  notes?: string;
}

const PROMPT_SHOWCASES: PromptShowcaseItem[] = [
  {
    id: "found-it-ui",
    title: "Found It — Community Lost & Found Interface",
    category: "UI / Full-Stack Generation",
    imageUrl:
      "https://res.cloudinary.com/wapbiprz/image/upload/v1795990260/found-it_-_Google_Chrome_29_11_2026_21_49_43_vwzttb.png",
    promptText:
      "Design a warm, accessible community lost-and-found dashboard with real-time activity counters, categorized item cards, optional thank-you reward badges, and two-way ownership verification modals.",
    notes:
      "Generated and iteratively refined into a production React, TypeScript, Tailwind CSS, and Supabase application.",
  },
  {
    id: "Nascos-UI",
    title: "Nascos student organisation web page",
    category: "UI / Full Stack",
    imageUrl: "https://res.cloudinary.com/wapbiprz/image/upload/v1796351924/NACOS_Nile___Computing_Students_Community_-_Google_Chrome_04_12_2026_03_33_04_lzktkh.png",
    promptText: "Design a modern landing page for NACOS Nile University's computing students community featuring coding workshops, hackathons, community onboarding, and social links.", 
    notes: "was done during a competition.",
  },
];

export default function Prompts() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const currentPrompt = PROMPT_SHOWCASES[activeIndex] ?? PROMPT_SHOWCASES[0];

  if (!currentPrompt) return null;

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore if clipboard permissions are restricted
    }
  };

  return (
    <section
      id="prompts"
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
              <Sparkles className="h-3.5 w-3.5 text-amber-700" />
              <span>AI Engineering</span>
            </span>
            <h2 className="mt-3 font-frank text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Prompt Showcase
            </h2>
            <p className="mt-2 max-w-xl text-sm text-stone-800/85 sm:text-base">
              Structured prompts, UI generation workflows, and visual outputs from my builds.
            </p>
          </div>

          {/* Slide Counter Badge */}
          <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-amber-500/60 bg-[#fffdf2]/90 px-4 py-2 font-frank text-sm font-bold text-amber-950 shadow-sm">
            <Layers className="h-4 w-4 text-amber-700" />
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(PROMPT_SHOWCASES.length).padStart(2, "0")}
            </span>
          </div>
        </motion.div>

        {/* Quick-Jump Pills (visible when multiple prompts exist) */}
        {PROMPT_SHOWCASES.length > 1 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {PROMPT_SHOWCASES.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => swiperInstance?.slideToLoop(idx)}
                  className={`rounded-full border px-3.5 py-1.5 font-frank text-xs font-bold transition cursor-pointer ${
                    isSelected
                      ? "border-amber-900 bg-amber-900 text-amber-50 shadow-sm"
                      : "border-amber-500/60 bg-[#fffdf2]/80 text-amber-950 hover:bg-amber-200/70"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}. {item.title}
                </button>
              );
            })}
          </div>
        )}

        {/* Main Showcase Card */}
        <div className="overflow-hidden rounded-3xl border border-amber-500/60 bg-[#fffdf2]/95 shadow-xl">
          {/* Browser-Style Top Bar */}
          <div className="flex items-center justify-between border-b border-amber-400/50 bg-amber-100/80 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-3 w-3 rounded-full bg-amber-500/80 shrink-0" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80 shrink-0" />
              <span className="h-3 w-3 rounded-full bg-amber-300/90 shrink-0" />
              <span className="ml-2 font-frank text-xs font-bold uppercase tracking-wider text-amber-900/80 truncate">
                {currentPrompt.title}
              </span>
            </div>

            {/* Carousel Controls */}
            {PROMPT_SHOWCASES.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous prompt"
                  onClick={() => swiperInstance?.slidePrev()}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/60 bg-[#fffdf2] text-amber-950 hover:bg-amber-900 hover:text-amber-50 transition shadow-sm cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next prompt"
                  onClick={() => swiperInstance?.slideNext()}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/60 bg-[#fffdf2] text-amber-950 hover:bg-amber-900 hover:text-amber-50 transition shadow-sm cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Image Carousel Viewport */}
          <div className="relative w-full aspect-video max-h-[540px] bg-gradient-to-br from-amber-100/70 via-[#fffdf2] to-amber-200/50 border-b border-amber-400/50">
            <Swiper
              modules={[Navigation, Keyboard, A11y]}
              loop={PROMPT_SHOWCASES.length > 1}
              keyboard={{ enabled: true }}
              onSwiper={setSwiperInstance}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="w-full h-full"
            >
              {PROMPT_SHOWCASES.map((item, index) => (
                <SwiperSlide key={item.id}>
                  <div className="w-full h-full flex items-center justify-center p-3 sm:p-6">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-contain rounded-xl shadow-md select-none"
                      />
                    ) : (
                      <div className="font-frank text-xl font-bold text-amber-950/50">
                        [Insert Image {index + 1}]
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Prompt Details & Copyable Snippet */}
          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPrompt.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full border border-amber-400/70 bg-amber-100/85 px-3 py-0.5 font-frank text-xs font-bold text-amber-900">
                      {currentPrompt.category}
                    </span>
                    <h3 className="mt-2 font-frank text-2xl font-extrabold text-stone-900">
                      {currentPrompt.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPrompt(currentPrompt.id, currentPrompt.promptText)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/70 bg-amber-100/80 px-3.5 py-2 font-frank text-xs font-bold text-amber-950 hover:bg-amber-200/80 transition cursor-pointer"
                  >
                    {copiedId === currentPrompt.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Prompt Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-amber-700" />
                        <span>Copy Prompt</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Prompt Box */}
                <div className="mt-4 rounded-2xl border border-amber-400/70 bg-amber-100/45 p-4">
                  <div className="flex items-center gap-1.5 font-frank text-[11px] font-bold uppercase tracking-wider text-amber-800 mb-1.5">
                    <Terminal className="h-3.5 w-3.5 text-amber-700" />
                    <span>Prompt Used</span>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-stone-800">
                    &ldquo;{currentPrompt.promptText}&rdquo;
                  </p>
                </div>

                {currentPrompt.notes && (
                  <p className="mt-3 text-xs sm:text-sm font-medium text-stone-600">
                    {currentPrompt.notes}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
