import { useEffect, useRef } from 'react';
import { testimonials, site, seo } from '../data/site';

function StarRow() {
  return (
    <span className="text-flame tracking-wider" aria-label="5 estrellas">
      ★★★★★
    </span>
  );
}

/** @param {import('../data/site').testimonials[number] & { featured?: boolean }} props */
function TestimonialCard({ quote, author, role, initials, image, featured = false }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-card-border transition-all duration-300 hover:border-flame/25 ${
        featured ? 'md:row-span-2 md:min-h-[320px]' : 'min-h-[280px]'
      }`}
    >
      {image && (
        <>
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-55"
          />
          <div className="absolute inset-0 bg-linear-to-t from-midnight via-midnight/90 to-midnight/40" />
        </>
      )}
      <div className="relative z-10 flex h-full min-h-[280px] flex-col p-6">
        <StarRow />
        <blockquote className="mt-4 flex-1 font-display text-lg italic leading-relaxed text-white/95 md:text-xl">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-flame/30 bg-flame/25 text-sm font-bold text-flame backdrop-blur-sm">
            {initials}
          </span>
          <div>
            <p className="text-sm font-semibold">{author}</p>
            <p className="text-xs text-muted">{role}</p>
          </div>
        </footer>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let offset = 0;
    let raf = 0;

    const step = () => {
      offset += 0.25;
      if (offset >= track.scrollWidth / 2) offset = 0;
      track.style.transform = `translateX(-${offset}px)`;
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const duplicated = [...testimonials, ...testimonials];

  return (
    <section id="testimonios" className="relative overflow-hidden px-4 py-24 sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(255,87,34,0.08)_0%,transparent_50%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 text-center" data-reveal>
          <span className="inline-flex rounded-full border border-flame/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-flame">
            Lo que dicen
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            La gente <span className="text-gradient-flame">ya lo sabe</span>
          </h2>
        </div>

        <div className="mb-8 hidden gap-4 md:grid md:grid-cols-3 md:auto-rows-fr" data-reveal-stagger>
          {testimonials.map((t) => (
            <TestimonialCard key={t.author} {...t} />
          ))}
        </div>

        <div className="md:hidden">
          <div className="overflow-hidden">
            <div ref={trackRef} className="flex w-max gap-4 will-change-transform">
              {duplicated.map((t, i) => (
                <div key={`${t.author}-${i}`} className="w-[min(85vw,320px)] shrink-0">
                  <TestimonialCard {...t} featured={t.featured} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <article className="relative mx-auto mt-8 max-w-md overflow-hidden rounded-2xl border border-card-border glow-flame" data-reveal="scale-in">
          <img
            src={seo.defaultImage}
            alt=""
            loading="lazy"
            decoding="async"
            width="600"
            height="400"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-linear-to-t from-midnight via-midnight/90 to-midnight/60" />
          <div className="relative z-10 p-8 text-center">
            <StarRow />
            <p className="mt-2 font-display text-5xl font-bold text-gradient-flame">
              {site.rating}
            </p>
            <p className="mt-1 text-sm text-muted">Promedio en Google Reviews</p>
          </div>
        </article>
      </div>
    </section>
  );
}
