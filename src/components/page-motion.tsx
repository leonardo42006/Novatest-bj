import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';

const revealSelector = [
  '.section-heading',
  '.objective',
  '.pillar',
  '.service-card',
  '.steps > article',
  '.project-card',
  '.reason',
  '.stat',
  '.testimonial',
  '.faq-layout',
  '.final-cta-inner',
  '.service-detail',
  '.included-item',
  '.price-card',
  '.comparison-wrap',
  '.about-intro > div',
  '.about-value',
  '.team-grid > article',
  '.team-banner > div',
  '.contact-layout > div',
  '.contact-info',
  '.project-detail-image',
  '.project-detail-layout',
  '.legal-content',
].join(',');

export function PageMotion() {
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.querySelector('main');
    if (!root || !('IntersectionObserver' in window)) return;
    const tracked = new Set<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('motion-visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px' },
    );

    const observeElements = () => {
      if (media.matches) return;
      const elements = Array.from(root.querySelectorAll<HTMLElement>(revealSelector));
      for (const element of elements) {
        if (tracked.has(element)) continue;
        tracked.add(element);
        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.9 || bounds.bottom <= 0) continue;

        const siblings = element.parentElement
          ? Array.from(element.parentElement.children).filter((item) => item.matches(revealSelector))
          : [];
        const index = Math.max(0, siblings.indexOf(element));
        element.style.setProperty('--motion-delay', `${Math.min(index, 3) * 65}ms`);
        element.classList.add('motion-reveal');
        observer.observe(element);
      }
    };
    const restoreVisibility = () => {
      if (!media.matches) { observeElements(); return; }
      observer.disconnect();
      for (const element of tracked) element.classList.add('motion-visible');
    };
    observeElements();
    const mutations = new MutationObserver(observeElements);
    mutations.observe(root, { childList: true, subtree: true });
    media.addEventListener('change', restoreVisibility);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      media.removeEventListener('change', restoreVisibility);
      for (const element of tracked) {
        element.classList.remove('motion-reveal', 'motion-visible');
        element.style.removeProperty('--motion-delay');
      }
    };
  }, [pathname]);

  return null;
}
