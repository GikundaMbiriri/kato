"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const bannerSlides = [
  {
    src: "/images/kato-sunset.jpg",
    alt: "Kenyan savanna at sunset",
    position: "object-[68%_40%]",
  },
  {
    src: "/images/Banner Image2.jpg",
    alt: "Kenya safari and travel showcase",
    position: "object-center",
  },
  {
    src: "/images/Banner3.jpg",
    alt: "Kenya wildlife and tourism landscape",
    position: "object-center",
  },
  {
    src: "/images/Banner4.jpg",
    alt: "Magical Kenya destination banner",
    position: "object-center",
  },
] as const;

export function HeroBannerSlider({
  intervalMs = 5000,
  showIndicators = true,
}: {
  intervalMs?: number;
  showIndicators?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % bannerSlides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs]);

  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {bannerSlides.map((slide, index) => (
            <div
              key={slide.src}
              className="relative h-full w-full shrink-0"
              aria-hidden={index !== activeIndex}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                className={`object-cover ${slide.position}`}
                sizes="100vw"
              />
            </div>
          ))}
        </div>
      </div>

      {showIndicators ? (
        <div className="pointer-events-auto absolute inset-x-0 bottom-3 z-10">
          <div className="kato-shell flex items-center gap-2">
            {bannerSlides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show banner slide ${index + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`h-2 rounded-full transition-all ${
                    isActive
                      ? "w-6 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        </div>
      ) : null}
    </>
  );
}
