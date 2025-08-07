"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

const slides = [
  {
    src: "/images/kv.webp",
    title: "Field Unit",
    subtitle: "Concept Art",
  },
  {
    src: "/images/S__491513.jpg",
    title: "Astral Convergence",
    subtitle: "Soundscape",
  },
  {
    src: "/images/banner-04.jpg",
    title: "Eclipse Core",
    subtitle: "Experimental Film",
  },
  {
    src: "/images/banner01_1920x768.jpg",
    title: "Luminous",
    subtitle: "Editorial",
  },
  // 加入更多自定義 slide...
];

export default function CustomHeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isAnimating = useRef(false);

  const sliderRef = useRef(null);
  const mainImageRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const counterRef = useRef(null);

  const handleScroll = (direction) => {
    if (isAnimating.current) return;

    const total = slides.length;
    const next =
      direction === "down"
        ? (currentSlide + 1) % total
        : (currentSlide - 1 + total) % total;

    isAnimating.current = true;
    const current = currentSlide;

    const tl = gsap.timeline({
      onComplete: () => {
        setCurrentSlide(next);
        isAnimating.current = false;
      },
    });

    tl.to(".slide-image", {
      scale: 1.5,
      duration: 1.25,
      ease: CustomEase.create("", ".87,0,.13,1"),
    }).fromTo(
      ".slide-text",
      { y: direction === "down" ? 50 : -50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.25,
        ease: CustomEase.create("", ".87,0,.13,1"),
      },
      0
    );
  };

  useEffect(() => {
    const onWheel = (e) => {
      e.preventDefault();
      handleScroll(e.deltaY > 0 ? "down" : "up");
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [currentSlide]);

  const { src, title, subtitle } = slides[currentSlide];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white">
      <div className="absolute inset-0">
        <Image
          src={src}
          alt={title}
          fill
          className="object-cover slide-image"
          priority
        />
      </div>
      <div className="absolute bottom-24 left-12 z-10 slide-text">
        <h1 className="text-5xl font-bold mb-2">{title}</h1>
        <p className="text-xl opacity-80">{subtitle}</p>
        <p className="text-sm mt-4">
          {currentSlide + 1} / {slides.length}
        </p>
      </div>
    </div>
  );
}
