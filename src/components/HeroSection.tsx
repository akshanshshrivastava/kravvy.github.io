"use client";

import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="hero-section">
      <Image
        src="/kravvy-hero-man-glitch.png"
        alt=""
        fill
        sizes="100vw"
        className="hero-bg-image"
        priority
        placeholder="empty"
      />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-scanlines" aria-hidden="true" />

      <div className="hero-content container-k">
        <div className="hero-copy">
          <p className="hero-kicker"><span aria-hidden="true">////</span> New Drop</p>
          <h1 className="hero-title">
            <span>Own</span>
            <span>Your</span>
            <span>Vibe</span>
          </h1>
          <p className="hero-subcopy">
            <span>Built different.</span>
            <span>Made to stand out.</span>
          </p>

          <div className="hero-drop-note" aria-hidden="true">
            <span>
              <strong>Limited Drop</strong>
              <small>Unique Designs</small>
            </span>
            <span>
              <strong>Premium Quality</strong>
              <small>Built To Last</small>
            </span>
            <span>
              <strong>Worldwide Shipping</strong>
              <small>Fast & Reliable</small>
            </span>
          </div>

          <Link href="/shop" className="hero-buy-button" aria-label="Shop all KRAVVY shirts">
            <span>Buy Now</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
