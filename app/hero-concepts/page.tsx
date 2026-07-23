import { THEMES } from '@/components/main-lab/theme';
import { ChevronRight, ChevronDown, Library, ListChecks, Users, Radio, Award } from 'lucide-react';

/*
 * Section-1 hero — fold concept gallery.
 * Eight self-contained "above-the-fold" compositions rendered at true proportions
 * (each is min-h-screen with the same 104px nav clearance as /main-lab) so we can
 * compare approaches to filling the 100vh fold. Throwaway exploration page.
 */

const t = THEMES.lava;

const EYEBROW = 'Years 5–8 · Australian Curriculum';
const HEADLINE = 'The interactive platform for teaching Digital Technologies.';
const SUB = 'Built by the people who wrote the curriculum. Whole-class lessons you lead live, not solo screen time.';

const POINTS = [
  { Icon: Library, k: 'The full curriculum', v: 'Every strand, Years 5–8' },
  { Icon: ListChecks, k: 'Your sequence, your pacing', v: 'Build it, you lead' },
  { Icon: Users, k: 'Taught live, together', v: 'Whole-class, not solo screen time' },
];

const STATS = [
  { v: 'Yrs 5–8', k: 'Two full programs' },
  { v: 'Every strand', k: 'Data, algorithms, programming' },
  { v: 'Live', k: 'Whole-class, teacher-led' },
  { v: 'ST4S', k: 'Safe, no student data' },
];

const chip = 'rgba(255,255,255,0.06)';
const chipBorder = 'rgba(255,255,255,0.14)';

function HeroVideo({ base = 'hero-1', hevc = true, className = '', style }: { base?: string; hevc?: boolean; className?: string; style?: React.CSSProperties }) {
  return (
    <video aria-hidden autoPlay loop muted playsInline className={className} style={style}>
      <source src={`/video/${base}.webm`} type="video/webm" />
      {hevc && <source src={`/video/${base}-alpha.mp4`} type='video/mp4; codecs="hvc1"' />}
      <source src={`/video/${base}.mp4`} type="video/mp4" />
    </video>
  );
}

function Eyebrow() {
  return (
    <p className="font-semibold uppercase mb-4" style={{ fontSize: 'clamp(0.7rem,1vw,0.8rem)', letterSpacing: '0.14em', color: t.heroTextMuted }}>
      {EYEBROW}
    </p>
  );
}

