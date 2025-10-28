import { useEffect, useRef } from 'react';

export function useScrollReveal(threshold = 0.1, staggerDelay = 80) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const blocks = element.querySelectorAll('.article-block');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, index * staggerDelay);
          }
        });
      },
      {
        threshold,
        rootMargin: '-10% 0% -10% 0%'
      }
    );

    blocks.forEach((block) => {
      observer.observe(block);
    });

    return () => {
      blocks.forEach((block) => {
        observer.unobserve(block);
      });
    };
  }, [threshold, staggerDelay]);

  return ref;
}