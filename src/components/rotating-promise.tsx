import { useEffect, useState } from 'react';

const promises = ['Sur mesure', '100% vous', '100% local', 'Clé en main', 'Sans surprise', 'Pensé pour vous'];

export function RotatingPromise() {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const update = () => {
      setReducedMotion(media.matches);
      if (media.matches) setPrevious(null);
    };
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setPrevious(index);
      setIndex((index + 1) % promises.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, index]);

  return <div className="rotating-promise">
    <div className="promise-word" aria-live="off">
      {promises.map(word => <span className="promise-sizer" aria-hidden="true" key={word}>{word}</span>)}
      {previous !== null && !reducedMotion && <span key={`exit-${previous}`} className="promise-outgoing" aria-hidden="true">{promises[previous]}</span>}
      <strong key={index} className={previous !== null && !reducedMotion ? 'promise-current promise-entering' : 'promise-current'}>{promises[index]}</strong>
    </div>
    <p>Des solutions adaptées à votre activité</p>
  </div>;
}
