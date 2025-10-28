import { useEffect, useRef, useState } from 'react';

interface UseIntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
  staggerDelay?: number;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
) {
  const {
    threshold = 0.2,
    rootMargin = '0px',
    staggerDelay = 80
  } = options;
  
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<number>(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggered) {
            // Apply stagger delay based on index
            setTimeout(() => {
              setIsVisible(true);
              setHasTriggered(true);
            }, indexRef.current * staggerDelay);
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, staggerDelay, hasTriggered]);

  const setIndex = (index: number) => {
    indexRef.current = index;
  };

  return {
    elementRef,
    isVisible,
    setIndex
  };
}