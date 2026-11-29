"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight, Compass, Volume2, VolumeX, Sparkles, AlertCircle } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SceneData {
  id: number;
  title: string;
  subtitle: string;
  tag: string;
  imageFallback: string;
  startProgress: number;
  endProgress: number;
}

const scenes: SceneData[] = [
  {
    id: 1,
    title: "STEP INTO A NEW STANDARD.",
    subtitle:
      "A quiet architectural sanctuary engineered exclusively for physical capability, focused discipline, and personal excellence.",
    tag: "Scene 01 // Introduction",
    imageFallback: "/images/experience/scene-1.webp",
    startProgress: 0,
    endProgress: 0.14,
  },
  {
    id: 2,
    title: "THE CLUB ENTRANCE & AMBIENCE.",
    subtitle:
      "Minimalist design, acoustic dampening, and biometric keycard access ensure total peace of mind from the moment you cross the threshold.",
    tag: "Scene 02 // The Threshold",
    imageFallback: "/images/experience/scene-2.webp",
    startProgress: 0.14,
    endProgress: 0.28,
  },
  {
    id: 3,
    title: "THE STRENGTH SANCTUARY.",
    subtitle:
      "Olympic lifting platforms, calibrated Eleiko competition plates, and custom steel power racks with zero waiting or crowding.",
    tag: "Scene 03 // Barbell Vault",
    imageFallback: "/images/experience/scene-3.webp",
    startProgress: 0.28,
    endProgress: 0.44,
  },
  {
    id: 4,
    title: "THE PERFORMANCE TURF.",
    subtitle:
      "High-traction sprint turf, weighted sled tracks, gymnastics rings, and SkiErgs engineered for multi-planar athletic output.",
    tag: "Scene 04 // Dynamic Conditioning",
    imageFallback: "/images/experience/scene-4.webp",
    startProgress: 0.44,
    endProgress: 0.6,
  },
  {
    id: 5,
    title: "ELITE HUMAN COACHING.",
    subtitle:
      "One-on-one movement directors utilizing velocity tracking, kinematic diagnostics, and continuous periodization feedback.",
    tag: "Scene 05 // Movement Directing",
    imageFallback: "/images/experience/scene-5.webp",
    startProgress: 0.6,
    endProgress: 0.76,
  },
  {
    id: 6,
    title: "PURPOSE-DRIVEN COMMUNITY.",
    subtitle:
      "An atmosphere free of novelty distractions and cameras, where driven individuals train with mutual respect and serious focus.",
    tag: "Scene 06 // Training Culture",
    imageFallback: "/images/experience/scene-6.webp",
    startProgress: 0.76,
    endProgress: 0.9,
  },
  {
    id: 7,
    title: "THIS IS WHERE YOU BEGIN.",
    subtitle:
      "Your journey to peak human capability starts with a private 60-minute movement diagnostic audit.",
    tag: "Scene 07 // The Invitation",
    imageFallback: "/images/experience/scene-7.webp",
    startProgress: 0.9,
    endProgress: 1.0,
  },
];

