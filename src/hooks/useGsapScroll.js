import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useGsapScroll(containerRef) {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const scope = containerRef?.current || document.body;
    if (!scope) return undefined;

    const context = gsap.context(() => {
      gsap.utils.toArray('.gsap-hero-enter', scope).forEach((element) => {
        gsap.fromTo(element, { y: 18, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      });

      const revealGroups = [
        { selector: '.gsap-from-left', x: 0, y: 24, duration: 0.75 },
        { selector: '.gsap-from-right', x: 0, y: 24, duration: 0.75 },
        { selector: '.gsap-fade-up', x: 0, y: 28, duration: 0.7 },
      ];

      revealGroups.forEach(({ selector, x, y, duration }) => {
        gsap.utils.toArray(selector, scope).forEach((element) => {
          gsap.set(element, { x, y, opacity: 0 });
          gsap.to(element, {
            x: 0,
            y: 0,
            opacity: 1,
            duration,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
              invalidateOnRefresh: true,
            },
          });
        });
      });
    }, scope);

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      context.revert();
    };
  }, [containerRef, pathname]);
}
