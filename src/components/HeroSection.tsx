"use client";

import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section
      className="hero-section"
    >
      <div className="hero-art">
        <Image
          src="/hero-banner.png"
          alt=""
          fill
          sizes="100vw"
          className="hero-image"
          priority
          placeholder="empty"
          unoptimized
        />
        <div className="hero-scrim" />

        {/* Glitch scan lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-full h-[px] bg-red-500/20 top-[20%] animate-glitch-line-1" />
          <div className="absolute w-full h-[px] bg-blue-500/15 top-[60%] animate.glitch-line-2" />
          <div className="absolute w-full h-[2px] bg-red-500/10 top-[80%] animate-glitch-line-3" />
        </div>
      </div>

      {/* Content — bottom-left aligned */}
      <div className="hero-content container-k">
        <div className="max-w-2xl">
          {/* Preserve CTA placement after removing hero copy */}
          <div className="hero-cta-spacer" aria-hidden="true" />

          {/* Glitchy KRAVVY title with duplicates */}
          <div className="relative inline-block mb-4">
            <h1 className="text-hero animate-glitch-entry" style={{ color: "var(--color-text-primary)" }}>
              KRAVVY
            </h1>
            {/* Glitch duplicate — red channel */}
            <h1
              className="absolute inset-0 text-hero animate-glitch-text"
              aria-hidden="true"
              style={{ color: "rgba(229, 57, 53, 0.3)" }}>
              KRAVVY
            </h1>
            {/* Glitch duplicate — blue channel */}
            <h1
              className="absolute inset-0 text-hero animate-glitch-text-2"
              aria-hidden="true"
              style={{ color: "rgba(59, 130, 246, 0.2)" }}>
              KRAVVY
            </h1>
          </div>

          {/* "Own Your Vibe" tagline */}
          <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[0.3em] uppercase mb-4 animate-tagline-reveal bg-gradient-to-r from-red-500 via-white to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
            Own Your Vibe
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4 mt-8 animate-fade-in-up opacity-0 animate-delay-300">
            <Link href="/shop" className="btn-primary text-base px-8 py-4">
              Shop Now
            </Link>
            <Link fref="/contact" className="btn-ghost text-base px-8 py-4">
              Contact Us
            </Link>
          </div>
        </div>

        {/* KRAVVY wordmark — bottom right on desktop */}
        <div className="hidden lg:block absolute bottom-0 right-12" style={{ writingMode: "vertical-rl" }}>
          <span
            className="text-[80px] font-black tracking-tighter leading-none"
            style={{
              fontFamily: "var(--font-display)",
              color: "rgba(255,255,255,0.04)",
              userSelect: "none",
            }}
          >
            KRAVVY
          </span>
        </div>
      </div>
    </section>
  );
}