function Ctas({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex gap-4 flex-wrap ${center ? 'justify-center' : ''}`}>
      <a href="#" className="inline-flex items-center gap-2 font-bold rounded-lg shadow-lg" style={{ padding: 'clamp(10px,1vw,14px) clamp(18px,1.8vw,28px)', fontSize: 'clamp(13px,1.04vw,16px)', backgroundColor: t.cta, color: t.text.onAccent }}>
        Join the pilot <ChevronRight size={16} />
      </a>
      <a href="#" className="inline-flex items-center font-semibold rounded-lg border" style={{ padding: 'clamp(10px,1vw,14px) clamp(18px,1.8vw,28px)', fontSize: 'clamp(13px,1.04vw,16px)', color: t.heroText, borderColor: t.heroOutline, backgroundColor: t.heroOutlineFill }}>
        See the platform
      </a>
    </div>
  );
}

function TrustPill() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5" style={{ background: chip, border: `1px solid ${chipBorder}` }}>
      <Award className="size-3.5 shrink-0" style={{ color: t.lightCore }} />
      <span className="text-xs font-medium" style={{ color: t.heroTextStrong }}>Safe anonymous student access, no student data required</span>
    </span>
  );
}

function ConceptShell({ n, name, note, bg, children }: { n: string; name: string; note: string; bg: string; children: React.ReactNode }) {
  return (
    <section className="relative min-h-screen pt-[104px]" style={{ backgroundColor: bg, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="absolute top-[116px] right-4 z-30 flex items-center gap-2 rounded-full px-3 py-1.5" style={{ background: 'rgba(0,0,0,0.55)', border: `1px solid ${chipBorder}`, backdropFilter: 'blur(6px)' }}>
        <span className="font-mono text-xs font-bold" style={{ color: t.lightCore }}>{n}</span>
        <span className="text-xs font-semibold" style={{ color: t.heroText }}>{name}</span>
        <span className="hidden sm:inline text-xs" style={{ color: t.heroTextMuted }}>— {note}</span>
      </div>
      {children}
    </section>
  );
}

const A = t.heroBase;
const B = '#150a26';

export default function HeroConcepts() {
  return (
    <main style={{ background: t.pageBackground }}>
      {/* Fixed top bar — mimics the real nav clearance. */}
      <nav className="fixed top-0 inset-x-0 h-16 z-40 flex items-center justify-between px-6 md:px-8" style={{ backgroundColor: 'rgba(20,10,42,0.32)', backdropFilter: 'blur(8px)' }}>
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Shard Learning" width={22} height={22} />
          <span className="font-semibold text-base" style={{ color: t.heroText }}>Shard Learning</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex h-9 px-5 items-center text-sm font-semibold rounded-lg" style={{ backgroundColor: t.cta, color: '#fff' }}>Join the pilot</span>
          <span className="h-9 px-5 inline-flex items-center text-sm font-semibold rounded-lg border" style={{ color: t.heroText, borderColor: t.heroOutline }}>Sign In</span>
        </div>
      </nav>

      {/* ══ 01 · Cinematic full-bleed ══ */}
      <ConceptShell n="01" name="Cinematic full-bleed" note="video as backdrop (crops)" bg={A}>
        <div className="absolute inset-0 overflow-hidden">
          <HeroVideo className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${A} 0%, ${A}f2 26%, ${A}99 48%, transparent 78%)` }} />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 min-h-[calc(100vh-104px)] flex flex-col justify-center pb-28">
          <div className="max-w-xl">
            <Eyebrow />
            <h1 className="font-bold mb-4" style={{ fontSize: 'clamp(1.75rem,3.4vw,3.1rem)', lineHeight: 1.08, color: t.heroText }}>{HEADLINE}</h1>
            <p className="font-medium mb-7" style={{ fontSize: 'clamp(1rem,1.6vw,1.25rem)', lineHeight: 1.45, color: t.heroTextStrong }}>{SUB}</p>
            <Ctas />
          </div>
        </div>
        {/* points bar overlaid on the bottom */}
        <div className="absolute bottom-0 inset-x-0 z-10 border-t" style={{ borderColor: chipBorder, background: 'rgba(10,5,20,0.55)', backdropFilter: 'blur(8px)' }}>
          <div className="mx-auto max-w-7xl px-6 md:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {POINTS.map(({ Icon, k, v }) => (
              <div key={k} className="flex items-center gap-3">
                <Icon className="size-5 shrink-0" style={{ color: t.lightCore }} />
                <div>
                  <p className="text-sm font-bold" style={{ color: t.heroText }}>{k}</p>
                  <p className="text-xs" style={{ color: t.heroTextMuted }}>{v}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ConceptShell>

      {/* ══ 02 · Centered stack + video ══ */}
      <ConceptShell n="02" name="Centered stack" note="copy top, video, points row" bg={B}>
        <div className="mx-auto max-w-7xl px-6 md:px-8 min-h-[calc(100vh-104px)] flex flex-col items-center text-center pt-6 pb-10">
          <Eyebrow />
          <h1 className="font-bold mb-4 max-w-3xl" style={{ fontSize: 'clamp(1.9rem,3.6vw,3.1rem)', lineHeight: 1.08, color: t.heroText }}>{HEADLINE}</h1>
          <p className="font-medium mb-6 max-w-2xl" style={{ fontSize: 'clamp(1rem,1.5vw,1.2rem)', lineHeight: 1.45, color: t.heroTextStrong }}>{SUB}</p>
          <div className="mb-8"><Ctas center /></div>
          <div className="relative w-full max-w-3xl rounded-3xl overflow-hidden mb-8" style={{ aspectRatio: '16 / 9' }}>
            <HeroVideo className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-4">
            {POINTS.map(({ Icon, k, v }) => (
              <div key={k} className="flex items-center gap-3 justify-center sm:justify-start">
                <Icon className="size-5 shrink-0" style={{ color: t.lightCore }} />
                <div className="text-left"><p className="text-sm font-bold" style={{ color: t.heroText }}>{k}</p><p className="text-xs" style={{ color: t.heroTextMuted }}>{v}</p></div>
              </div>
            ))}
          </div>
        </div>
      </ConceptShell>

      {/* ══ 03 · Bento fold ══ */}
      <ConceptShell n="03" name="Bento fold" note="modular tiles tile the 100vh" bg={A}>
        <div className="mx-auto max-w-7xl px-6 md:px-8 py-6" style={{ minHeight: 'calc(100vh - 104px)' }}>
          <div className="grid gap-4 md:grid-cols-3 md:auto-rows-fr" style={{ minHeight: 'calc(100vh - 152px)' }}>
            {/* headline tile */}
            <div className="md:col-span-2 rounded-3xl p-8 flex flex-col justify-center" style={{ background: chip, border: `1px solid ${chipBorder}` }}>
              <Eyebrow />
              <h1 className="font-bold mb-4" style={{ fontSize: 'clamp(1.8rem,3vw,2.8rem)', lineHeight: 1.08, color: t.heroText }}>{HEADLINE}</h1>
              <p className="font-medium mb-6 max-w-lg" style={{ fontSize: 'clamp(1rem,1.4vw,1.15rem)', color: t.heroTextStrong }}>{SUB}</p>
              <Ctas />
            </div>
            {/* video tile spanning both rows on the right */}
            <div className="md:row-span-2 rounded-3xl overflow-hidden relative min-h-[240px]" style={{ border: `1px solid ${chipBorder}` }}>
              <HeroVideo className="absolute inset-0 w-full h-full object-cover" />
            </div>
            {/* three point tiles */}
            {POINTS.map(({ Icon, k, v }) => (
              <div key={k} className="rounded-3xl p-6 flex flex-col justify-center" style={{ background: chip, border: `1px solid ${chipBorder}` }}>
                <Icon className="size-6 mb-3" style={{ color: t.lightCore }} />
                <p className="font-bold mb-1" style={{ fontSize: 'clamp(1rem,1.4vw,1.2rem)', color: t.heroText }}>{k}</p>
                <p className="text-sm" style={{ color: t.heroTextMuted }}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </ConceptShell>

      {/* ══ 04 · Product-peek / floating UI ══ */}
      <ConceptShell n="04" name="Product-peek" note="split + floating dashboard card" bg={B}>
        <div className="mx-auto max-w-7xl px-6 md:px-8 min-h-[calc(100vh-104px)] grid md:grid-cols-[1fr_1.15fr] gap-10 items-center">
          <div>
            <Eyebrow />
            <h1 className="font-bold mb-4" style={{ fontSize: 'clamp(1.75rem,3.2vw,3rem)', lineHeight: 1.1, color: t.heroText }}>{HEADLINE}</h1>
            <p className="font-medium mb-7" style={{ fontSize: 'clamp(1rem,1.6vw,1.25rem)', lineHeight: 1.45, color: t.heroTextStrong }}>{SUB}</p>
            <div className="mb-7"><TrustPill /></div>
            <Ctas />
          </div>
          <div className="relative">
            <div className="relative w-full rounded-3xl overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <HeroVideo className="absolute inset-0 w-full h-full object-cover" />
            </div>
            {/* floating "live" chip */}
            <div className="absolute -top-3 right-6 flex items-center gap-2 rounded-full px-3 py-1.5" style={{ background: 'rgba(10,5,20,0.8)', border: `1px solid ${t.light}66` }}>
              <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: t.lightCore }} />
              <span className="text-xs font-semibold" style={{ color: t.heroText }}>Period 3 · 24 students live</span>
            </div>
            {/* floating dashboard card */}
            <div className="absolute -bottom-5 -left-5 w-56 rounded-2xl p-4" style={{ background: 'rgba(16,10,30,0.94)', border: `1px solid ${chipBorder}`, boxShadow: '0 24px 48px -12px rgba(0,0,0,0.6)' }}>
              <div className="flex items-center gap-2 mb-3"><Radio className="size-4" style={{ color: t.lightCore }} /><span className="text-xs font-semibold" style={{ color: t.heroText }}>Teacher dashboard</span></div>
              <div className="grid grid-cols-6 gap-1.5 mb-3">
                {Array.from({ length: 18 }).map((_, i) => (
                  <div key={i} className="w-full rounded-sm" style={{ aspectRatio: '1', backgroundColor: i < 14 ? `${t.lightCore}cc` : i < 16 ? `${t.accent}99` : `${t.light}30` }} />
                ))}
              </div>
              <div className="flex justify-between text-[11px]" style={{ color: t.heroTextMuted }}><span>14 on track</span><span style={{ color: t.accent }}>2 need help</span></div>
            </div>
          </div>
        </div>
      </ConceptShell>

      {/* ══ 05 · Authority + stats band ══ */}
      <ConceptShell n="05" name="Authority band" note="split + credibility strip at fold bottom" bg={A}>
        <div className="mx-auto max-w-7xl px-6 md:px-8 flex flex-col" style={{ minHeight: 'calc(100vh - 104px)' }}>
          <div className="grid md:grid-cols-[1fr_1.3fr] gap-10 items-center flex-1">
            <div>
              <Eyebrow />
              <h1 className="font-bold mb-4" style={{ fontSize: 'clamp(1.75rem,3.2vw,3rem)', lineHeight: 1.1, color: t.heroText }}>{HEADLINE}</h1>
              <p className="font-medium mb-7" style={{ fontSize: 'clamp(1rem,1.6vw,1.25rem)', lineHeight: 1.45, color: t.heroTextStrong }}>{SUB}</p>
              <Ctas />
            </div>
            <div className="relative w-full rounded-3xl overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <HeroVideo className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden mb-8" style={{ background: chipBorder, border: `1px solid ${chipBorder}` }}>
            {STATS.map(({ v, k }) => (
              <div key={v} className="p-5" style={{ background: A }}>
                <p className="font-bold mb-1" style={{ fontSize: 'clamp(1.1rem,1.8vw,1.5rem)', color: t.lightCore }}>{v}</p>
                <p className="text-xs" style={{ color: t.heroTextMuted }}>{k}</p>
              </div>
            ))}
          </div>
        </div>
      </ConceptShell>

      {/* ══ 06 · Staged multi-character scene ══ */}
      <ConceptShell n="06" name="Staged scene" note="all 3 clips placed at depth" bg={B}>
        <div className="absolute inset-0 overflow-hidden">
          <HeroVideo base="curriculum-1" className="absolute bottom-0 left-[-4%] w-[42%] object-contain opacity-90" style={{ aspectRatio: '4 / 3' }} />
          <HeroVideo base="platform-1" className="absolute bottom-[-2%] right-[-3%] w-[46%] object-contain opacity-90" style={{ aspectRatio: '4 / 3' }} />
          <HeroVideo base="hero-1" className="absolute bottom-[2%] left-1/2 -translate-x-1/2 w-[46%] object-contain" style={{ aspectRatio: '4 / 3' }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${B} 4%, ${B}bb 30%, transparent 60%)` }} />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 pt-4">
          <div className="max-w-2xl">
            <Eyebrow />
            <h1 className="font-bold mb-4" style={{ fontSize: 'clamp(1.9rem,3.6vw,3.2rem)', lineHeight: 1.06, color: t.heroText }}>{HEADLINE}</h1>
            <p className="font-medium mb-7 max-w-lg" style={{ fontSize: 'clamp(1rem,1.6vw,1.25rem)', lineHeight: 1.45, color: t.heroTextStrong }}>{SUB}</p>
            <Ctas />
          </div>
        </div>
      </ConceptShell>

      {/* ══ 07 · Typographic hero ══ */}
      <ConceptShell n="07" name="Typographic" note="headline dominates, video supports" bg={A}>
        <div className="mx-auto max-w-7xl px-6 md:px-8 min-h-[calc(100vh-104px)] flex flex-col justify-center py-10">
          <Eyebrow />
          <h1 className="font-bold tracking-tight mb-8" style={{ fontSize: 'clamp(2.5rem,7vw,6rem)', lineHeight: 0.98, color: t.heroText, letterSpacing: '-0.02em' }}>
            The platform for teaching <span style={{ color: t.lightCore }}>Digital Technologies</span>.
          </h1>
          <div className="flex flex-col md:flex-row md:items-end gap-8 justify-between">
            <div className="max-w-md">
              <p className="font-medium mb-6" style={{ fontSize: 'clamp(1rem,1.5vw,1.2rem)', color: t.heroTextStrong }}>{SUB}</p>
              <Ctas />
            </div>
            <div className="relative w-full md:w-80 shrink-0 rounded-2xl overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
              <HeroVideo className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </ConceptShell>

      {/* ══ 08 · Intentional space + scroll cue ══ */}
      <ConceptShell n="08" name="Intentional space" note="airy but directed" bg={B}>
        <div className="mx-auto max-w-7xl px-6 md:px-8 min-h-[calc(100vh-104px)] grid md:grid-cols-[1fr_1.2fr] gap-10 items-center relative">
          <div>
            <Eyebrow />
            <h1 className="font-bold mb-4" style={{ fontSize: 'clamp(1.75rem,3.2vw,3rem)', lineHeight: 1.1, color: t.heroText }}>{HEADLINE}</h1>
            <p className="font-medium mb-7" style={{ fontSize: 'clamp(1rem,1.6vw,1.25rem)', lineHeight: 1.45, color: t.heroTextStrong }}>{SUB}</p>
            <div className="mb-7"><TrustPill /></div>
            <Ctas />
          </div>
          <div className="relative w-full rounded-3xl overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
            <HeroVideo className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-6 inset-x-0 flex flex-col items-center gap-1" style={{ color: t.heroTextMuted }}>
            <span className="text-xs font-semibold uppercase" style={{ letterSpacing: '0.14em' }}>See how we teach it</span>
            <ChevronDown className="size-5 animate-bounce" style={{ color: t.lightCore }} />
          </div>
        </div>
      </ConceptShell>

      {/* ══ 09 · Cinematic (uncropped, blurred-fill) + frosted authority band ══ */}
      <ConceptShell n="09" name="Cinematic + authority band" note="uncropped video (blurred fill), frosted stats" bg={A}>
        <div className="absolute inset-0 overflow-hidden">
          {/* Blurred, darkened COVER copy fills the whole fold so there are no
              hard letterbox bars on non-16:9 windows... */}
          <HeroVideo base="cinematic-bg" hevc={false} className="absolute inset-0 w-full h-full object-cover scale-110" style={{ filter: 'blur(30px) brightness(0.5) saturate(1.1)' }} />
          {/* ...and a sharp CONTAINED copy shows the full 16:9 frame uncropped on
              top. Nothing is cropped; the blur just fills the surround. */}
          <HeroVideo base="cinematic-bg" hevc={false} className="absolute inset-0 w-full h-full object-contain" />
          {/* Left scrim keeps the overlaid copy legible. */}
          <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${A}f2 0%, ${A}cc 30%, ${A}44 58%, transparent 82%)` }} />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 min-h-[calc(100vh-104px)] flex flex-col justify-center pb-40">
          <div className="max-w-xl">
            <Eyebrow />
            <h1 className="font-bold mb-4" style={{ fontSize: 'clamp(1.9rem,3.6vw,3.3rem)', lineHeight: 1.06, color: t.heroText }}>{HEADLINE}</h1>
            <p className="font-medium mb-7" style={{ fontSize: 'clamp(1rem,1.6vw,1.3rem)', lineHeight: 1.45, color: t.heroTextStrong }}>{SUB}</p>
            <Ctas />
          </div>
        </div>
        {/* Frosted authority band — concept 01's backdrop-blur band style, over
            the video, carrying concept 05's credibility stats. */}
        <div className="absolute bottom-0 inset-x-0 z-10 border-t" style={{ borderColor: chipBorder, background: 'rgba(8,4,16,0.42)', backdropFilter: 'blur(18px)' }}>
          <div className="mx-auto max-w-7xl px-6 md:px-8 py-7 grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(({ v, k }, i) => (
              <div key={v} className={i > 0 ? 'md:pl-6 md:border-l' : ''} style={i > 0 ? { borderColor: chipBorder } : undefined}>
                <p className="font-bold mb-0.5" style={{ fontSize: 'clamp(1.1rem,1.8vw,1.5rem)', color: t.lightCore }}>{v}</p>
                <p className="text-sm" style={{ color: t.heroTextMuted }}>{k}</p>
              </div>
            ))}
          </div>
        </div>
      </ConceptShell>
    </main>
  );
}
