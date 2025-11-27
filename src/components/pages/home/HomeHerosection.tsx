"use client";

import Container from "@/components/shared/Container";
import { ArrowRight, Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";

const HomeHerosection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const slides = [
    {
      id: "slide-1",
      image: "/images/girl.jpg",
      alt: "African students studying together",
    },
    {
      id: "slide-2",
      image: "/images/boy.jpg",
      alt: "Happy African students celebrating success",
    },
    {
      id: "slide-3",
      image: "/images/second-guy.jpg",
      alt: "African students collaborating",
    },
    {
      id: "slide-4",
      image: "/images/smile.jpg",
      alt: "African student smiling",
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();
  const scrollTo = (index: number) => emblaApi?.scrollTo(index);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="py-4 lg:py-8">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Left Column - Main Content */}
          <div className="grid grid-rows-[auto_auto] gap-6">
            {/* Main Hero Card */}
            <div className="rounded-2xl sm:rounded-3xl bg-scholarfrik-secondary-dark p-4 sm:p-6 lg:p-8">
              <span
                className="text-xs sm:text-sm font-medium mb-3 sm:mb-4 block"
                style={{ color: "var(--text-on-dark)" }}
              >
                African Student Network
              </span>
              <h1
                className="text-2xl sm:text-3xl lg:text-5xl font-bold leading-tight mb-3 sm:mb-4"
                style={{ color: "var(--text-on-dark)" }}
              >
                Connect with African Students Worldwide
              </h1>
              <p
                className="text-sm sm:text-base lg:text-lg mb-4 sm:mb-6 leading-relaxed"
                style={{ color: "var(--text-on-dark)" }}
              >
                Join Africa&apos;s largest student network. Find study partners,
                share resources, collaborate on projects, and build lasting
                academic connections across the continent and beyond.
              </p>
              <div className="flex items-center gap-3">
                {/* Custom Connected Button */}
                <Link
                  href="/signup"
                  className="relative group cursor-pointer focus:outline-none"
                >
                  <div className="relative flex items-center">
                    {/* Text container with tail */}
                    <div
                      className="relative bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium transition-all duration-300 group-hover:scale-105"
                      style={{ color: "var(--text-on-accent)" }}
                    >
                      Join Scholafrik
                      {/* Tail pointing to arrow */}
                      <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-0 h-0 border-l-[8px] sm:border-l-[10px] border-l-scholarfrik-accent border-t-[6px] sm:border-t-[8px] border-t-transparent border-b-[6px] sm:border-b-[8px] border-b-transparent group-hover:border-l-scholarfrik-accent/90"></div>
                    </div>
                    {/* Arrow circle */}
                    <div className="bg-scholarfrik-accent hover:bg-scholarfrik-accent/90 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ml-1 transition-all duration-300 group-hover:scale-105">
                      <ArrowRight
                        className="h-4 w-4 sm:h-5 sm:w-5"
                        style={{ color: "var(--text-on-accent)" }}
                      />
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Bottom Stats and Reviews Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {/* Stats Card */}
              <div className="rounded-xl sm:rounded-2xl bg-scholarfrik-primary p-3 sm:p-4 lg:p-6 shadow-sm border border-scholarfrik-secondary/20">
                <div className="grid grid-cols-3 gap-2 sm:gap-4 h-full items-center">
                  <div className="text-center flex flex-col items-center">
                    <Image
                      src="/images/silver.png"
                      alt="University"
                      width={30}
                      height={20}
                      className="mb-2 justify-center"
                    />
                    <div
                      className="text-sm font-bold"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      50+
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      Universities
                    </div>
                  </div>
                  <div className="text-center flex flex-col items-center">
                    <Image
                      src="/images/user.png"
                      alt="University"
                      width={35}
                      height={40}
                      className="mb-2 justify-center"
                    />
                    <div
                      className="text-sm font-bold"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      15k+
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      Students
                    </div>
                  </div>
                  <div className="text-center flex flex-col items-center">
                    <Image
                      src="/images/group.png"
                      alt="University"
                      width={30}
                      height={20}
                      className="mb-2 justify-center"
                    />
                    <div
                      className="text-sm font-bold"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      200+
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--text-on-dark)" }}
                    >
                      Groups
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews Card */}
              <div className="rounded-2xl bg-scholarfrik-primary p-4 lg:p-6 shadow-sm border border-scholarfrik-secondary/20">
                <div className="space-y-3">
                  {/* Rating Section */}
                  <div className="flex items-center gap-2">
                    <span className="text-xl lg:text-2xl font-bold text-gray-800 dark:text-white">
                      4.9
                    </span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={`star-${i + 1}`}
                          className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Reviews Section */}
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {[
                        { id: "avatar-1", bg: "#fbbf24" },
                        { id: "avatar-2", bg: "#1f2937" },
                        { id: "avatar-3", bg: "#d97706" },
                      ].map((avatar) => (
                        <div
                          key={avatar.id}
                          className="h-6 w-6 rounded-full border-2 border-white dark:border-neutral-900"
                          style={{ backgroundColor: avatar.bg }}
                        />
                      ))}
                    </div>
                    <div>
                      <div className="text-base font-bold text-gray-800 dark:text-white">
                        100k+
                      </div>
                      <div className="text-xs text-white dark:text-muted-foreground">
                        Student Reviews
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image Slider */}
          <div className="order-first lg:order-last h-full">
            <section
              className="relative rounded-3xl overflow-hidden h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]"
              aria-label="Hero image slider"
            >
              {/* Embla Viewport */}
              <div
                className="overflow-hidden h-full rounded-3xl"
                ref={emblaRef}
              >
                {/* Embla Container */}
                <div className="flex h-full">
                  {slides.map((slide, index) => (
                    <div
                      key={slide.id}
                      className="relative flex-[0_0_100%] min-w-0 h-full"
                    >
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        className="object-cover"
                        priority={index === 0}
                      />
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-scholarfrik-accent/20 blur-xl z-20 pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 h-12 w-12 rounded-full bg-scholarfrik-secondary/20 blur-lg z-20 pointer-events-none" />

              {/* Navigation Arrows */}
              <button
                onClick={scrollPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-800 rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-5 w-5 text-gray-900 dark:text-white" />
              </button>
              <button
                onClick={scrollNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-800 rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="Next slide"
              >
                <ChevronRight className="h-5 w-5 text-gray-900 dark:text-white" />
              </button>

              {/* Navigation Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    onClick={() => scrollTo(index)}
                    className={`transition-all duration-300 rounded-full ${
                      index === selectedIndex
                        ? "w-8 h-2 bg-white"
                        : "w-2 h-2 bg-white/50 hover:bg-white/75"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default HomeHerosection;
