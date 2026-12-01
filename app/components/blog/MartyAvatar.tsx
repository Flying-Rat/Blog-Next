"use client";

import { useEffect, useRef, useState } from "react";

interface MartyAvatarProps {
  className?: string;
  /** Accessible name; without one the avatar is decorative. */
  label?: string;
}

/** Marty's avatar as the studio site draws it: the assistant's orb. Its motion runs only on screen. */
export function MartyAvatar({ className = "", label }: MartyAvatarProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      data-live={inView}
      className={`orb block shrink-0 ${className}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <span className="orb-field">
        <span className="orb-disc orb-disc-1" />
        <span className="orb-disc orb-disc-2" />
        <span className="orb-disc orb-disc-3" />
        <span className="orb-core" />
      </span>
      <span className="orb-lens" />
    </span>
  );
}
