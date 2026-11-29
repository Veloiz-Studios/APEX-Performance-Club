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

  // References to preserve state across renders without causing React re-renders
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameIndexRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const isLoadedRef = useRef<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  // Aspect-ratio aware canvas drawing (covers entire screen, perfectly centered on any orientation)
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Retrieve requested frame, or fallback to closest loaded frame to prevent black flash
    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let i = frameIndex - 1; i >= 0; i--) {
        if (imagesRef.current[i] && imagesRef.current[i]!.complete && imagesRef.current[i]!.naturalWidth > 0) {
          img = imagesRef.current[i];
          break;
        }
      }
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

    // Calculate scale to cover canvas (handles both tall portrait mobile and wide desktop)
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

  // Handle responsive canvas sizing with dynamic mobile viewport support (dvh / visualViewport)
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // On mobile devices, cap DPR to 1.5 to prevent GPU memory saturation while maintaining crispness
    const isMobile = window.innerWidth < 768;
    const dpr = isMobile ? Math.min(window.devicePixelRatio || 1, 1.5) : Math.min(window.devicePixelRatio || 1, 2);

    const displayWidth = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const displayHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;

    const targetWidth = Math.round(displayWidth * dpr);
    const targetHeight = Math.round(displayHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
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

  // Resize and orientation listener
  useEffect(() => {
    resizeCanvas();

    const handleResize = () => {
      resizeCanvas();
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.refresh();
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("orientationchange", handleResize, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", handleResize);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener("resize", handleResize);
      }
    };
  }, [resizeCanvas]);

  // Progressive frame loading strategy:
  // 1. Immediately load and draw frame 0
  // 2. Load the first 30 frames for immediate responsiveness
  // 3. Load remainder in progressive chunks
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
      // Step 1: First frame immediately
      await loadSingleImage(0);

      // Step 2: Head batch
      const initialBatch = [];
      for (let i = 1; i < Math.min(30, total); i++) {
        initialBatch.push(loadSingleImage(i));
      }
      await Promise.all(initialBatch);

      if (isCancelled) return;
      isLoadedRef.current = true;
      setIsLoading(false);

      // Step 3: Progressive chunk loading
      const chunkSize = window.innerWidth < 768 ? 10 : 20;
      for (let i = 30; i < total; i += chunkSize) {
        if (isCancelled) break;
        const chunk = [];
        for (let j = i; j < Math.min(i + chunkSize, total); j++) {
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

  // GSAP ScrollTrigger Integration with Mobile Responsiveness
  useEffect(() => {
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    const totalFrames = experienceFrames.length;
    const isMobile = window.innerWidth < 768;

    // Mobile: shorter scroll distance (+200% instead of +350%) so user doesn't need to swipe endlessly
    // and responsive scrub (0.2 on mobile for immediate tactile feel)
    const scrollDistance = isMobile ? "+=200%" : "+=350%";
    const scrubTime = isMobile ? 0.2 : 0.5;

    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        scrollTriggerRef.current = ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: scrollDistance,
          pin: true,
          scrub: scrubTime,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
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
      className="relative w-full h-[100dvh] min-h-[100dvh] bg-background overflow-hidden select-none"
      style={{ touchAction: "pan-y" }}
    >
      {/* 
        Canvas renders the walkthrough frame sequence.
        Using pointer-events-none ensures touch scroll gestures on mobile touchscreens 
        pass directly to the document scroll without getting captured or blocked!
      */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover block pointer-events-none"
      />

      {/* Discreet loading indicator at the very top edge */}
      {isLoading && (
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-border/50 z-30 overflow-hidden pointer-events-none"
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
