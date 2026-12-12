import { useEffect, useMemo, useRef, useState } from 'react';
import { profile, travels, collaborators, projects } from '../data/portfolio';

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function ClosingTilesSphere() {
  const sphereRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const rotation = useRef(0);
  const velocity = useRef(0);
  const lastX = useRef(0);
  const reduceMotion = useRef(false);

  const tiles = useMemo(() => [
    { kind: 'image', src: profile.heroImage, title: 'THE PERSON BEHIND THE WORK', tag: 'SADMAN BIN RASHID' },
    ...travels.map((item) => ({ kind: 'image', src: item.image, title: item.country, tag: item.region })),
    ...collaborators.map((item) => ({ kind: 'logo', src: item.logo, title: item.name, tag: item.context })),
    ...projects.map((item) => ({ kind: 'project', title: item.title, tag: item.category, number: item.number })),
  ], []);

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let previous = performance.now();

    const animate = (now) => {
      const delta = Math.min((now - previous) / 1000, 0.04);
      previous = now;
      if (!dragging && !reduceMotion.current) {
        rotation.current += delta * 7.5 + velocity.current;
        velocity.current *= 0.94;
      }
      if (sphereRef.current) {
        sphereRef.current.style.transform = `rotateX(-9deg) rotateY(${rotation.current}deg)`;
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [dragging]);

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    setDragging(true);
    lastX.current = event.clientX;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragging) return;
    const delta = event.clientX - lastX.current;
    lastX.current = event.clientX;
    rotation.current += delta * 0.42;
    velocity.current = delta * 0.018;
  };

  const stopDragging = () => setDragging(false);

  return (
    <section className="closing-contact" id="contact" aria-labelledby="closing-title">
      <div className="closing-grid" aria-hidden="true" />
      <div className="closing-orbit closing-orbit-one" aria-hidden="true" />
      <div className="closing-orbit closing-orbit-two" aria-hidden="true" />

      <div className="closing-topline">
        <span><i /> 07 — CONTACT / OPEN CHANNEL</span>
        <span>DHAKA, BANGLADESH · AVAILABLE FOR THE RIGHT PROJECT</span>
      </div>

      <div
        className={`closing-sphere-stage${dragging ? ' is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onLostPointerCapture={stopDragging}
        aria-label="Interactive rotating sphere containing portfolio projects and experiences. Drag to rotate."
      >
        <div className="closing-sphere" ref={sphereRef}>
          {tiles.map((tile, index) => {
            const lat = Math.asin(-1 + (2 * (index + 0.5)) / tiles.length);
            const lon = Math.PI * (1 + Math.sqrt(5)) * index;
            const style = {
              transform: `translate(-50%, -50%) rotateY(${lon}rad) rotateX(${-lat}rad) translateZ(var(--closing-sphere-depth))`,
            };
            return (
              <article className={`closing-tile closing-tile-${tile.kind}`} key={`${tile.title}-${index}`} style={style}>
                {tile.src ? <img src={tile.src} alt="" loading="lazy" draggable="false" /> : null}
                {tile.kind === 'project' && (
                  <div className="closing-project-art">
                    <span>{tile.number} / SELECTED WORK</span>
                    <strong>{tile.title}</strong>
                    <small>{tile.tag}</small>
                    <b>↗</b>
                  </div>
                )}
                {tile.kind === 'logo' && <span className="closing-tile-caption">{tile.title}</span>}
              </article>
            );
          })}
        </div>
        <span className="closing-drag-hint"><span>↔</span> DRAG TO EXPLORE</span>
      </div>

      <div className="closing-copy">
        <span className="closing-eyebrow">SOMETHING GOOD STARTS WITH A CONVERSATION</span>
        <h2 id="closing-title">HAVE AN IDEA?<br /><em>LET'S TALK.</em></h2>
        <p>Research, technology, creative thinking — let's make something that matters.</p>
        <a className="closing-cta" href={`mailto:${profile.email}?subject=${encodeURIComponent('Let’s talk about a project')}`}>
          <span className="closing-cta-text"><strong>START A CONVERSATION</strong><small>{profile.email}</small></span>
          <span className="closing-cta-arrow">↗</span>
        </a>
      </div>

      <div className="closing-bottom">
        <div><span>{profile.location}</span><a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a></div>
        <div className="closing-socials">
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a>
          <a href={profile.links.github} target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
          <a href={profile.links.facebook} target="_blank" rel="noreferrer">FACEBOOK <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
