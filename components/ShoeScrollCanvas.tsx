"use client";

import { useEffect, useMemo, useRef } from "react";
import { useScroll } from "framer-motion";
import type { Shoe } from "@/data/shoes";

interface ShoeScrollCanvasProps {
  shoe: Shoe;
  heroMode?: boolean; // NEW — autoplay fullscreen for hero background
}

const frameCount = 120;
type IdleCapableWindow = Window &
  typeof globalThis & {
    requestIdleCallback?: (callback: IdleRequestCallback) => number;
  };

export function ShoeScrollCanvas({ shoe, heroMode = false }: ShoeScrollCanvasProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number>();
  const loadedCountRef = useRef(0);
  const userHasScrolledRef = useRef(false);
  const autoplayStartRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroMode ? undefined : sectionRef,
    offset: ["start start", "end end"]
  });

  const framePaths = useMemo(
    () => Array.from({ length: frameCount }, (_, i) => `${shoe.folderPath}/${i + 1}.webp`),
    [shoe.folderPath]
  );

  const getJpgFallbackPath = (index: number) =>
    `/images/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;

  useEffect(() => {
    let cancelled = false;
    const preload: HTMLImageElement[] = new Array(frameCount);
    imagesRef.current = preload;
    loadedCountRef.current = 0;

    const loadFrame = (index: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          loadedCountRef.current += 1;
          resolve();
        };
        img.onerror = () => {
          if (!img.src.includes("ezgif-frame-")) {
            img.src = getJpgFallbackPath(index);
            return;
          }
          resolve();
        };
        img.src = framePaths[index];
        preload[index] = img;
      });

    const loadCriticalFrames = async () => {
      const priority = [0, 1, 2, 10, 20, 30, 40, 50, 60, 75, 90, 105, 119];
      await Promise.all(priority.map((i) => loadFrame(i)));
    };

    const loadRemainingFrames = async () => {
      const pending = Array.from({ length: frameCount }, (_, i) => i).filter(
        (i) => !preload[i]
      );
      for (const i of pending) {
        if (cancelled) break;
        await loadFrame(i);
      }
    };

    void loadCriticalFrames().then(() => {
      if (cancelled) return;
      const requestIdle = (window as IdleCapableWindow).requestIdleCallback;
      if (requestIdle) {
        requestIdle(() => { void loadRemainingFrames(); });
      } else {
        setTimeout(() => { void loadRemainingFrames(); }, 30);
      }
    });

    return () => { cancelled = true; };
  }, [framePaths]);

  useEffect(() => {
    const drawFrame = (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const image = imagesRef.current[frameIndex];

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (image && image.complete && image.naturalWidth > 0) {
        const scale = Math.max(
          canvas.width / image.naturalWidth,
          canvas.height / image.naturalHeight
        );
        const x = (canvas.width - image.naturalWidth * scale) / 2;
        const y = (canvas.height - image.naturalHeight * scale) / 2;
        ctx.drawImage(image, x, y, image.naturalWidth * scale, image.naturalHeight * scale);
      } else {
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(255,255,255,0.4)";
        ctx.font = "900 100px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("👟", canvas.width / 2, canvas.height / 2);
      }
    };

    const resolveFrameIndex = (time: number) => {
      // HERO MODE — pure autoplay loop, ignore scroll completely
      if (heroMode) {
        if (autoplayStartRef.current === null) {
          autoplayStartRef.current = time;
        }
        const elapsed = time - autoplayStartRef.current;
        const autoplayDuration = 4000; // slower = more cinematic
        const autoplayProgress = (elapsed % autoplayDuration) / autoplayDuration;
        return Math.round(autoplayProgress * (frameCount - 1));
      }

      // SCROLL MODE — existing behavior
      const scrollProgress = Math.min(1, Math.max(0, scrollYProgress.get()));
      if (scrollProgress > 0.003) {
        userHasScrolledRef.current = true;
      }

      if (userHasScrolledRef.current) {
        return Math.round(scrollProgress * (frameCount - 1));
      }

      if (autoplayStartRef.current === null) {
        autoplayStartRef.current = time;
      }
      const elapsed = time - autoplayStartRef.current;
      const autoplayDuration = 3200;
      const autoplayProgress = (elapsed % autoplayDuration) / autoplayDuration;
      return Math.round(autoplayProgress * (frameCount - 1));
    };

    const renderLoop = (time: number) => {
      const frameIndex = resolveFrameIndex(time);
      drawFrame(frameIndex);
      rafRef.current = requestAnimationFrame(renderLoop);
    };

    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * pixelRatio);
      canvas.height = Math.floor(window.innerHeight * pixelRatio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const frameIndex = Math.round(
        Math.min(1, Math.max(0, scrollYProgress.get())) * (frameCount - 1)
      );
      drawFrame(frameIndex);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        if (rafRef.current == null) {
          rafRef.current = requestAnimationFrame(renderLoop);
        }
      } else if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = undefined;
      }
    };

    userHasScrolledRef.current = false;
    autoplayStartRef.current = null;
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    rafRef.current = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafRef.current ?? 0);
      rafRef.current = undefined;
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [scrollYProgress, heroMode]);

  // HERO MODE — renders as absolute fullscreen background
  if (heroMode) {
    return (
      <div className="absolute inset-0">
        <canvas
          ref={canvasRef}
          className="h-full w-full opacity-60"
        />
      </div>
    );
  }

  // SCROLL MODE — original sticky scroll section
  return (
    <section ref={sectionRef} className="relative h-[380vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
    </section>
  );
}