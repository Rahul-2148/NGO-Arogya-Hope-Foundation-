"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapHeroAnimations() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const missionCardRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      // Create golden particle effect
      const particleContainer = particlesRef.current;
      if (particleContainer) {
        for (let i = 0; i < 12; i++) {
          const particle = document.createElement("div");
          particle.className = "golden-particle";
          particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 60 + 40}px;
            height: ${Math.random() * 60 + 40}px;
            background: radial-gradient(circle, rgba(193, 154, 95, 0.8), transparent);
            border-radius: 50%;
            filter: blur(${Math.random() * 20 + 15}px);
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            pointer-events: none;
          `;
          particleContainer.appendChild(particle);

          // Animate each particle
          gsap.to(particle, {
            duration: Math.random() * 6 + 8,
            x: (Math.random() - 0.5) * 400,
            y: (Math.random() - 0.5) * 400,
            opacity: 0,
            repeat: -1,
            ease: "sine.inOut",
          });

          // Rotation animation
          gsap.to(particle, {
            duration: Math.random() * 20 + 30,
            rotation: 360,
            repeat: -1,
            ease: "none",
          });
        }
      }

      // Hero entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Badge entrance
      tl.to(
        badgeRef.current,
        {
          duration: 0.8,
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        },
        0,
      );

      // Title text reveal (manual per-character split + stagger)
      if (titleRef.current) {
        const titleText = titleRef.current.innerText || "";
        // clear current content
        titleRef.current.innerHTML = "";

        const charNodes: HTMLElement[] = [];
        for (let i = 0; i < titleText.length; i++) {
          const ch = titleText[i];
          const span = document.createElement("span");
          span.className = "hero-char";
          span.style.display = "inline-block";
          span.style.whiteSpace = "pre";
          span.textContent = ch === " " ? "\u00A0" : ch;
          titleRef.current.appendChild(span);
          charNodes.push(span);
        }

        if (charNodes.length) {
          tl.fromTo(
            charNodes,
            { opacity: 0, y: 20 },
            {
              duration: 1.2,
              opacity: 1,
              y: 0,
              stagger: 0.03,
              ease: "power3.out",
            },
            0.2,
          );
        }
      }

      // Subtitle fade in
      tl.to(
        subtitleRef.current,
        {
          duration: 0.8,
          opacity: 1,
          y: 0,
        },
        0.5,
      );

      // Buttons and stats stagger
      const buttonNodes = buttonsRef.current?.querySelectorAll("*");
      if (buttonNodes && buttonNodes.length) {
        tl.to(
          buttonNodes as unknown as HTMLElement[],
          {
            duration: 0.6,
            opacity: 1,
            y: 0,
            stagger: 0.1,
          },
          0.7,
        );
      }

      const statsNodes = statsRef.current?.querySelectorAll(".surface-card");
      if (statsNodes && statsNodes.length) {
        tl.to(
          statsNodes as unknown as HTMLElement[],
          {
            duration: 0.6,
            opacity: 1,
            y: 0,
            stagger: 0.08,
          },
          0.8,
        );
      }

      // Mission card with glow effect
      tl.to(
        missionCardRef.current,
        {
          duration: 1,
          opacity: 1,
          scale: 1,
          filter: "drop-shadow(0 30px 80px rgba(74, 222, 128, 0.15))",
        },
        0.5,
      );

      // Parallax on scroll for hero elements
      if (titleRef.current && subtitleRef.current) {
        gsap.to(titleRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1.5,
            markers: false,
          },
          y: 100,
          opacity: 0.3,
        });

        gsap.to(subtitleRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 2,
            markers: false,
          },
          y: 150,
          opacity: 0.1,
        });
      }

      // Floating animation for mission card
      gsap.to(missionCardRef.current, {
        duration: 4,
        y: -15,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Hover effect on buttons
      const buttons = buttonsRef.current?.querySelectorAll("button");
      buttons?.forEach((button) => {
        button.addEventListener("mouseenter", () => {
          gsap.to(button, {
            duration: 0.3,
            scale: 1.05,
            filter: "drop-shadow(0 15px 30px rgba(74, 222, 128, 0.2))",
          });
        });
        button.addEventListener("mouseleave", () => {
          gsap.to(button, {
            duration: 0.3,
            scale: 1,
            filter: "drop-shadow(0 5px 10px rgba(0, 0, 0, 0.1))",
          });
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Particle container */}
      <div
        ref={particlesRef}
        className="pointer-events-none fixed inset-0 overflow-hidden"
      />

      {/* Animated hero wrapper */}
      <div ref={heroRef} className="relative">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="surface-card inline-flex items-center gap-2 rounded-full border-emerald-200/80 px-4 py-2 text-sm opacity-0 blur-md dark:border-emerald-900/40"
          style={{ transform: "translateY(20px)" }}
        >
          {/* Badge content will be populated by parent */}
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl"
        >
          {/* Text will be animated in */}
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-muted-foreground mt-5 max-w-xl text-base leading-7 opacity-0 sm:text-lg"
          style={{ transform: "translateY(20px)" }}
        >
          {/* Subtitle content */}
        </p>

        {/* Buttons container */}
        <div ref={buttonsRef} className="mt-8 flex flex-wrap gap-3">
          {/* Buttons will be rendered by parent */}
        </div>

        {/* Stats container */}
        <div
          ref={statsRef}
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Stats will be rendered by parent */}
        </div>

        {/* Mission card */}
        <div
          ref={missionCardRef}
          className="mt-8 opacity-0"
          style={{ transform: "scale(0.95)" }}
        >
          {/* Mission card will be rendered by parent */}
        </div>
      </div>
    </>
  );
}
