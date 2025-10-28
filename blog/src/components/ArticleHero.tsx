import { useState, useEffect } from 'react';
import heroImage from '../assets/5f54f7515c66e63070725fe724525cb759334605.png';

interface ArticleHeroProps {
  width?: 'content' | 'full-bleed';
  overlay?: boolean;
  parallax?: boolean;
  alt?: string;
}

export function ArticleHero({ 
  width = 'content', 
  overlay = true, 
  parallax = true,
  alt = "Flowy se presenta: '¡Hola! soy Flowy'"
}: ArticleHeroProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Trigger load animation
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!parallax) return;

    const handleScroll = () => {
      // Check for reduced motion preference
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [parallax]);

  const parallaxTransform = parallax && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? `translateY(${Math.min(scrollY * 0.2, 8)}px)`
    : 'translateY(0)';

  const containerClasses = width === 'content' 
    ? 'max-w-[840px] mx-auto px-4 sm:px-6 lg:px-8' 
    : 'w-full';

  const heroClasses = `
    relative overflow-hidden bg-gray-100
    ${width === 'content' 
      ? 'rounded-xl sm:rounded-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.08)]' 
      : 'rounded-none sm:rounded-xl'
    }
    ${width === 'content' 
      ? 'h-[240px] sm:h-[360px] md:h-[480px] lg:h-[560px]' 
      : 'h-[240px] sm:h-[360px] md:h-[480px] lg:h-[560px]'
    }
    ${width === 'content' 
      ? 'sm:max-w-[680px] lg:max-w-[840px] mx-auto' 
      : ''
    }
    ${isLoaded 
      ? 'opacity-100 scale-100' 
      : 'opacity-0 scale-[1.02]'
    }
    transition-all duration-[360ms] cubic-bezier(0.4, 0, 0.2, 1)
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={`${containerClasses} mt-3 sm:mt-4 mb-4 sm:mb-6 md:mb-8`}>
      <div 
        className={heroClasses}
        style={{ 
          transform: parallaxTransform,
          border: overlay ? '1px solid rgba(232, 223, 252, 0.4)' : 'none'
        }}
      >
        {/* Imagen de fondo */}
        <div 
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundPosition: '32% 45%', // Focal point en el personaje
            transform: parallaxTransform
          }}
        />
        
        {/* Overlay gradiente sutil para legibilidad */}
        {overlay && (
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, rgba(0,0,0,0) 70%, rgba(0,0,0,0.12) 100%)'
            }}
          />
        )}
      </div>
    </div>
  );
}

// Variantes predefinidas para facilitar el uso
export function ArticleHeroContent(props: Omit<ArticleHeroProps, 'width'>) {
  return <ArticleHero {...props} width="content" />;
}

export function ArticleHeroFullBleed(props: Omit<ArticleHeroProps, 'width'>) {
  return <ArticleHero {...props} width="full-bleed" />;
}

export function ArticleHeroNoOverlay(props: Omit<ArticleHeroProps, 'overlay'>) {
  return <ArticleHero {...props} overlay={false} />;
}

export function ArticleHeroNoParallax(props: Omit<ArticleHeroProps, 'parallax'>) {
  return <ArticleHero {...props} parallax={false} />;
}
