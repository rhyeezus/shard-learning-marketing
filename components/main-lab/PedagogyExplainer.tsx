'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { UsersRound, SlidersHorizontal, MessagesSquare, Monitor, type LucideIcon } from 'lucide-react';
import type { WorldTheme } from './theme';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Section 2 — Pedagogy. Dark ember-warm surface (#1E0F30). A sticky centred
 * heading anchors to the section top and masks everything that scrolls behind it
 * (its background matches the surface and it pins from the very top, so content
 * fully disappears once it passes the header — nothing peeks above it).
 *
 * Beats are alternating two-column rows: copy on one side, a product-screenshot
 * slot on the other. Swap the placeholder `<figure>` for a real <img> per beat.
 *
 * Copy + screenshots are placeholder — not final.
 */

const SURFACE = '#1E0F30';    // MUST match the section background (seamless mask).
const ACCENT = '#F97316';     // bold brand orange
const HEADING = '#ffffff';
const BODY = 'rgba(255,255,255,0.72)';

type Beat = {
  title: string;
  copy: string; // placeholder — not final marketing copy
  Icon: LucideIcon;
  chipCode?: string;
  shot?: string; // product screenshot src — swap in per beat
};

const BEATS: Beat[] = [
  {
    title: 'Whole-class, synchronous',
    copy: 'The room moves together, led by you, not thirty students drifting through separate self-paced tabs.',
    Icon: UsersRound,
    shot: '/product/classroom-lesson.webp',
  },
  {
    title: 'Teacher-paced',
    copy: 'You decide when a module goes live and when the class moves on. The lesson follows your teaching, not an algorithm.',
    Icon: SlidersHorizontal,
    shot: '/product/class-dashboard.webp',
  },
  {
    title: 'Collaborative by design',
    copy: 'Shared activities and class discussion are built into the pedagogy, not bolted on as an afterthought.',
    Icon: MessagesSquare,
    shot: '/product/curriculum-browser.webp',
  },
];

/** Product-screenshot slot — placeholder until real captures land (swap for <img>). */
function Shot({ shot, title }: { shot?: string; title: string }) {
  if (shot) {
    return (
      <div
        className="w-full rounded-2xl border overflow-hidden"
        style={{ borderColor: 'rgba(255,255,255,0.12)', backgroundColor: '#ffffff', aspectRatio: '16 / 9' }}
      >
        {/* object-cover, centred: fill the frame edge-to-edge (shots are only
            slightly wider than 16:9, so just a sliver is trimmed each side). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot} alt={title} className="w-full h-full object-cover object-center" />
      </div>
    );
  }
  return (
    <figure
      className="w-full aspect-video rounded-2xl border flex flex-col items-center justify-center gap-2"
      style={{ borderColor: 'rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.03)' }}
    >
      <Monitor className="size-7" style={{ color: `${ACCENT}99` }} strokeWidth={1.5} />
      <figcaption className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>Product screenshot</figcaption>
    </figure>
  );
}

export function PedagogyExplainer({ t }: { t: WorldTheme }) {
  void t; // section runs its own dark palette; theme kept for API symmetry

  const root = useRef<HTMLDivElement>(null);

  // Bring the beats to life on scroll: copy slides in from its own side, the
  // screenshot from the other (with a fade + slight scale), replaying each time
  // a beat enters. Desktop + motion only — mobile / reduced-motion leaves the
  // elements in their natural (fully visible) state, so nothing is hidden.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 768px)' }, (ctx) => {
        if (!(ctx.conditions as { desktop: boolean }).desktop) return;
        gsap.utils.toArray<HTMLElement>('[data-beat]', root.current).forEach((beat) => {
          const copy = beat.querySelector('[data-beat-copy]');
          const shot = beat.querySelector('[data-beat-shot]');
          const flip = beat.dataset.flip === '1';
          gsap.set(copy, { opacity: 0, x: flip ? 44 : -44 });
          gsap.set(shot, { opacity: 0, x: flip ? -44 : 44, scale: 0.95 });
          gsap
            .timeline({ scrollTrigger: { trigger: beat, start: 'top 80%', toggleActions: 'play none none reverse' } })
            .to(copy, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' })
            .to(shot, { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: 'power3.out' }, '-=0.45');
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      {/* Heading — a standard section header at the top of section 2 (no pinning:
          the sticky/pinned approaches kept fighting the hero's exit layout, so
          this is the reliable version). The orange top border marks the section
          boundary as it meets the hero above. */}
      <div
        className="relative z-20 text-center pt-[clamp(2rem,5vh,4rem)] pb-[clamp(2rem,5vh,4rem)]"
        style={{ background: SURFACE }}
      >
        {/* Orange seam — matches SectionSeam on the other sections. On the header
            (z-20) so it isn't hidden by the header's own background. */}
        <div className="absolute inset-x-0 top-0 h-0.5 pointer-events-none"
          style={{ background: `linear-gradient(90deg, transparent, ${ACCENT}dd, transparent)` }} />
        <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-4 reveal" style={{ color: ACCENT }}>
          Pedagogy-first
        </p>
        <h2 className="font-bold tracking-tight leading-[1.08] mb-5 reveal" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', color: HEADING }}>
          Built for the classroom,<br />
          <span style={{ color: ACCENT }}>not the laptop.</span>
        </h2>
        <p className="leading-relaxed mx-auto max-w-3xl reveal" style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.25rem)', color: BODY }}>
          Plenty of tools claim to be interactive and collaborative. Shard is built that way from the
          ground up: whole-class teaching, paced by you, with collaboration designed into every lesson.
        </p>
      </div>

      {/* Beats — alternating two-column rows (copy + product screenshot) that scroll
          up behind the pinned heading, one idea at a time. */}
      <div className="flex flex-col">
        {BEATS.map((beat, i) => {
          const flip = i % 2 === 1; // alternate copy/screenshot sides for rhythm
          return (
            <div
              key={beat.title}
              data-beat
              data-flip={flip ? '1' : '0'}
              className="min-h-[48vh] grid md:grid-cols-2 gap-10 lg:gap-16 items-center py-8"
            >
              {/* Copy */}
              <div data-beat-copy className={flip ? 'md:order-2' : ''}>
                <span
                  className="flex items-center justify-center rounded-full mb-6"
                  style={{ width: '4.5rem', height: '4.5rem', backgroundColor: `${ACCENT}26`, border: `2px solid ${ACCENT}` }}
                >
                  <beat.Icon className="size-7" style={{ color: ACCENT }} strokeWidth={2} />
                </span>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-3" style={{ color: ACCENT }}>
                  {beat.title}
                </p>
                <p className="font-medium leading-snug max-w-md" style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.45rem)', color: HEADING }}>
                  {beat.copy}
                </p>
                {beat.chipCode && (
                  <span className="mt-4 inline-block w-fit font-mono text-[11px] font-medium px-2 py-0.5 rounded border"
                    style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.78)' }}>
                    {beat.chipCode}
                  </span>
                )}
              </div>

              {/* Product screenshot */}
              <div data-beat-shot className={flip ? 'md:order-1' : ''}>
                <Shot shot={beat.shot} title={beat.title} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
