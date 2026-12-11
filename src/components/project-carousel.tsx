import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { projects } from '@/lib/site-data';

function Card({ project }: { project: (typeof projects)[number] }) {
  return <Link className="project-card carousel-project-card" to="/realisations/$slug" params={{ slug: project.slug }}>
    <div className="carousel-card-inner">
      <div className="project-image-wrap">
        {project.image ? <img src={project.image} alt={`${project.name} : ${project.subtitle}`} loading="lazy" width="600" height="700"/> : <div className="project-image-placeholder" role="img" aria-label={`${project.name} : ${project.subtitle}`}><span>{project.category}</span><strong>{project.name}</strong></div>}
      </div>
      <div className="project-info"><div className="carousel-project-copy"><div className="carousel-project-title"><h3>{project.subtitle}</h3><ArrowUpRight aria-hidden="true"/></div><p>{project.category} · {project.name}</p></div></div>
    </div>
  </Link>;
}

function ProjectRow({ items, row, reverse = false }: { items: typeof projects; row: number; reverse?: boolean }) {
  const [paused, setPaused] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const moved = useRef(false);
  const nudge = (direction: number) => {
    const element = viewport.current;
    if (!element) return;
    const cardWidth = element.querySelector('.carousel-project-card')?.getBoundingClientRect().width ?? 300;
    const gap = Number.parseFloat(getComputedStyle(element).getPropertyValue('--carousel-gap')) || 20;
    element.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' });
  };
  return <div className={`project-row${paused ? ' is-paused' : ''}`} onPointerDown={event => { startX.current = event.clientX; moved.current = false; if (event.pointerType !== 'mouse') setPaused(true); }} onPointerMove={event => { if (event.pointerType !== 'mouse' && Math.abs(event.clientX - startX.current) > 12) moved.current = true; }} onPointerUp={event => { const delta = event.clientX - startX.current; if (event.pointerType !== 'mouse' && Math.abs(delta) > 45) nudge(delta < 0 ? 1 : -1); if (event.pointerType !== 'mouse') setPaused(false); }} onPointerCancel={event => { if (event.pointerType !== 'mouse') setPaused(false); }}>
    <button className="carousel-arrow carousel-arrow-left" type="button" aria-label={`Faire défiler la ligne ${row} vers la gauche`} onClick={() => nudge(-1)}><ArrowLeft/></button>
    <div className="project-marquee" ref={viewport} onClick={event => { if (moved.current) { event.preventDefault(); moved.current = false; } }}>
      <div className={`project-marquee-track${reverse ? ' project-marquee-track-reverse' : ''}`}>
        {[0, 1].map(copy => <div className="project-marquee-group" key={copy}>{items.map(project => <Card key={`${copy}-${project.slug}`} project={project}/>)}</div>)}
      </div>
    </div>
    <button className="carousel-arrow carousel-arrow-right" type="button" aria-label={`Faire défiler la ligne ${row} vers la droite`} onClick={() => nudge(1)}><ArrowRight/></button>
  </div>;
}

export function ProjectCarousel() {
  const midpoint = Math.ceil(projects.length / 2);
  return <div className="project-carousel">
    <ProjectRow items={projects.slice(0, midpoint)} row={1}/>
    <ProjectRow items={projects.slice(midpoint)} row={2} reverse/>
  </div>;
}
