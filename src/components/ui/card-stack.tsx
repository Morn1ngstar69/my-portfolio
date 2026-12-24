import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export type CardStackItem = {
  id: string | number;
  title: string;
  description?: string;
  imageSrc?: string;
  alt?: string;
};

export type CardStackProps<T extends CardStackItem> = {
  items: T[];
  activeIndex?: number;
  initialIndex?: number;
  maxVisible?: number;
  cardWidth?: number;
  cardHeight?: number;
  overlap?: number;
  spreadDeg?: number;
  perspectivePx?: number;
  depthPx?: number;
  tiltXDeg?: number;
  activeLiftPx?: number;
  activeScale?: number;
  inactiveScale?: number;
  springStiffness?: number;
  springDamping?: number;
  loop?: boolean;
  autoAdvance?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;
  showDots?: boolean;
  className?: string;
  onChangeIndex?: (index: number, item: T) => void;
  renderCard?: (item: T, state: { active: boolean }) => ReactNode;
};

function wrapIndex(index: number, length: number) {
  return length > 0 ? ((index % length) + length) % length : 0;
}

function signedOffset(index: number, activeIndex: number, length: number, loop: boolean) {
  const raw = index - activeIndex;
  if (!loop || length <= 1) return raw;

  const wrapped = raw > 0 ? raw - length : raw + length;
  return Math.abs(wrapped) < Math.abs(raw) ? wrapped : raw;
}

function DefaultCard({ item }: { item: CardStackItem }) {
  return (
    <div className="card-stack-default">
      {item.imageSrc ? (
        <img src={item.imageSrc} alt={item.alt || item.title} draggable={false} loading="lazy" />
      ) : (
        <div className="card-stack-empty">{item.title}</div>
      )}
      <div className="card-stack-default-caption">
        <strong>{item.title}</strong>
        {item.description && <span>{item.description}</span>}
      </div>
    </div>
  );
}

