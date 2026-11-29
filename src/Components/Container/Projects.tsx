import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Pagination, Controller } from "swiper/modules";
import { ChevronLeft, ChevronRight, ExternalLink, Code2 } from "lucide-react";

import { projects } from "../../data";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/controller";

export default function Projects() {
  const [firstSwiper, setFirstSwiper] = useState<SwiperType | null>(null);
  const [secondSwiper, setSecondSwiper] = useState<SwiperType | null>(null);

  return (
    <section
      id="work"
      className="flex flex-col items-center justify-center min-h-screen w-full bg-[#f0e68c] p-4 md:p-8"
    >
      {/* Container Frame */}
      <div className="relative flex flex-col items-center w-full max-w-4xl p-6 md:p-12 mt-16 rounded-2xl border border-amber-300 bg-amber-400/30 shadow-2xl backdrop-blur-2xl">
        
        {/* Absolute Section Header Title */}
        <div className="absolute -top-7 flex justify-center items-center border border-amber-200 rounded-xl w-64 h-14 bg-amber-700/80 shadow-lg backdrop-blur-3xl z-10">
          <h1 className="font-frank text-3xl font-bold uppercase text-center text-amber-50">
            My Projects
          </h1>
        </div>

        {/* Row Layout: Flex Flow Stacked Vertically */}
        <div className="flex flex-col gap-6 w-full mt-6">
          
          {/* TOP ROW CAROUSEL: Project Thumbnails */}
<div className="w-full relative rounded-2xl overflow-hidden shadow-xl border border-amber-200 aspect-video max-h-[540px] bg-amber-950/20">
            <Swiper
              modules={[Pagination, Controller]}
              onSwiper={setFirstSwiper}
              controller={{ control: secondSwiper }}
              pagination={{ clickable: true }}
              className="w-full h-full group"
            >
              {projects.map((project) => (
                <SwiperSlide key={project.id}>
                  <div
                    className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${project.color} p-2 md:p-4`}
                  >
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-contain rounded-xl shadow-md select-none"
                      />
                    ) : (
                      <div className="text-amber-950 font-bold opacity-40">
                        {project.title}
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              ))}

              {/* Arrow Layout Nav Handles */}
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => firstSwiper?.slidePrev()}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-amber-950/60 hover:bg-amber-900 border border-amber-200/20 text-amber-50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => firstSwiper?.slideNext()}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-amber-950/60 hover:bg-amber-900 border border-amber-200/20 text-amber-50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
              >
                <ChevronRight size={24} />
              </button>
            </Swiper>
          </div>
              </button>
            </Swiper>
          </div>

          {/* BOTTOM ROW CAROUSEL: Explanatory Context Details */}
          <div className="w-full relative">
            <Swiper
              modules={[Controller]}
              onSwiper={setSecondSwiper}
              controller={{ control: firstSwiper }}
              allowTouchMove={false}
              className="w-full h-full"
            >
              {projects.map((project, index) => (
                <SwiperSlide key={project.id}>
                  <div className="flex flex-col items-center justify-center p-6 md:p-8 bg-amber-400/40 border border-amber-200 shadow-md rounded-2xl backdrop-blur-md text-center">
                    
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <span className="text-sm font-bold uppercase tracking-widest text-amber-800">
                        Project {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-200/70 text-amber-900">
                        {project.category}
                      </span>
                    </div>

                    <h2 className="font-frank text-3xl font-extrabold text-amber-950 uppercase">
                      {project.title}
                    </h2>

                    <p className="font-custom text-lg text-black/80 font-medium mt-4 leading-relaxed max-w-2xl mx-auto">
                      {project.description}
                    </p>

                    {/* Tech Stack Pills List */}
                    <div className="flex flex-wrap justify-center gap-2 mt-6">
                      {project.tech.map((techItem, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-xs font-bold font-frank tracking-wide uppercase border border-amber-300 bg-amber-900 text-amber-50 rounded-full shadow-sm"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>

                    {/* Action Links (Demo & GitHub) */}
                    <div className="flex flex-wrap items-center justify-center gap-4 mt-8 pt-4 border-t border-amber-900/15 w-full max-w-md">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold uppercase tracking-wide bg-amber-950 text-amber-50 hover:bg-amber-800 rounded-xl transition-colors shadow-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={16} />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold uppercase tracking-wide border border-amber-900/40 text-amber-950 hover:bg-amber-900/10 rounded-xl transition-colors"
                        >
                          <Code2 size={16} />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

        </div>
      </div>
    </section>
  );
}
