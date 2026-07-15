'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Radio, ClipboardList, Activity } from 'lucide-react';
import { Nav } from './Nav';
import { WorldScene } from './WorldScene';
import { useResponsiveVideo } from './useResponsiveVideo';
import { TrustBar } from './TrustBar';
import { HeroBubbleSequence } from './HeroBubbleSequence';
import { PedagogyExplainer } from './PedagogyExplainer';
import type { WorldTheme } from './theme';

gsap.registerPlugin(ScrollTrigger);

/* ── Single source of width — matches the nav so every section's edges align. ── */
function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-6 md:px-8 ${className}`}>{children}</div>;
}

/* ── Shared content (identical across both worlds — only the theme changes). ── */

// Section 3 — the product shown as three moves a teacher makes inside Shard.
const STEPS = [
  {
    step: '01',
    title: 'Plan',
    Icon: ClipboardList,
    copy: 'Build a lesson sequence from curriculum-aligned modules. Pick what your class needs and set the pace.',
  },
  {
    step: '02',
    title: 'Teach',
    Icon: Radio,
    copy: 'Push a module live and run the class together. Every student moves through the activity in the same moment.',
  },
  {
    step: '03',
    title: 'Observe',
    Icon: Activity,
    copy: 'Watch every student’s progress in real time and step in before anyone falls behind.',
  },
];


const curriculum = [
  { year: 'Year 7', code: 'AC9TDI8K01', title: 'Data & Information', desc: 'Representation, integrity and the meaning behind the bits.' },
  { year: 'Year 7', code: 'AC9TDI8K02', title: 'Digital Systems', desc: 'How hardware, software and networks fit together.' },
  { year: 'Year 8', code: 'AC9TDI8P09', title: 'Creating Digital Solutions', desc: 'From brief to build. Designing for real users.' },
  { year: 'Year 8', code: 'AC9TDI8P10', title: 'Processes & Production', desc: 'Iterate, test and refine like a working developer.' },
];

const team = [
  {
    photo: '/teachers/bruce-fuda.webp',
    name: 'Bruce Fuda',
    role: 'Chief Operations Officer',
    cred: 'Author, Australian Curriculum: Digital Technologies',
    bio: 'Author of the Australian Curriculum: Digital Technologies. 2016 ACCE/ACS ICT Educator of the Year. Former Chief Education Officer at Grok Academy.',
  },
  {
    photo: '/teachers/matthew-kameron.webp',
    name: 'Matthew Kameron',
    role: 'Chief Executive Officer',
    cred: 'Master of Educational Leadership',
    bio: 'Executive leader in EdTech SaaS companies. Technical and product leadership. Former school leader and teacher.',
  },
  {
    photo: '/teachers/courtney-weaver.webp',
    name: 'Courtney Weaver',
    role: 'Head of Education',
    cred: 'VP, ECAWA · ATAR examination writer',
    bio: 'Digital Technology school leader. Former Head of Education at Grok Academy. ATAR Examination writer for Computer Science.',
  },
];

// ── Page rhythm: every section flows normally and alternates between two dark
//    tones (C1/C2); one bold-orange accent is used throughout. ──
const C1 = '#1A0D38'; // deep amethyst (hero tone)
const C2 = '#1E0F30'; // ember-warm (section-2 tone)
const ACCENT = '#F97316'; // bold brand orange — the single accent

/** Thin orange divider along a section's top edge — the consistent seam between sections. */
function SectionSeam() {
  return (
    <div className="absolute inset-x-0 top-0 h-0.5 pointer-events-none z-10"
      style={{ background: `linear-gradient(90deg, transparent, ${ACCENT}dd, transparent)` }} />
  );
}

function Eyebrow({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-4 reveal" style={{ color }}>
      {children}
    </p>
  );
}

export function WorldPage({ t }: { t: WorldTheme }) {
  const { src: heroVideoSrc } = useResponsiveVideo(t);

  // The sticky video's release-to-offscreen distance is its box's pinned TOP
  // position + the box's own height (that's exactly how far it has to travel
  // to fully leave the viewport once unpinned) — so the hero-exit spacer
  // below is sized to match, instead of a flat 100svh guess. A flat guess
  // forces the spacer to cover the OLD (near-full-viewport) wrapper height
  // regardless of the video's real box, which made the exit feel long/empty.
  //
  // Because the video is now vertically CENTRED in the fold (see the media
  // wrapper's min-h + items-center below), its pinned top isn't a constant
  // 104px — it's 104 + half the leftover fold space above the box. We derive
  // it from the live viewport + box height so the exit stays perfectly synced
  // to where the box actually sits, at any window size.
  //
  // HERO_TOP_OFFSET (104px = the 64px fixed nav height + 40px of breathing
  // room below it) must match the `pt-`/`top-`/`min-h-` values used on the
  // section, headline block and media wrapper further down — keep all in sync.
  const HERO_TOP_OFFSET = 104;
  const mediaBoxRef = useRef<HTMLDivElement>(null);
  const heroExitSpacerRef = useRef<HTMLDivElement>(null);

  // Anchor scroll-driven hero animations to the section start on load. The
  // browser's default scroll restoration re-opens a reloaded page at its
  // previous scroll offset; with the hero's scrubbed reveal/exit animations
  // that reads as "content loading in halfway through" rather than anchored
  // to the top of the hero. Manual restoration + a scroll-to-top on mount
  // guarantees the section (and its animations) always start from the top.
  useEffect(() => {
    const prev = 'scrollRestoration' in history ? history.scrollRestoration : undefined;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    return () => {
      if (prev !== undefined) history.scrollRestoration = prev;
    };
  }, []);

  // Paint the document base a deep dark so no region can ever flash the browser's
  // default white body (globals sets `--background:#fff`). Any un-covered flow gap
  // — e.g. across the hero→section-2 seam — then shows dark, not white.
  useEffect(() => {
    const prevBody = document.body.style.backgroundColor;
    const prevHtml = document.documentElement.style.backgroundColor;
    document.body.style.backgroundColor = t.footer;
    document.documentElement.style.backgroundColor = t.footer;
    return () => {
      document.body.style.backgroundColor = prevBody;
      document.documentElement.style.backgroundColor = prevHtml;
    };
  }, [t.footer]);

  useEffect(() => {
    const mediaBox = mediaBoxRef.current;
    const spacer = heroExitSpacerRef.current;
    if (!mediaBox || !spacer) return;

    // Size the spacer so the sticky video RELEASES exactly when the last
    // hero copy beat has fully scrolled off the top of the viewport — copy
    // out first, then the video slides away. Derived from the live geometry
    // rather than a formula so it holds regardless of the video's centred
    // height, the copy's length, or the viewport:
    //
    //   a sticky element of height H, offset T, inside a container of height
    //   C, releases after (C − H) of scroll. We want that release point to
    //   equal the page-Y at which the last beat's bottom edge reaches the
    //   viewport top. Solving for the container (= this column, via
    //   md:items-stretch) gives the spacer height below.
    const sync = () => {
      const wrapper = mediaBox.parentElement; // [data-hero-media] — the sticky el
      const contentCol = spacer.parentElement; // [data-hero-content] — the container
      const heroBeats = contentCol?.querySelectorAll('[data-beat]');
      if (!wrapper || !contentCol || !heroBeats?.length) return;
      const lastBeat = heroBeats[heroBeats.length - 1];

      // Zero the spacer first so the column measures at its true content
      // height (A) — everything above the spacer, which is invariant to it.
      spacer.style.height = '0px';
      const A = contentCol.getBoundingClientRect().height;
      const lastBeatBottomPageY = lastBeat.getBoundingClientRect().bottom + window.scrollY;

      // Reserve only a SHORT settle after the last beat — then section 2's cover
      // panel (#pedagogy: z-10 with a -mt overlap) slides up OVER the still-pinned
      // video. We used to reserve a full video-height so the video slid entirely
      // away first, which left ~1 viewport of empty scroll (just the pinned video
      // in a void) before section 2. A fraction-of-viewport settle removes that
      // dead gap while still giving the last beat room to be read.
      const settle = 0;
      const needed = lastBeatBottomPageY + settle - A;
      spacer.style.height = `${Math.max(0, needed)}px`;
      ScrollTrigger.refresh();
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(mediaBox);
    window.addEventListener('resize', sync);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, []);

  // Per-world chip styling: lava = etched metal; forest dark = glowing in wood;
  // forest light = a soft mint-tinted chip with deeper-teal text on white.
  const chipStyle: React.CSSProperties =
    t.name === 'lava'
      ? { background: 'rgba(255,255,255,0.05)', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.5)', borderColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.78)' }
      : t.mode === 'light'
      ? { background: 'rgba(0,229,160,0.10)', borderColor: `${t.lightCore}40`, color: t.lightCore }
      : { background: 'rgba(0,229,160,0.08)', boxShadow: `inset 0 0 8px ${t.light}55`, borderColor: `${t.light}40`, color: t.lightCore };

  const Chip = ({ code }: { code: string }) => (
    <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded border" style={chipStyle}>
      {code}
    </span>
  );

  // Soft-fill content card — dark: tinted fill + gradient outline; light: solid
  // white + soft mint drop-shadow (via --card-shadow). Applied to bento / scope /
  // team / partner containers so text stands out.
  const softCardStyle = {
    ['--card-fill' as string]: t.softCard.fill,
    ['--card-edge-from' as string]: t.softCard.edgeFrom,
    ['--card-edge-to' as string]: t.softCard.edgeTo,
    ['--card-glow' as string]: t.softCard.glow,
    ['--card-shadow' as string]: t.softCard.shadow,
  } as React.CSSProperties;
  const softText = t.softCardText;
  const softHeading = t.softCardHeading;

  // Nav variant: lava → amethyst; dark forest → forest; light forest → forest-light.
  const navTheme = t.name === 'lava' ? 'amethyst' : t.mode === 'light' ? 'forest-light' : 'forest';

  return (
    // overflow-x clip guards against horizontal decorative bleed, but overflow-y
    // MUST stay visible or it makes a scroll container that breaks the hero
    // position:sticky video. Set both axes explicitly (overflow-x:clip can coerce
    // a visible y-axis to auto otherwise).
    <div style={{ background: t.pageBackground, minHeight: '100vh', overflowX: 'clip', overflowY: 'visible' }}>
      <Nav theme={navTheme} />

      <WorldScene>
        {/* ══ 1 · HERO — tall two-column: content scrolls (left), video sticks (right) ══ */}
        {/* The section is as tall as the left column's content (headline + the three
            offering cards). The right-hand video is sticky, so it pins at the top of
            the viewport and keeps playing while the left column — headline first,
            then the offering cards + images — scrolls up past it. On mobile it
            collapses to a single column: video on top (not sticky), content below. */}
        {/* NOTE: no `overflow-hidden` on this section — it would break the sticky
            video (any non-visible overflow on an ancestor disables position:sticky).
            Decorative layers are clipped individually instead. */}
        {/* -mb pulls section 2 up over the hero's exit tail to close the gap.
            Putting the negative margin HERE (not on section 2) keeps section 2's
            box clean so its sticky heading pins reliably. */}
        <section id="hero" className="relative pt-[104px] mb-[-20vh]" style={{ backgroundColor: t.heroBase }}>
          <Container className="relative z-10">
            <div className="grid md:grid-cols-[1fr_1.2fr] gap-8 lg:gap-14 md:items-stretch">
              {/* ── LEFT · content & copy — scrolls past the sticky video ── */}
              <div data-hero-content className="order-last md:order-first flex flex-col pb-[clamp(3rem,6vw,5rem)]">
                {/* Headline block — reserves the fold (one viewport minus the
                    104px nav clearance) so the offering cards don't begin until
                    a full viewport past it, and centres its copy vertically
                    within that fold. The sticky video is centred in the same
                    fold (see the media wrapper below), so copy and video share
                    a vertical centre line. */}
                <div className="flex flex-col md:justify-center md:min-h-[calc(100svh-104px)]">
                  <div className="w-full">
                    {/* Eyebrow — normal flow (was absolutely positioned): now a
                        simple fade-up on load, so the word-by-word rise can move
                        to the headline where the entrance emphasis belongs. */}
                    <p data-hero-eyebrow className="font-semibold uppercase mb-4" style={{ fontSize: 'clamp(0.7rem, 1vw, 0.8rem)', letterSpacing: '0.14em', lineHeight: 1.4, color: t.heroTextMuted }}>
                      Years 5–8 · Australian Curriculum
                    </p>
                    {/* Headline — carries [data-words]: WorldScene splits it and
                        rises it word-by-word on load (the marquee moment). The
                        global [data-words]{opacity:0} masks it until JS runs. */}
                    <h1 data-words className="font-bold mb-4" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 3rem)', lineHeight: 1.1, color: t.heroText }}>
                      The interactive platform for teaching Digital Technologies.
                    </h1>
                    <p className="font-medium mb-9" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)', lineHeight: 1.45, color: t.heroTextStrong }}>
                      Built by the people who wrote the curriculum. Whole-class lessons you lead live, not solo screen time.
                    </p>
                    <TrustBar t={t} />
                    <div className="flex gap-4 flex-wrap reveal">
                      <a href="#schools" data-arrow className="inline-flex items-center gap-2 font-bold rounded-lg shadow-lg transition-colors hover:brightness-110"
                        style={{ padding: 'clamp(10px,1vw,14px) clamp(18px,1.8vw,28px)', fontSize: 'clamp(13px, 1.04vw, 16px)', backgroundColor: t.cta, color: t.text.onAccent }}>
                        Join the pilot <ChevronRight size={16} className="arrow-icon" />
                      </a>
                      <a href="#platform" className="inline-flex items-center font-semibold rounded-lg border transition-colors hover:brightness-110"
                        style={{ padding: 'clamp(10px,1vw,14px) clamp(18px,1.8vw,28px)', fontSize: 'clamp(13px, 1.04vw, 16px)', color: t.heroText, borderColor: t.heroOutline, backgroundColor: t.heroOutlineFill }}>
                        See the platform
                      </a>
                    </div>
                  </div>
                </div>

                {/* Offering cards + images — scroll up the left column one-by-one
                    (via [data-bubble]) while the video stays pinned to the right. */}
                <HeroBubbleSequence t={t} layout="stack" />

                {/* Spacer — reserves exactly enough extra scroll (synced via JS
                    to the video's own rendered height, see the effect above)
                    for the sticky video's unpin-and-slide-away cycle to
                    happen entirely AFTER this column's content has fully
                    cleared the screen. Without it, the video starts releasing
                    as soon as the grid cell runs out of room, and since the
                    cell is height-matched to this column (md:items-stretch
                    below), that point lands well before the last offering
                    card clears the screen — the video visibly slides away
                    while copy is still scrolling by. Sized to the video's
                    real box (not a flat 100svh guess) so this doesn't linger
                    longer than the exit actually needs. Desktop/tablet only;
                    mobile isn't sticky. */}
                <div ref={heroExitSpacerRef} aria-hidden className="hidden md:block" />
              </div>

              {/* ── RIGHT · sticky media — the grid cell stretches to the full row
                  height (as tall as the left column, now padded by the spacer
                  above), and this inner div pins at top-[104px] within it, so
                  the video stays put until ALL of section 1's left-column
                  content — offering cards AND the spacer — has scrolled past. ── */}
              <div className="order-first md:order-last">
                <div data-hero-media className="md:sticky md:top-[104px] md:min-h-[calc(100svh-104px)] flex items-center">
                <div
                  ref={mediaBoxRef}
                  className="relative w-full overflow-hidden rounded-3xl"
                  style={{ aspectRatio: '4 / 3' }}
                >
                  <video
                    key={heroVideoSrc}
                    aria-hidden
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    autoPlay
                    loop
                    muted
                    playsInline
                  >
                    {/* Alpha video → real transparency so the ambient embers
                        show through behind the characters. WebM (VP9+alpha) for
                        Chrome/Firefox; HEVC+alpha (hvc1) for Safari; flattened
                        H.264 MP4 (opaque, matches heroBase) as the final
                        fallback. Order matters — each browser picks the first it
                        can play, so the two transparent sources come first. */}
                    <source src={heroVideoSrc.replace(/\.mp4$/, '.webm')} type="video/webm" />
                    <source src={heroVideoSrc.replace(/\.mp4$/, '-alpha.mp4')} type='video/mp4; codecs="hvc1"' />
                    <source src={heroVideoSrc} type="video/mp4" />
                  </video>
                </div>
                </div>
              </div>
            </div>
          </Container>

        </section>

        {/* ══ 1.7 · PEDAGOGY — "See how →" payoff: how we actually teach ══ */}
        {/* Reveal panel — slides up OVER the hero as section 1 releases, like a new
            sheet dealt on top. Rounded top corners, a lifted drop-shadow, and a thin
            top highlight hairline sell the "new section arriving" moment. */}
        {/* SECTION 2 stays in the hero's DARK family — a subtly distinct ember-warm
            tone (#1E0F30 vs the hero's #1A0D38) so it reads as a new chapter without
            a harsh seam. The rounded top + lifted shadow still sell the "new sheet"
            arrival. The chapter feel comes from the sticky heading inside. */}
        <section
          id="pedagogy"
          data-cover-panel
          className="relative z-10 pb-[clamp(5.5rem,9vw,9.5rem)] scroll-mt-20"
          style={{ background: '#1E0F30' }}
        >
          <Container>
            <PedagogyExplainer t={t} />
          </Container>
        </section>

        {/* ══ 2 · THE PLATFORM — feature showcase ══ */}
        <section id="platform" className="relative py-[clamp(5.5rem,9vw,9.5rem)]" style={{ background: C1 }}>
          <SectionSeam />
          <Container>
            {/* Header — hero-style split: heading left, looping video right.
                Duplicates the hero video for now (swap in the platform clip later).
                The transparent alpha video composites onto the section colour. */}
            <div className="grid md:grid-cols-2 gap-8 lg:gap-14 items-center mb-[clamp(3rem,6vw,4.5rem)]">
              <div>
                <Eyebrow color={ACCENT}>The platform</Eyebrow>
                <h2 className="font-bold tracking-tight leading-[1.08] mb-5 reveal" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)', color: t.text.heading }}>
                  Everything teachers need, in one forge.
                </h2>
                <p className="leading-relaxed reveal" style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.2rem)', color: t.text.body }}>
                  Built around the realities of Australian classrooms. Not a content library, not a quiz engine. A complete teaching platform.
                </p>
              </div>
              <div className="relative w-full overflow-hidden rounded-3xl" style={{ aspectRatio: '4 / 3', backgroundColor: C1 }}>
                <video key="platform-1" aria-hidden className="absolute inset-0 w-full h-full object-cover pointer-events-none" autoPlay loop muted playsInline>
                  <source src="/video/platform-1.webm" type="video/webm" />
                  <source src="/video/platform-1-alpha.mp4" type='video/mp4; codecs="hvc1"' />
                  <source src="/video/platform-1.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
            {/* Plan → Teach → Observe — the product as the three moves a teacher makes. */}
            <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
              {STEPS.map(({ step, title, Icon, copy }) => (
                <div key={title} className="reveal world-card world-card-soft relative overflow-hidden rounded-3xl p-8" style={softCardStyle}>
                  <div className="relative flex items-center gap-3 mb-4">
                    <span className="flex items-center justify-center rounded-full"
                      style={{ width: '2.75rem', height: '2.75rem', backgroundColor: `${ACCENT}1f`, border: `1.5px solid ${ACCENT}` }}>
                      <Icon className="size-5" style={{ color: ACCENT }} strokeWidth={2} />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-[0.2em]" style={{ color: ACCENT }}>{step}</span>
                  </div>
                  <h3 className="relative font-bold mb-1.5" style={{ fontSize: 'clamp(1.15rem, 1.7vw, 1.4rem)', color: softHeading }}>{title}</h3>
                  <p className="relative text-sm leading-relaxed" style={{ color: softText }}>{copy}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ══ 4 · THE CURRICULUM — the scope & sequence a teacher gets to teach (moved out
              of Authority; it's product/content, not proof-of-people). ══ */}
        <section id="curriculum" className="relative py-[clamp(5.5rem,9vw,9.5rem)]" style={{ background: C2 }}>
          <SectionSeam />
          <Container>
            {/* Header — hero-style split: heading left, looping video right (matches
                Platform). Video wired to /video/curriculum-1.* — drop the transcoded
                clip in later; the box shows the section colour (C2) until then.
                The transparent alpha video composites onto the section colour. */}
            <div className="grid md:grid-cols-2 gap-8 lg:gap-14 items-center mb-[clamp(3rem,6vw,4.5rem)]">
              <div>
                <Eyebrow color={ACCENT}>The curriculum</Eyebrow>
                <h2 className="font-bold tracking-tight leading-[1.08] mb-5 reveal" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)', color: t.text.heading }}>
                  The complete curriculum,{' '}
                  <span style={{ color: ACCENT }}>Year 7–8.</span>
                </h2>
                <p className="leading-relaxed reveal" style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.2rem)', color: t.text.body }}>
                  Mapped to the Australian Curriculum: Digital Technologies. Every strand and content
                  description, the full scope and sequence, ready to teach.
                </p>
              </div>
              <div className="relative w-full overflow-hidden rounded-3xl" style={{ aspectRatio: '4 / 3', backgroundColor: C2 }}>
                <video key="curriculum-1" aria-hidden className="absolute inset-0 w-full h-full object-cover pointer-events-none" autoPlay loop muted playsInline>
                  <source src="/video/curriculum-1.webm" type="video/webm" />
                  <source src="/video/curriculum-1-alpha.mp4" type='video/mp4; codecs="hvc1"' />
                  <source src="/video/curriculum-1.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {curriculum.map((m) => (
                <div key={m.title} className="reveal world-card world-card-soft relative rounded-2xl p-6 overflow-hidden" style={softCardStyle}>
                  <span className="inline-block text-[11px] font-semibold tracking-wide uppercase mb-2" style={{ color: ACCENT }}>{m.year}</span>
                  <h4 className="font-bold mb-1.5" style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.125rem)', color: softHeading }}>{m.title}</h4>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: softText }}>{m.desc}</p>
                  <Chip code={m.code} />
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ══ 5 · AUTHORITY — the people who wrote the curriculum. The curriculum scope
              itself now lives in its own section above; here it's purely the authors. ══ */}
        <section id="technologies" className="relative py-[clamp(5.5rem,9vw,9.5rem)]" style={{ background: C1 }}>
          <SectionSeam />
          <Container>
            {/* The claim */}
            <div className="text-center max-w-3xl mx-auto mb-[clamp(2.5rem,5vw,3.5rem)]">
              <Eyebrow color={ACCENT}>Curriculum authority</Eyebrow>
              <h2 className="font-bold tracking-tight leading-[1.08] mb-5 reveal" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)', color: t.text.heading }}>
                Built by the people who wrote{' '}
                <span style={{ color: ACCENT }}>the curriculum.</span>
              </h2>
              <p className="leading-relaxed reveal" style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.2rem)', color: t.text.body }}>
                Not adapted from overseas materials or mapped after the fact. Shard is built by the authors and
                leaders behind Australia&apos;s national Digital Technologies curriculum. Every strand, every
                content description, from the source.
              </p>
            </div>
            {/* The founders — three people, one consistent card. Bruce's award lives in
                his bio so every card shares the same photo · name · role · cred · bio shape. */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((m) => (
                <div key={m.name} className="reveal world-card world-card-soft relative overflow-hidden rounded-2xl p-6" style={softCardStyle}>
                  <div className="flex items-center gap-4 mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.photo} alt={m.name} className="w-16 h-16 rounded-full shrink-0 object-cover" />
                    <div className="min-w-0">
                      <h3 className="font-semibold leading-tight mb-1.5" style={{ fontSize: 'clamp(1rem, 1.4vw, 1.2rem)', color: softHeading }}>{m.name}</h3>
                      <span className="inline-flex text-xs font-semibold px-2.5 py-0.5 rounded-full mb-1.5"
                        style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}>{m.role}</span>
                      <p className="text-xs font-medium leading-snug" style={{ color: ACCENT }}>{m.cred}</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: softText }}>{m.bio}</p>
                </div>
              ))}
            </div>

            {/* In partnership with — subheading-weight mention, clearly not one of the authors */}
            <p className="reveal mt-10 text-center font-medium leading-relaxed max-w-2xl mx-auto"
              style={{ fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)', color: t.text.body }}>
              In partnership with{' '}
              <a href="https://growingupgreatness.com" className="font-semibold hover:underline" style={{ color: ACCENT }}>Growing Up Greatness</a>
              , providing high-quality pedagogy for diverse classrooms.
            </p>
          </Container>
        </section>

        {/* ══ 5 · MISSION ══ */}
        <section id="mission" className="relative py-[clamp(5.5rem,9vw,9.5rem)]" style={{ background: C2 }}>
          <SectionSeam />
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <Eyebrow color={ACCENT}>Mission</Eyebrow>
              <h2 className="font-bold tracking-tight leading-[1.08] mb-5 reveal" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)', color: t.text.heading }}>
                Quality education should be{' '}
                <span style={{ color: ACCENT }}>accessible</span>,{' '}
                <span style={{ color: ACCENT }}>interactive</span>, and{' '}
                <span style={{ color: ACCENT }}>curriculum-aligned</span>.
              </h2>
              <p className="leading-relaxed mx-auto max-w-2xl reveal" style={{ fontSize: 'clamp(1.125rem, 1.7vw, 1.35rem)', color: t.text.body }}>
                Shard Learning empowers teachers with tools to deliver engaging digital literacy education
                that meets national standards while respecting classroom realities.
              </p>
            </div>
          </Container>
        </section>

        {/* ══ 6 · CONTACT ══ */}
        <section id="schools" className="relative py-[clamp(5.5rem,9vw,9.5rem)] scroll-mt-20" style={{ background: C1 }}>
          <SectionSeam />
          <Container>
            <div className="text-center max-w-3xl mx-auto mb-[clamp(2.5rem,5vw,3.5rem)]">
              <Eyebrow color={ACCENT}>For schools</Eyebrow>
              <h2 className="font-bold tracking-tight mb-5 reveal" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)', color: t.text.heading }}>Get in touch.</h2>
              <p className="leading-relaxed reveal" style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.2rem)', color: t.text.body }}>
                Join the pilot and help shape what great learning looks like.
              </p>
            </div>
            <div className="max-w-2xl mx-auto">
              <form className="space-y-5 reveal">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Name" id="w-name" placeholder="Your name" t={t} />
                  <Field label="Email" id="w-email" type="email" placeholder="you@school.edu.au" t={t} />
                </div>
                <Field label="School or organisation" id="w-school" placeholder="Your school" t={t} />
                <div>
                  <label htmlFor="w-msg" className="block text-sm font-medium mb-2" style={{ color: t.text.bodyStrong }}>Message</label>
                  <textarea id="w-msg" rows={5} placeholder="Tell us about your school…"
                    className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-1 transition-colors"
                    style={{ ['--tw-ring-color' as string]: t.cta, backgroundColor: t.surface.inputFill, borderColor: t.surface.inputBorder, color: t.text.heading }} />
                </div>
                <button type="submit" className="w-full font-semibold rounded-lg transition-colors hover:brightness-110 py-3.5" style={{ backgroundColor: t.cta, color: t.text.onAccent }}>
                  Send message
                </button>
              </form>
            </div>
          </Container>
        </section>
      </WorldScene>

      {/* ══ FOOTER ══ */}
      {/* Mirrors the nav's frosted-glass treatment: same dark-purple glass tint +
          blur and the logo-in-rounded-box lockup with the wordmark, so the page
          bookends consistently. */}
      <footer
        className="py-10 backdrop-blur-md"
        style={{ backgroundColor: "rgba(20,10,42,0.32)" }}
      >
        <Container className="flex flex-col sm:flex-row justify-between items-center gap-6">
          {/* Logo lockup — matches the nav */}
          <div className="flex items-center gap-2">
            <div className="bg-white/15 rounded-lg p-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Shard Learning" width={22} height={22} />
            </div>
            <span className="font-semibold text-lg text-white">Shard Learning</span>
          </div>
          {/* Links + copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-sm">
            {['Privacy Policy', 'Terms of Use'].map((i) => (
              <a key={i} href="#" className="text-white/60 hover:text-white transition-colors">{i}</a>
            ))}
            <span className="text-white/40">© 2026 Shard Learning Pty Ltd. All rights reserved.</span>
          </div>
        </Container>
      </footer>
    </div>
  );
}

function Field({ label, id, type = 'text', placeholder, t }: { label: string; id: string; type?: string; placeholder?: string; t: WorldTheme }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-2" style={{ color: t.text.bodyStrong }}>{label}</label>
      <input id={id} type={type} placeholder={placeholder}
        className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-1 transition-colors"
        style={{ ['--tw-ring-color' as string]: t.cta, backgroundColor: t.surface.inputFill, borderColor: t.surface.inputBorder, color: t.text.heading }} />
    </div>
  );
}
