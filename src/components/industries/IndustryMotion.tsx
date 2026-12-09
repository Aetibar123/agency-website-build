"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Box } from "@mui/material";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

/**
 * Clean solid reading progress bar synchronized to vertical page scroll (no gradients).
 */
export function IndustryScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        backgroundColor: "#3D765D",
        transformOrigin: "0%",
        scaleX,
        zIndex: 1300,
        pointerEvents: "none",
      }}
    />
  );
}

/**
 * Staggered initial page-load entrance used for Hero copy and device mockups.
 */
export function IndustryLoadEntrance({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered upward reveal for section headings, mockup frames, and panels.
 */
export function IndustryScrollReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive card wrapper providing staggered scroll entrance and upward hover lift.
 */
export function IndustryHoverCard({
  children,
  delay = 0,
  lift = -5,
}: {
  children: React.ReactNode;
  delay?: number;
  lift?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: lift }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: "100%" }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated tab content container providing smooth fade/slide transitions between views.
 */
export function IndustryTabTransition({
  activeKey,
  children,
}: {
  activeKey: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Next/Image wrapper displaying a solid-color pulse placeholder until loaded,
 * plus smooth zoom support when wrapped by a parent card targeting `.industry-hover-img` or `.clinic-hover-img`.
 */
export function IndustryLoadingImage({
  src,
  alt,
  sizes,
  priority = false,
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        bgcolor: loaded ? "transparent" : "#E8EFE9",
        "@keyframes industryPulseLoad": {
          "0%, 100%": { opacity: 0.55 },
          "50%": { opacity: 1 },
        },
        animation: loaded
          ? "none"
          : "industryPulseLoad 1.4s ease-in-out infinite",
      }}
    >
      <Image
        className="industry-hover-img clinic-hover-img"
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        style={{
          objectFit: "cover",
          objectPosition,
          opacity: loaded ? 1 : 0.85,
          transition:
            "opacity 0.45s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </Box>
  );
}
