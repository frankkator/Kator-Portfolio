import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import Swiper core styles
import "swiper/css";
import "swiper/css/pagination";

const promptImages: string[] = [
  "https://res.cloudinary.com/wapbiprz/image/upload/v1795990260/found-it_-_Google_Chrome_29_11_2026_21_49_43_vwzttb.png", // Replace with your image URL 1
];

export default function Prompts() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-[#f0e68c] p-4 md:p-8">
      {/* Container Frame */}
      <div className="relative flex flex-col items-center w-full max-w-4xl p-6 md:p-12 rounded-2xl border border-amber-300 bg-amber-400/30 shadow-2xl backdrop-blur-2xl">
        
        {/* Image Carousel */}
        <div className="w-full relative rounded-2xl overflow-hidden shadow-xl border border-amber-200 aspect-video max-h-[540px] bg-amber-950/20">
          <Swiper
            modules={[Pagination]}
            onSwiper={setSwiperInstance}
            pagination={{ clickable: true }}
            className="w-full h-full group"
          >
            {promptImages.map((src, index) => (
              <SwiperSlide key={index}>
                <div className="w-full h-full flex items-center justify-center bg-transparent">
                  {src ? (
                    <img
                      src={src}
                      alt={`Slide ${index + 1}`}
                      className="w-full h-full object-contain select-none"
                    />
                  ) : (
                    <div className="text-amber-950 font-bold opacity-40">
                      [Insert Image {index + 1}]
                    </div>
                  )}
                </div>
              </SwiperSlide>
            ))}

            {/* Arrow Layout Nav Handles */}
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => swiperInstance?.slidePrev()}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-amber-950/60 hover:bg-amber-900 border border-amber-200/20 text-amber-50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => swiperInstance?.slideNext()}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-amber-950/60 hover:bg-amber-900 border border-amber-200/20 text-amber-50 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
            >
              <ChevronRight size={24} />
            </button>
          </Swiper>
        </div>

      </div>
    </div>
  );
}
