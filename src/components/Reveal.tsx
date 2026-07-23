import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export function SplitReveal({
  as: Tag = "h2",
  children,
  className = "",
  delay = 0,
}: {
  as?: any;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const split = new SplitType(ref.current, { types: "lines,words", tagName: "span" });
    gsap.set(split.words, { yPercent: 110 });
    const st = gsap.to(split.words, {
      yPercent: 0,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.045,
      delay,
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
      },
    });
    return () => {
      st.scrollTrigger?.kill();
      st.kill();
      split.revert();
    };
  }, [delay]);
  return (
    <Tag ref={ref as any} className={className}>
      {children}
    </Tag>
  );
}

export function FadeIn({
  children,
  className = "",
  y = 24,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    gsap.set(el, { opacity: 0, y });
    const st = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "expo.out",
      delay,
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
    return () => {
      st.scrollTrigger?.kill();
      st.kill();
    };
  }, [y, delay]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function ClipReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    gsap.set(el, { clipPath: "inset(0 0 100% 0)" });
    const st = gsap.to(el, {
      clipPath: "inset(0 0 0% 0)",
      duration: 1.3,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
    return () => {
      st.scrollTrigger?.kill();
      st.kill();
    };
  }, []);
  return (
    <div ref={ref} className={className} style={{ willChange: "clip-path" }}>
      {children}
    </div>
  );
}

export function Magnetic({
  children,
  className = "",
  strength = 0.3,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
} & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
    };
    const onLeave = () => {
      el.style.transform = "translate3d(0,0,0)";
    };
    const parent = el.parentElement!;
    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    return () => {
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);
  return (
    <div ref={ref} className={`magnetic ${className}`} {...rest}>
      {children}
    </div>
  );
}
