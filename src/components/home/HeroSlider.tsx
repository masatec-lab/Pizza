"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "Свежая пицца с доставкой",
    subtitle: "Доставим за 30 минут или пицца бесплатно!",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1400&h=600&fit=crop&q=80",
  },
  {
    title: "Скидка 20% на первый заказ",
    subtitle: "Используйте промокод PIZZA20 при оформлении",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400&h=600&fit=crop&q=80",
  },
  {
    title: "Комбо-набор за 999₽",
    subtitle: "2 пиццы + напиток + десерт",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&h=600&fit=crop&q=80",
  },
];

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    WheelGesturesPlugin({ forceWheelAxis: "x" }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

    return () => {
      clearInterval(interval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      {/* Embla viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex" style={{ touchAction: "pan-y pinch-zoom" }}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 relative h-[400px] md:h-[600px]"
              style={{ userSelect: "none", WebkitUserDrag: "none" } as React.CSSProperties}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                draggable={false}
                priority={index === 0}
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-black/50" />
            </div>
          ))}
        </div>
      </div>

      {/* Text overlay — completely outside Embla, no interference */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="text-center text-white px-4">
          <h2
            key={`title-${selectedIndex}`}
            className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg animate-fade-in"
          >
            {slides[selectedIndex].title}
          </h2>
          <p
            key={`subtitle-${selectedIndex}`}
            className="text-lg md:text-xl opacity-90 drop-shadow-md animate-fade-in"
          >
            {slides[selectedIndex].subtitle}
          </p>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        aria-label="Предыдущий слайд"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => emblaApi?.scrollNext()}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        aria-label="Следующий слайд"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              selectedIndex === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
