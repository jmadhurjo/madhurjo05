"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { whatsappLink } from "@/data/social-links";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay, ease: "easeOut" as const } };

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-lavender/25 via-bg to-blush/25" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="order-2 lg:order-1">
          <motion.p {...fade(0)} className="text-lg text-muted">Hello, I&apos;m</motion.p>
          <motion.h1 {...fade(0.08)} className="mt-1 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {profile.name}
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-3 text-xl font-semibold text-accent sm:text-2xl">{profile.title}</motion.p>
          <motion.p {...fade(0.24)} className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</motion.p>
          <motion.div {...fade(0.32)} className="mt-8 flex flex-wrap gap-3">
            <a href="#portfolio" className="btn-primary">
              Explore My Portfolio <ArrowRight size={16} />
            </a>
            <a
              href={whatsappLink("Hello, I would like to hire you for a project. Please share more details.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Hire Me
            </a>
          </motion.div>
        </div>

        <motion.div {...fade(0.1)} className="order-1 mx-auto w-full max-w-[380px] lg:order-2 lg:max-w-[440px]">
          <div className="overflow-hidden rounded-[2rem] border border-line bg-surface p-2 shadow-soft">
            {/* Original photo, shown in full. unoptimized => served byte-for-byte, no re-encoding. */}
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={profile.photoSize.width}
              height={profile.photoSize.height}
              priority
              unoptimized
              sizes="(min-width: 1024px) 440px, 380px"
              className="aspect-square h-auto w-full rounded-3xl object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
