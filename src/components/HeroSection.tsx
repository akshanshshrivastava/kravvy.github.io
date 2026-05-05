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
      </div>

      {/* Content — bottom-left aligned */}
      <div className="hero-content container-k">
        <div className="max-w-2xl">
          {/* Preserve CTA placement after removing hero copy */}
          <div className="hero-cta-spacer" aria-hidden="true" />

          <div className="flex flex-col sm:flex-row items-start gap-4 mt-8 animate-fade-in-up opacity-0 animate-delay-300">
            <Link href="/shop" className="btn-primary text-base px-8 py-4">
              Shop Now
            </Link>
            <Link href="/contact" className="btn-ghost text-base px-8 py-4">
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
