import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Database, Play, Target, Zap } from "lucide-react";
import SplitText from "./ui/SplitText";
import Reveal from "./ui/Reveal";
import MagneticButton from "./ui/MagneticButton";

// Swap in the demo video here (an .mp4/.webm file, or a YouTube / Loom / Vimeo
// embed URL). Empty shows a "coming soon" screen. Can also be passed as a prop.
export const realEstateDemoVideoUrl = "";

const BENEFITS = [
  {
    Icon: Zap,
    title: "Instant replies,",
    highlight: "24/7",
    description: "Leads go cold at night. We reply within a minute, even at 2 a.m., in the buyer's own language.",
  },
  {
    Icon: Target,
    title: "Qualifies",
    highlight: "every lead",
    description: "Stop wasting time on tire-kickers. Know who's serious before you even pick up the phone.",
  },
  {
    Icon: CalendarCheck,
    title: "Books",
    highlight: "viewings",
    after: "for you",
    description: "No more endless back-and-forth. Viewings go straight into your calendar.",
  },
  {
    Icon: Database,
    title: "Remembers",
    highlight: "every client",
    description: "No client repeats themselves. Every buyer, every chat, remembered, even months later.",
  },
];

const pad = (n) => String(n).padStart(2, "0");
const isVideoFile = (url) => /\.(mp4|webm|mov)(\?|#|$)/i.test(url);

// Same "screen" frame as the Autopilot demo below it: dark bezel, rounded
// inner display, with a soft orange glow behind it.
export function DemoScreen({ url }) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[3rem] bg-accent-from/15 blur-[70px] md:-inset-6"
      />
      <div
        className="relative w-full rounded-[26px] border-[3px] border-[#3a3a3a] bg-[#1a1a1a] p-1.5 md:rounded-[30px] md:border-4 md:p-3"
        style={{
          boxShadow: "0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026",
        }}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-[#141414] md:rounded-2xl">
          {!url ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,rgba(107,37,8,0.35)_0%,#141414_70%)]">
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-accent-from/40 bg-black/50 text-accent-from shadow-[0_0_30px_-4px_rgba(255,122,26,0.5)]">
                <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full border border-accent-from/30 [animation-duration:2.4s]" />
                <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Demo video coming soon</p>
            </div>
          ) : isVideoFile(url) ? (
            <video src={url} controls playsInline preload="none" className="h-full w-full object-cover" />
          ) : (
            <iframe
              src={url}
              title="Real estate lead response demo"
              loading="lazy"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          )}
        </div>
      </div>
    </div>
  );
}

// One feature column: index, icon, title, line. A hairline at the top fills
// with orange on hover.
function Feature({ Icon, title, highlight, after, description, index }) {
  return (
    <div className="group relative flex flex-col p-7 md:p-8">
      <span
        aria-hidden="true"
        className="absolute inset-x-7 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent-from to-accent-to transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 md:inset-x-8"
      />
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-from/25 bg-gradient-to-b from-[#2a1608] to-[#0d0703] text-accent-from shadow-[0_0_20px_-8px_rgba(255,122,26,0.5)] transition-[border-color,box-shadow] duration-300 group-hover:border-accent-from/60 group-hover:shadow-[0_0_26px_-4px_rgba(255,122,26,0.55)]">
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-white/30">{pad(index + 1)}</span>
      </div>
      <h3 className="mt-6 font-heading text-[15px] leading-snug text-white md:text-base">
        {title}{" "}
        <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">{highlight}</span>
        {after && <> {after}</>}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-body-dim">{description}</p>
    </div>
  );
}

export default function RealEstateSection({ realEstateDemoVideoUrl: videoUrl = realEstateDemoVideoUrl }) {
  return (
    <section id="real-estate" className="relative scroll-mt-24 py-24 max-md:py-16 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <SplitText className="mb-14 text-balance text-center font-heading text-[2.5rem] leading-[1.05] tracking-tight text-white max-md:mb-10 sm:text-5xl lg:whitespace-nowrap lg:text-[2.4rem] xl:text-[3rem]">
          Your <span className="text-accent-from">Real Estate</span> Agency's 24/7 Assistant
        </SplitText>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <Reveal
              as="p"
              y={24}
              delay={0.12}
              className="mx-auto max-w-xl text-pretty text-lg font-light leading-relaxed text-body-dim max-md:text-base lg:mx-0"
            >
              You pay for every lead on Bayut and Property Finder, so none of them should go cold. Every lead is answered
              on WhatsApp and email within a minute, every buyer is qualified before you pick up the phone, and every
              viewing is booked straight into your calendar. More of the leads you already pay for turn into commissions.
            </Reveal>
            <Reveal y={24} delay={0.2} className="mt-9 flex justify-center lg:justify-start">
              <MagneticButton strength={0.4}>
                <Link
                  to="/real-estate"
                  className="pressable group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-accent-from to-accent-to px-9 py-4 text-base font-bold uppercase tracking-wide text-black shadow-[0_0_0_0_rgba(255,122,26,0.5)] transition-[box-shadow,filter] duration-300 hover:shadow-[0_0_44px_0_rgba(255,122,26,0.45)] hover:brightness-110"
                >
                  See Features and Pricing
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </MagneticButton>
            </Reveal>
          </div>

          <Reveal y={36}>
            <DemoScreen url={videoUrl} />
          </Reveal>
        </div>

        {/* The four benefits as one panel, split into columns by hairlines */}
        <Reveal y={32} className="mt-16 max-md:mt-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(42,15,4,0.55)_0%,rgba(10,10,10,0.92)_55%)] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-from/60 to-transparent"
            />
            <div className="grid divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x [&>*]:border-white/[0.07] max-lg:sm:[&>*:nth-child(-n+2)]:border-b max-lg:sm:[&>*:nth-child(odd)]:border-r">
              {BENEFITS.map((b, i) => (
                <Feature key={b.highlight} {...b} index={i} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