export function CardStack<T extends CardStackItem>({
  items,
  activeIndex: controlledIndex,
  initialIndex = 0,
  maxVisible = 7,
  cardWidth = 520,
  cardHeight = 320,
  overlap = 0.48,
  spreadDeg = 48,
  perspectivePx = 1100,
  depthPx = 140,
  tiltXDeg = 12,
  activeLiftPx = 22,
  activeScale = 1.03,
  inactiveScale = 0.94,
  springStiffness = 280,
  springDamping = 28,
  loop = true,
  autoAdvance = false,
  intervalMs = 6000,
  pauseOnHover = true,
  showDots = true,
  className = '',
  onChangeIndex,
  renderCard,
}: CardStackProps<T>) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState(cardWidth);
  const [internalIndex, setInternalIndex] = useState(() => wrapIndex(initialIndex, items.length));
  const [hovering, setHovering] = useState(false);
  const isControlled = controlledIndex !== undefined;
  const normalizeIndex = useCallback((index: number) => (
    loop ? wrapIndex(index, items.length) : Math.max(0, Math.min(items.length - 1, index))
  ), [items.length, loop]);
  const active = items.length
    ? normalizeIndex(isControlled ? controlledIndex : internalIndex)
    : 0;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const updateWidth = () => setAvailableWidth(Math.min(cardWidth, root.clientWidth || cardWidth));
    updateWidth();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }

    const observer = new ResizeObserver(updateWidth);
    observer.observe(root);
    return () => observer.disconnect();
  }, [cardWidth]);

  useEffect(() => {
    if (!isControlled) setInternalIndex((index) => normalizeIndex(index));
  }, [isControlled, normalizeIndex]);

  const select = useCallback((index: number) => {
    if (!items.length) return;
    const nextIndex = normalizeIndex(index);
    if (nextIndex === active) return;
    if (!isControlled) setInternalIndex(nextIndex);
    onChangeIndex?.(nextIndex, items[nextIndex]);
  }, [active, isControlled, items, normalizeIndex, onChangeIndex]);

  const previous = useCallback(() => select(active - 1), [active, select]);
  const next = useCallback(() => select(active + 1), [active, select]);

  useEffect(() => {
    if (!autoAdvance || reduceMotion || !items.length || (pauseOnHover && hovering)) return undefined;

    const timer = window.setInterval(next, Math.max(700, intervalMs));
    return () => window.clearInterval(timer);
  }, [active, autoAdvance, hovering, intervalMs, items.length, next, pauseOnHover, reduceMotion]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      previous();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      next();
    }
  };

  if (!items.length) return null;

  const visibleRadius = Math.floor(Math.max(1, maxVisible) / 2);
  const spacing = Math.max(10, Math.round(availableWidth * (1 - overlap)));
  const stepDegrees = visibleRadius > 0 ? spreadDeg / visibleRadius : 0;
  const renderedHeight = Math.round(availableWidth * cardHeight / cardWidth);
  const transition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: springStiffness, damping: springDamping };
  const canGoPrevious = loop || active > 0;
  const canGoNext = loop || active < items.length - 1;

  return (
    <div
      ref={rootRef}
      className={`card-stack ${className}`.trim()}
      role="group"
      aria-label="SEO result cards"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        className="card-stack-stage"
        style={{ height: Math.max(320, renderedHeight + 72) }}
      >
        <div
          className="card-stack-perspective"
          style={{ perspective: `${perspectivePx}px` }}
        >
          <AnimatePresence initial={false}>
            {items.map((item, index) => {
              const offset = signedOffset(index, active, items.length, loop);
              const distance = Math.abs(offset);
              if (distance > visibleRadius) return null;

              const isActive = offset === 0;
              const rotateZ = offset * stepDegrees;
              const x = offset * spacing;
              const y = distance * 10;
              const z = -distance * depthPx;
              const rotateX = isActive ? 0 : tiltXDeg;
              const scale = isActive ? activeScale : inactiveScale;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  className={`card-stack-card ${isActive ? 'is-active' : ''}`}
                  style={{
                    width: availableWidth,
                    height: renderedHeight,
                    left: '50%',
                    marginLeft: -availableWidth / 2,
                    zIndex: 100 - distance,
                    transformStyle: 'preserve-3d',
                  }}
                  initial={reduceMotion ? false : { opacity: 0, y: y + 40, x, rotateZ, rotateX, scale }}
                  animate={{ opacity: 1, x, y: y + (isActive ? -activeLiftPx : 0), rotateZ, rotateX, scale }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: y + 40, scale: scale * 0.96 }}
                  transition={transition}
                  drag={isActive && !reduceMotion ? 'x' : false}
                  dragConstraints={isActive && !reduceMotion ? { left: 0, right: 0 } : undefined}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > Math.min(160, availableWidth * 0.22) || info.velocity.x > 650) previous();
                    else if (info.offset.x < -Math.min(160, availableWidth * 0.22) || info.velocity.x < -650) next();
                  }}
                  onClick={() => select(index)}
                  aria-label={`${isActive ? 'Current' : 'Show'} slide ${index + 1}: ${item.title}`}
                  aria-pressed={isActive}
                  tabIndex={distance <= visibleRadius ? 0 : -1}
                >
                  <div
                    className="card-stack-card-content"
                    style={{ transform: `translateZ(${z}px)`, transformStyle: 'preserve-3d' }}
                  >
                    {renderCard ? renderCard(item, { active: isActive }) : <DefaultCard item={item} />}
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {showDots && (
        <div className="card-stack-dots" aria-label="Choose a card">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={index === active ? 'is-active' : ''}
              onClick={() => select(index)}
              aria-label={`Go to ${item.title}`}
              aria-current={index === active ? 'true' : undefined}
            />
          ))}
          <div className="card-stack-transport">
            <button type="button" onClick={previous} disabled={!canGoPrevious} aria-label="Previous card">←</button>
            <button type="button" onClick={next} disabled={!canGoNext} aria-label="Next card">→</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CardStack;
