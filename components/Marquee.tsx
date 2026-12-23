"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const DEFAULT_ITEMS = [
  "QA",
  "AUTOMATION",
  "JAVA",
  "PLAYWRIGHT",
  "RESTASSURED",
  "API TESTING",
  "JIRA",
  "SQL",
  "GITHUB ACTIONS",
];

type MarqueeProps = {
  items?: string[];
  reverse?: boolean;
  variant?: "blood" | "cobalt";
};

export default function Marquee({
  items = DEFAULT_ITEMS,
  reverse = false,
  variant = "blood",
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(trackRef.current, {
        xPercent: reverse ? 50 : -50,
        ease: "none",
        duration: 28,
        repeat: -1,
      });
    });
    return () => mm.revert();
  }, [reverse]);

  return (
    <div
      className={`overflow-hidden border-y-3 border-ink py-3 ${
        variant === "blood" ? "bg-blood" : "bg-cobalt"
      }`}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="flex shrink-0 items-center gap-6 pr-6"
            aria-hidden={index >= items.length}
          >
            <span className="font-display text-2xl uppercase tracking-wide text-paper sm:text-3xl">
              {item}
            </span>
            <span className="text-2xl text-chrome" aria-hidden>
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
