import { useEffect, useRef } from "react";

// Leave content visible until an off-screen section first enters the viewport.
export default function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        node.getBoundingClientRect().top < window.innerHeight) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add("reveal-once");
      observer.disconnect();
    }, { rootMargin: "0px 0px -24px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return ref;
}
