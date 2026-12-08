"use client";
import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

/**
 * Top reading progress bar synchronized to window vertical scroll.
 */
export function ProjectScrollProgress() {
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
        background: "linear-gradient(90deg, #3D765D 0%, #62A486 55%, #D8E5D5 100%)",
        transformOrigin: "0%",
        scaleX,
        zIndex: 1300,
        pointerEvents: "none",
      }}
    />
  );
}

/**
 * Hero entrance motion triggered cleanly on initial page load.
 */
export function ProjectHeroEntrance({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.988 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered upward reveal for sections, headings, and interactive panels.
 */
export function ProjectScrollReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive card container providing scroll reveal + crisp hover lift and border glow.
 */
export function ProjectHoverCard({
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
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: "100%" }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Framed showcase visual combining:
 * 1) Shimmer loading placeholder until onLoad fires,
 * 2) Scroll-triggered entrance,
 * 3) Subtle card elevation + image zoom on hover.
 */
export function ProjectAnimatedFrame({
  src,
  alt,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          p: { xs: 1, sm: 1.5 },
          borderRadius: { xs: "16px", md: "22px" },
          border: "1px solid rgba(24, 61, 53, 0.1)",
          boxShadow: "0 16px 40px -16px rgba(24, 61, 53, 0.1)",
          transition:
            "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 24px 48px -16px rgba(24, 61, 53, 0.18)",
            borderColor: "rgba(61, 118, 93, 0.35)",
            "& .project-frame-img": {
              transform: "scale(1.015)",
            },
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            borderRadius: { xs: "12px", md: "16px" },
            overflow: "hidden",
            bgcolor: "#EEF2EE",
            "@keyframes aetibarShimmer": {
              "0%": { backgroundPosition: "-200% 0" },
              "100%": { backgroundPosition: "200% 0" },
            },
            backgroundImage: loaded
              ? "none"
              : "linear-gradient(90deg, #EDF2EC 25%, #F7F7F2 50%, #EDF2EC 75%)",
            backgroundSize: "200% 100%",
            animation: loaded
              ? "none"
              : "aetibarShimmer 1.6s infinite linear",
          }}
        >
          <Image
            className="project-frame-img"
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes="(max-width: 1200px) 100vw, 1400px"
            onLoad={() => setLoaded(true)}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              transition:
                "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease",
              opacity: loaded ? 1 : 0.92,
            }}
          />
        </Box>
      </Box>
    </motion.div>
  );
}

/**
 * Automatically cycles through preview tabs on an interval until the user
 * clicks a tab, which pins the selection in place until resumed.
 */
export function useAutoPreviewTabs<T extends string>(
  tabIds: readonly T[],
  intervalMs = 3500
) {
  const [activeTab, setActiveTab] = useState<T>(tabIds[0]);
  const [isPinned, setIsPinned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isPinned || isHovered || tabIds.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = tabIds.indexOf(prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % tabIds.length;
        return tabIds[nextIdx];
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPinned, isHovered, tabIds, intervalMs]);

  const selectTab = useCallback((id: T) => {
    setActiveTab(id);
    setIsPinned(true);
  }, []);

  const resumeAuto = useCallback(() => {
    setIsPinned(false);
  }, []);

  return {
    activeTab,
    isPinned,
    isHovered,
    selectTab,
    resumeAuto,
    hoverProps: {
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
    },
  };
}

/**
 * Compact status pill indicating whether preview tabs are auto-switching,
 * paused on hover, or pinned after a manual tab click (clickable to resume).
 */
export function PreviewAutoSwitchBadge({
  isPinned,
  isHovered,
  onResume,
}: {
  isPinned: boolean;
  isHovered: boolean;
  onResume: () => void;
}) {
  if (isPinned) {
    return (
      <Box
        component="button"
        type="button"
        onClick={onResume}
        aria-label="Pinned preview tab. Click to resume automatic switching"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.75,
          px: 1.4,
          py: 0.5,
          borderRadius: "9999px",
          border: "1px solid rgba(61, 118, 93, 0.28)",
          bgcolor: "#EDF4EE",
          color: "#183D35",
          fontSize: "0.74rem",
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.2s ease",
          "&:hover": {
            bgcolor: "#D8E5D5",
            borderColor: "#3D765D",
          },
        }}
      >
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor: "#183D35",
          }}
        />
        Pinned · Resume auto
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        px: 1.4,
        py: 0.5,
        borderRadius: "9999px",
        border: "1px solid rgba(24, 61, 53, 0.12)",
        bgcolor: "#FFFFFF",
        color: "#52525B",
        fontSize: "0.74rem",
        fontWeight: 600,
        "@keyframes aetibarPulse": {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.4, transform: "scale(0.82)" },
        },
      }}
    >
      <Box
        sx={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          bgcolor: isHovered ? "#A1A1AA" : "#3D765D",
          animation: isHovered
            ? "none"
            : "aetibarPulse 1.6s ease-in-out infinite",
        }}
      />
      <Typography component="span" sx={{ fontSize: "inherit", fontWeight: 600 }}>
        {isHovered ? "Paused on hover" : "Auto-switching"}
      </Typography>
    </Box>
  );
}

/**
 * Smooth cross-fade container for tab-switched preview content with optional hover pause.
 */
export function ProjectTabTransition({
  activeKey,
  hoverProps,
  children,
}: {
  activeKey: string;
  hoverProps?: {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
  };
  children: React.ReactNode;
}) {
  return (
    <Box {...hoverProps}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeKey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </Box>
  );
}
