import { useState, useEffect, useCallback, useRef } from 'react';

const fleetImages = [
  { src: '/images/fleet/112.webp', width: 800, height: 533, alt: 'Fully loaded HiLo Heating & Air service truck ready for HVAC repair in Orange County' },
  { src: '/images/fleet/12.webp', width: 1024, height: 821, alt: 'HiLo HVAC truck stocked with parts for same-day AC repair and heating service' },
  { src: '/images/fleet/6666.webp', width: 1024, height: 683, alt: 'HiLo Heating & Air dispatch fleet ready to service Orange County & LA' },
];

const AUTO_ADVANCE_MS = 2000;
const PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

export default function FleetSlider() {
  const [index, setIndex] = useState(0);
  const [extrasReady, setExtrasReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const timer = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const go = useCallback((next: number) => {
    setIndex((next + fleetImages.length) % fleetImages.length);
  }, []);

  // Load the other slides only when the slider is near the viewport and the page is idle.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let idleId: number | null = null;
    let timeoutId: number | null = null;
    let obs: IntersectionObserver | null = null;
    const loadExtras = () => setExtrasReady(true);
    const schedule = () => {
      if ('requestIdleCallback' in window) {
        idleId = (window as any).requestIdleCallback(loadExtras, { timeout: 1500 });
      } else {
        timeoutId = window.setTimeout(loadExtras, 400);
      }
    };
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setVisible(true);
              schedule();
              obs?.disconnect();
              obs = null;
            }
          }
        },
        { rootMargin: '250px 0px' },
      );
      obs.observe(el);
    } else {
      setVisible(true);
      schedule();
    }
    return () => {
      obs?.disconnect();
      if (idleId !== null && 'cancelIdleCallback' in window) (window as any).cancelIdleCallback(idleId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      if (!extrasReady) return;
      setIndex((i) => (i + 1) % fleetImages.length);
    }, AUTO_ADVANCE_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [visible, extrasReady]);

  const restartTimer = useCallback(() => {
    if (!visible || !extrasReady) return;
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % fleetImages.length);
    }, AUTO_ADVANCE_MS);
  }, [visible, extrasReady]);

  return (
    <div
      ref={rootRef}
      className="relative w-full h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-xl border border-slate-100 group"
      onMouseEnter={() => { if (timer.current) window.clearInterval(timer.current); }}
      onMouseLeave={restartTimer}
    >
      {fleetImages.map((img, i) => (
        <img
          key={img.src}
          src={(i === 0 || extrasReady) ? img.src : PLACEHOLDER}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'} ${i === 0 ? 'scale-105' : ''}`}
        />
      ))}

      <button
        type="button"
        aria-label="Previous image"
        onClick={() => { restartTimer(); go(index - 1); }}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-brand-red transition-all opacity-70 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={() => { restartTimer(); go(index + 1); }}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-brand-red transition-all opacity-70 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
      </button>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-0.5">
        {fleetImages.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => { restartTimer(); setIndex(i); }}
            className="flex h-6 min-w-6 items-center justify-center px-0.5"
          >
            <span
              aria-hidden="true"
              className={`block h-2 rounded-full transition-colors duration-300 ${i === index ? 'w-7 bg-brand-red' : 'w-2 bg-white/70 hover:bg-white'}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