export function CinematicExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [videoStatus, setVideoStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [isMuted, setIsMuted] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check mobile & reduced motion
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // GSAP ScrollTrigger Setup
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Wait slightly for layout stability
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "+=400%",
        pin: true,
        scrub: 0.8,
        onUpdate: (self) => {
          const progress = self.progress;
          setScrollProgress(progress);

          // Update video current time if video is ready
          if (videoRef.current && videoRef.current.duration) {
            const targetTime = videoRef.current.duration * progress;
            if (isFinite(targetTime)) {
              videoRef.current.currentTime = targetTime;
            }
          }

          // Determine active scene
          const sceneIdx = scenes.findIndex(
            (s) => progress >= s.startProgress && progress <= s.endProgress
          );
          if (sceneIdx !== -1) {
            setActiveSceneIndex(sceneIdx);
          } else if (progress > 0.9) {
            setActiveSceneIndex(scenes.length - 1);
          }
        },
      });
    }, container);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [videoStatus]);

  // Fallback timeout in case video file doesn't load within 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (videoStatus === "loading") {
        setVideoStatus("fallback");
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [videoStatus]);

  const activeScene = scenes[activeSceneIndex] || scenes[0];

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-background overflow-hidden select-none">
      {/* 1. Visual Media Layer: Video with Image Fallback */}
      <div className="absolute inset-0 z-0">
        {/* Video Element */}
        <video
          ref={videoRef}
          src="/videos/apex-gym-experience.mp4"
          poster="/images/experience-poster.webp"
          muted={isMuted}
          playsInline
          preload="auto"
          onCanPlay={() => setVideoStatus("ready")}
          onError={() => setVideoStatus("fallback")}
          className={`w-full h-full object-cover filter brightness-[0.45] contrast-[1.15] transition-opacity duration-1000 ${
            videoStatus === "ready" && !isMobile ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />

        {/* High-Resolution Static Image Scenes (Active Fallback & Mobile) */}
        {(videoStatus === "fallback" || videoStatus === "loading" || isMobile) && (
          <div className="absolute inset-0">
            {scenes.map((scene, idx) => (
              <div
                key={scene.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  idx === activeSceneIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={scene.imageFallback}
                  alt={scene.title}
                  fill
                  priority={idx <= 1}
                  sizes="100vw"
                  className="object-cover object-center filter brightness-[0.45] contrast-[1.15] scale-105"
                />
              </div>
            ))}
          </div>
        )}

        {/* Ambient Dark Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
      </div>

      {/* 2. Top Status Bar: HUD Indicators */}
      <div className="absolute top-24 left-0 right-0 z-20 px-6 sm:px-12 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center space-x-3">
          <Badge variant="accent">Interactive Tour</Badge>
          <span className="hidden sm:inline-block text-xs font-mono text-foreground-muted">
            {videoStatus === "ready" && !isMobile
              ? "● Video Scrub Active"
              : "● Cinematic Photographic Mode"}
          </span>
        </div>

        {/* Audio Mute/Unmute if video */}
        {videoStatus === "ready" && !isMobile && (
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="flex items-center space-x-2 text-xs font-mono text-foreground-secondary hover:text-accent bg-background/80 border border-border px-3 py-1.5 transition-colors"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-accent" />
                <span>Audio Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-accent" />
                <span>Audio Active</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* 3. Center Narrative Overlays */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none p-6 sm:p-12">
        <div className="max-w-4xl text-center mx-auto space-y-6">
          {/* Scene Tag */}
          <div className="transition-all duration-500 transform translate-y-0 opacity-100">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent bg-background/80 border border-accent/30 px-3.5 py-1">
              {activeScene.tag}
            </span>
          </div>

          {/* Scene Headline */}
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-foreground font-black leading-[1.0] drop-shadow-2xl transition-all duration-700">
            {activeScene.title}
          </h2>

          {/* Scene Subtitle */}
          <p className="text-base sm:text-xl md:text-2xl text-foreground-secondary font-light max-w-2xl mx-auto leading-relaxed transition-all duration-700">
            {activeScene.subtitle}
          </p>

          {/* Final CTA Button on Final Scene */}
          {activeSceneIndex === scenes.length - 1 && (
            <div className="pt-6 pointer-events-auto transition-all duration-500 animate-fade-in">
              <Button href="/contact" variant="primary" size="xl" className="shadow-2xl group">
                <span>BOOK YOUR FREE SESSION</span>
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* 4. Bottom HUD: Scene Timeline Stepper & Progress Bar */}
      <div className="absolute bottom-8 left-6 right-6 sm:left-12 sm:right-12 z-20 pointer-events-auto">
        {/* Timeline Dots */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex space-x-2 sm:space-x-3">
            {scenes.map((s, idx) => (
              <div
                key={s.id}
                className={`h-1.5 transition-all duration-300 ${
                  idx === activeSceneIndex
                    ? "w-8 sm:w-12 bg-accent"
                    : idx < activeSceneIndex
                    ? "w-4 sm:w-6 bg-foreground"
                    : "w-4 sm:w-6 bg-border"
                }`}
              />
            ))}
          </div>

          <div className="text-xs font-mono text-foreground-muted flex items-center space-x-3">
            <span className="text-accent font-bold">
              {Math.round(scrollProgress * 100)}%
            </span>
            <span className="hidden sm:inline">| Scroll to Navigate Tour</span>
          </div>
        </div>

        {/* Progress Bar Line */}
        <div className="w-full h-1 bg-border/80 overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-150 ease-out"
            style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
          />
        </div>
      </div>
    </div>
  );
}
