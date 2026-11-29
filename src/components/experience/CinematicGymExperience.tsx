"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experienceFrames, frameMetadata } from "@/data/experienceFrames";
import { Maximize2, Minimize2 } from "lucide-react";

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
  const [hasScrolled, setHasScrolled] = useState<boolean>(false);
  const hasScrolledRef = useRef<boolean>(false);
  // View mode for mobile portrait: "fit" (default: entire gym 100% visible) or "fill" (zoomed cover)
  const [viewMode, setViewMode] = useState<"fit" | "fill">("fit");
  const viewModeRef = useRef<"fit" | "fill">("fit");

  // Keep viewMode ref in sync for animation loop
  useEffect(() => {
    viewModeRef.current = viewMode;
    if (imagesRef.current[currentFrameIndexRef.current]) {
      drawFrame(currentFrameIndexRef.current);
    }
  }, [viewMode]);

  // Aspect-ratio aware canvas drawing
  // On portrait mobile: "fit" mode displays the entire 16:9 gym with zero cropping,
  // accompanied by ambient cinematic blurred lighting filling the top and bottom.
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Retrieve requested frame, or fallback to closest loaded frame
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

    const isPortrait = canvasHeight > canvasWidth * 1.05;
    const currentMode = viewModeRef.current;

    if (isPortrait && currentMode === "fit") {
      // 1. Draw ambient blurred background to fill the tall portrait display with ambient glow
      const bgScale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const bgW = imgWidth * bgScale;
      const bgH = imgHeight * bgScale;
      const bgX = (canvasWidth - bgW) / 2;
      const bgY = (canvasHeight - bgH) / 2;

      ctx.save();
      try {
        ctx.filter = "blur(24px) brightness(0.22)";
        ctx.drawImage(img, 0, 0, imgWidth, imgHeight, bgX, bgY, bgW, bgH);
      } catch {
        // Fallback if filter not supported
        ctx.fillStyle = "#111315";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      }
      ctx.restore();

      // Dark overlay over the ambient background
      ctx.fillStyle = "rgba(17, 19, 21, 0.4)";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // 2. Draw the foreground gym frame - 100% visible, ZERO CROP!
      // Scale to fit the entire width so all gym equipment is completely in view
      let scale = canvasWidth / imgWidth;
      let drawWidth = canvasWidth;
      let drawHeight = imgHeight * scale;

      // If height would exceed the canvas, constrain by height
      if (drawHeight > canvasHeight * 0.9) {
        scale = (canvasHeight * 0.9) / imgHeight;
        drawWidth = imgWidth * scale;
        drawHeight = imgHeight * scale;
      }

      const drawX = (canvasWidth - drawWidth) / 2;
      const drawY = (canvasHeight - drawHeight) / 2;

      // Draw crisp frame with subtle elevation shadow
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.8)";
      ctx.shadowBlur = 30;
      ctx.drawImage(img, 0, 0, imgWidth, imgHeight, drawX, drawY, drawWidth, drawHeight);
      ctx.restore();

      // Draw subtle architectural border line
      ctx.strokeStyle = "rgba(51, 54, 56, 0.6)";
      ctx.lineWidth = 1;
      ctx.strokeRect(drawX, drawY, drawWidth, drawHeight);
    } else {
      // On landscape/desktop (or mobile in "fill" mode): edge-to-edge cover
      const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const drawWidth = imgWidth * scale;
      const drawHeight = imgHeight * scale;
      const drawX = (canvasWidth - drawWidth) / 2;
      const drawY = (canvasHeight - drawHeight) / 2;

      ctx.drawImage(img, 0, 0, imgWidth, imgHeight, drawX, drawY, drawWidth, drawHeight);
    }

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

  // Handle responsive canvas sizing with dynamic mobile viewport support
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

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

  // Progressive frame loading strategy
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

      // Step 2: Head batch (first 30 frames)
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
            const isPastThreshold = progress > 0.015;
            if (isPastThreshold !== hasScrolledRef.current) {
              hasScrolledRef.current = isPastThreshold;
              setHasScrolled(isPastThreshold);
            }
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
        pass directly to the document scroll without getting captured or blocked.
      */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none"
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

      {/* 
        Scroll Indicator:
        Luxury mouse scroll icon & message inviting visitors to explore the walkthrough.
        Fades out smoothly as soon as scrolling initiates.
      */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2.5 transition-all duration-500 pointer-events-none select-none ${
          hasScrolled || isLoading
            ? "opacity-0 translate-y-3"
            : "opacity-100 translate-y-0"
        }`}
        aria-hidden="true"
      >
        {/* Animated Mouse Icon */}
        <div className="w-5 h-8 rounded-full border-[1.5px] border-foreground/50 bg-background/80 backdrop-blur-md flex items-start justify-center pt-1.5 shadow-xl shadow-black/60">
          <div className="w-1 h-2 rounded-full bg-accent animate-mouse-scroll" />
        </div>

        {/* Message Pill */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-background-elevated/85 backdrop-blur-md border border-border/80 shadow-2xl shadow-black/80">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-foreground">
            Scroll to Explore
          </span>
        </div>
      </div>

      {/* 
        Mobile Portrait View Mode Toggle:
        Allows users on tall mobile screens to toggle between:
        - "Fit" (100% of the gym equipment & interior visible)
        - "Fill" (Zoomed full-bleed)
      */}
      <div className="sm:hidden absolute bottom-6 right-6 z-40">
        <button
          onClick={() => setViewMode(viewMode === "fit" ? "fill" : "fit")}
          aria-label={viewMode === "fit" ? "Switch to Full Bleed Fill" : "Switch to Full Gym View"}
          className="p-2.5 bg-background-elevated/90 backdrop-blur-md border border-border text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent transition-colors shadow-xl"
        >
          {viewMode === "fit" ? (
            <Maximize2 className="w-4 h-4 text-accent" />
          ) : (
            <Minimize2 className="w-4 h-4 text-accent" />
          )}
        </button>
      </div>
    </div>
  );
}
