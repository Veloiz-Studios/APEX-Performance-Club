"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experienceFrames, frameMetadata } from "@/data/experienceFrames";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function CinematicGymExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // References to preserve across renders without re-triggering React renders
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameIndexRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const isLoadedRef = useRef<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  // Aspect-ratio aware canvas drawing (object-fit: cover equivalent)
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Find the requested frame, or fallback to the closest available loaded frame
    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Look backwards for closest loaded frame
      for (let i = frameIndex - 1; i >= 0; i--) {
        if (imagesRef.current[i] && imagesRef.current[i]!.complete && imagesRef.current[i]!.naturalWidth > 0) {
          img = imagesRef.current[i];
          break;
        }
      }
      // If still none, look forwards
      if (!img) {
        for (let i = frameIndex + 1; i < imagesRef.current.length; i++) {
          if (imagesRef.current[i] && imagesRef.current[i]!.complete && imagesRef.current[i]!.naturalWidth > 0) {
            img = imagesRef.current[i];
            break;
          }
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth || frameMetadata.width;
    const imgHeight = img.naturalHeight || frameMetadata.height;

    // Calculate scale to cover canvas preserving aspect ratio
    const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const drawWidth = imgWidth * scale;
    const drawHeight = imgHeight * scale;
    const drawX = (canvasWidth - drawWidth) / 2;
    const drawY = (canvasHeight - drawHeight) / 2;

    ctx.drawImage(img, 0, 0, imgWidth, imgHeight, drawX, drawY, drawWidth, drawHeight);
    currentFrameIndexRef.current = frameIndex;
  }, []);

  // Request render via RAF
  const requestFrameRender = useCallback(
    (frameIndex: number) => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      rafIdRef.current = requestAnimationFrame(() => {
        drawFrame(frameIndex);
        rafIdRef.current = null;
      });
    },
    [drawFrame]
  );

  // Handle canvas sizing with high DPI support
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;

    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;
    }

    drawFrame(currentFrameIndexRef.current);
  }, [drawFrame]);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Resize listener
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [resizeCanvas]);

  // Image preloading strategy:
  // 1. Immediately load frame 0 and display it
  // 2. Concurrently load next high-priority batch (e.g. first 20 frames)
  // 3. Progressively load remainder in chunks
  useEffect(() => {
    let isCancelled = false;
    const total = experienceFrames.length;
    imagesRef.current = new Array(total).fill(null);

    let loadedCount = 0;

    const loadSingleImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = experienceFrames[index];
        img.onload = () => {
          if (!isCancelled) {
            imagesRef.current[index] = img;
            loadedCount++;
            setLoadProgress(Math.floor((loadedCount / total) * 100));
            // As soon as the first frame loads, render it immediately
            if (index === 0) {
              requestFrameRender(0);
            }
          }
          resolve(img);
        };
        img.onerror = () => {
          if (!isCancelled) {
            loadedCount++;
            setLoadProgress(Math.floor((loadedCount / total) * 100));
          }
          resolve(img);
        };
      });
    };

    async function loadAllFrames() {
      // Step 1: Load first frame immediately
      await loadSingleImage(0);

      // Step 2: Load key initial frames (first 30 frames)
      const initialBatch = [];
      for (let i = 1; i < Math.min(30, total); i++) {
        initialBatch.push(loadSingleImage(i));
      }
      await Promise.all(initialBatch);

      if (isCancelled) return;
      isLoadedRef.current = true;
      setIsLoading(false);

      // Step 3: Load remaining frames in batches of 15 to avoid network saturation
      for (let i = 30; i < total; i += 15) {
        if (isCancelled) break;
        const chunk = [];
        for (let j = i; j < Math.min(i + 15, total); j++) {
          chunk.push(loadSingleImage(j));
        }
        await Promise.all(chunk);
      }
    }

    loadAllFrames();

    return () => {
      isCancelled = true;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [requestFrameRender]);

  // GSAP ScrollTrigger Integration
  useEffect(() => {
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    const totalFrames = experienceFrames.length;

    // Small timeout to allow DOM layout stabilization
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        scrollTriggerRef.current = ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "+=350%", // Pinned scroll distance calibrated for 200 frames
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            // Linear frame mapping from 0 to totalFrames - 1
            const frameIndex = Math.min(
              totalFrames - 1,
              Math.max(0, Math.floor(progress * (totalFrames - 1)))
            );
            if (frameIndex !== currentFrameIndexRef.current) {
              requestFrameRender(frameIndex);
            }
          },
        });
      }, container);

      return () => {
        ctx.revert();
      };
    }, 100);

    return () => {
      clearTimeout(timer);
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === container) {
          st.kill();
        }
      });
    };
  }, [prefersReducedMotion, requestFrameRender]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-background overflow-hidden select-none"
    >
      {/* Full-screen canvas for frame sequence */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover block"
        style={{ touchAction: "none" }}
      />

      {/* Minimal, elegant visual loading indicator (discreet top hairline, zero text) */}
      {isLoading && (
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-border z-30 overflow-hidden"
          role="progressbar"
          aria-valuenow={loadProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-accent transition-all duration-200 ease-out"
            style={{ width: `${loadProgress}%` }}
          />
        </div>
      )}
    </div>
  );
}
