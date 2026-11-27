import { RefObject, useEffect, useState } from "react";

interface UseElementIntersectsScreenOptions {
  triggerOnce?: boolean;
  threshold?: number;
}

export const useElementIntersectsScreen = (
  ref: RefObject<HTMLElement | null>,
  options: UseElementIntersectsScreenOptions = {},
) => {
  const { triggerOnce = true, threshold = 0.12 } = options;
  const [intersecting, setIntersecting] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          if (triggerOnce && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!triggerOnce) {
          setIntersecting(false);
        }
      },
      { threshold },
    );

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
    };
  }, [ref, triggerOnce, threshold]);

  return { intersecting };
};
