import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, animate, m, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/easing";
import Parallax from "../components/ui/Parallax";
import {
  ArrowRight,
  BellRing,
  BookOpen,
  CalendarCheck,
  Check,
  Clock,
  History,
  Globe,
  Inbox,
  Languages,
  Mail,
  MessageCircle,
  Repeat,
  ShieldCheck,
  Target,
  UserX,
  Users,
  X,
  Zap,
} from "lucide-react";
import SplitText from "../components/ui/SplitText";
import Reveal from "../components/ui/Reveal";
import MagneticButton from "../components/ui/MagneticButton";
import { SectionsBackground } from "../components/SectionsBackground";
import { DemoScreen, realEstateDemoVideoUrl } from "../components/RealEstateSection";
import Footer from "../components/Footer";

// Same booking flow as every other "book a call" button on the site.
const BOOKING_URL = "/contact";

const HERO_STATS = [
  { value: "< 1 min", label: "Reply to every enquiry" },
  { value: "24/7", label: "Nights and weekends" },
  { value: "10 days", label: "From deposit to live" },
];

const PROBLEMS = [
  {
    Icon: Clock,
    title: "Replies arrive too late",
    text: "Property leads go cold within minutes, but replies often arrive hours later, especially after hours or when agents are out on viewings.",
  },
  {
    Icon: Repeat,
    title: "The same questions, all day",
    text: "Agents lose hours every day answering the same questions about price, location, and viewing times, then coordinating schedules over drawn-out email threads.",
  },
  {
    Icon: UserX,
    title: "Forgotten leads and no-shows",
    text: "Clients who show interest but don't book right away get forgotten. No-shows pile up because there's no reminder system.",
  },
  {
    Icon: History,
    title: "No shared client history",
    text: "Every team member starts from scratch with a client because there's no shared record of who asked what, and when.",
  },
];

const STEPS = [
  {
    Icon: Inbox,
    title: "Enquiry comes in",
    text: "From email, your website form, or WhatsApp. Every channel lands in one place, day or night.",
  },
  {
    Icon: Zap,
    title: "Instant reply",
    text: "A personal answer in the client's own language, using your real listings and policies, never a guess.",
  },
  {
    Icon: Target,
    title: "Lead qualified",
    text: "Budget, timeline, and intent are picked up from the conversation, and the lead is sorted hot, warm, or cold.",
  },
  {
    Icon: CalendarCheck,
    title: "Viewing booked",
    text: "Booked straight from your agents' real calendars, with automatic reminders that stop no-shows.",
  },
];

const RESULTS = [
  ["Slow replies, so leads went cold before anyone got back to them", "Every enquiry answered within a minute, at any hour"],
  ["Agents buried under the same questions about price, location, and availability", "Hot leads book their own viewings by replying with a single message"],
  ["No reminders, so booked viewings turned into no-shows", "Automatic reminders cut no-shows"],
  ["No shared history, so every team member started from scratch", "Returning clients are recognized instantly"],
  ["No single view of where each lead stood", "The whole team sees every lead's status in one place"],
];

const FEATURES = [
  {
    Icon: MessageCircle,
    title: "Wherever clients message you",
    text: "Works over WhatsApp, email, or your website form, the channels your clients already use. Nobody has to download anything or learn a new way to reach you.",
  },
  {
    Icon: Languages,
    title: "Replies in their language",
    text: "Including Arabic, Hindi, and Urdu, which matters for Dubai's mix of local and international buyers. Every client feels looked after from the first message.",
  },
  {
    Icon: BookOpen,
    title: "Your listings, no fixed script",
    text: "Connected to your own listings and knowledge base, so answers always reflect your current properties, prices, and policies.",
  },
  {
    Icon: Users,
    title: "Fits an agency of any size",
    text: "Works with your CRM, HubSpot or another system, and scales to multiple agents, each with their own calendar. Solo agent or a full team, it fits.",
  },
  {
    Icon: ShieldCheck,
    title: "You always stay in control",
    text: "Sensitive moments like price negotiation, cancellations, or anything unusual can be routed to a real person first, before anything is sent.",
  },
];

const PLANS = [
  {
    label: "One-time setup",
    price: "600",
    note: "Built, connected, and tested around your agency.",
    includesLabel: "Setup includes",
    includes: [
      "WhatsApp, email, and website form connected",
      "Your listings and knowledge base plugged in",
      "Lead qualification set up around your criteria",
      "Calendar booking and automatic reminders",
      "CRM connection and testing with your real data",
    ],
    featured: true,
  },
  {
    label: "Care plan",
    price: "149",
    per: "/ month",
    note: "Keeps everything running and improving.",
    includesLabel: "Care plan includes",
    includes: ["Ongoing monitoring", "Small adjustments as you grow", "Support whenever you need it"],
  },
];

const PROCESS = [
  { title: "Free demo", text: "We show it working on your own listings" },
  { title: "50% deposit", text: "To reserve your build slot" },
  { title: "Build", text: "Set up around your agency" },
  { title: "Test", text: "Checked with your real data" },
  { title: "Go live", text: "Within 10 days" },
  { title: "Daily checks", text: "First week included" },
];

// Card fills used across the site (About, Services, case studies).
const CARD = "rounded-2xl border border-white/[0.08] bg-[#111111]";
const CARD_BG = "bg-[linear-gradient(150deg,#3a1406_0%,#140803_32%,#070707_65%)]";
const ICON_TILE =
  "flex shrink-0 items-center justify-center rounded-xl border border-accent-from/25 bg-gradient-to-b from-[#2a1608] to-[#0d0703] text-accent-from shadow-[0_0_20px_-8px_rgba(255,122,26,0.5)]";
const SECTION = "mt-32 max-md:mt-20";
const LABEL = "text-[11px] font-semibold uppercase tracking-[0.2em]";

const pad = (n) => String(n).padStart(2, "0");

function Kicker({ children, center = false }) {
  return (
    <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      <span className="h-px w-10 bg-accent-from" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-from">{children}</span>
      {center && <span className="h-px w-10 bg-accent-from" />}
    </div>
  );
}

// One header layout for every section: kicker, heading, intro, all centered.
function SectionHeader({ kicker, children, intro }) {
  return (
    <div className="mx-auto mb-12 max-w-4xl text-center md:mb-14">
      <Reveal y={16}>
        <Kicker center>{kicker}</Kicker>
      </Reveal>
      <SplitText className="mt-5 text-balance font-heading text-[1.65rem] leading-[1.1] tracking-tight text-white sm:text-3xl md:text-[2.6rem]">
        {children}
      </SplitText>
      {intro && (
        <Reveal
          as="p"
          y={18}
          delay={0.1}
          className="mx-auto mt-5 max-w-2xl text-pretty text-[15px] font-light leading-relaxed text-body-dim md:text-base"
        >
          {intro}
        </Reveal>
      )}
    </div>
  );
}

function BookButton() {
  return (
    <MagneticButton strength={0.35}>
      <Link
        to={BOOKING_URL}
        className="pressable group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-accent-from to-accent-to px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-black shadow-[0_0_0_0_rgba(255,122,26,0.5)] transition-[box-shadow,filter] duration-300 hover:shadow-[0_0_40px_0_rgba(255,122,26,0.45)] hover:brightness-110"
      >
        Book a Free Demo Call
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </MagneticButton>
  );
}

function CheckItem({ children }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-relaxed text-white/80">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-from/15">
        <Check className="h-3 w-3 text-accent-from" strokeWidth={3} aria-hidden="true" />
      </span>
      {children}
    </li>
  );
}

// Counts a price up from 0 the first time it scrolls into view.
function CountUp({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const c = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => ref.current && (ref.current.textContent = Math.round(v)),
    });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{to}</span>;
}

// Thin rail above the step cards that fills as the section scrolls through.
function StepsRail() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 30%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} aria-hidden="true" className="relative mb-8 hidden h-px bg-white/10 lg:block">
      <m.div style={{ scaleX }} className="absolute inset-0 origin-left bg-gradient-to-r from-accent-from to-accent-to" />
      <div className="absolute inset-x-0 -top-[5px] grid grid-cols-4 gap-4">
        {STEPS.map((s) => (
          <span key={s.title} className="h-[11px] w-[11px] rounded-full border border-accent-from bg-black" />
        ))}
      </div>
    </div>
  );
}

// Vertical "how we get you live" list: the line fills with scroll and each
// step lights up as the line reaches it.
function ProcessTimeline() {
  const ref = useRef(null);
  useGSAP(
    () => {
      const el = ref.current;
      const items = el.querySelectorAll("li");
      if (prefersReducedMotion()) {
        items.forEach((li) => li.classList.add("is-lit"));
        return;
      }
      gsap.fromTo(
        el.querySelector("[data-fill]"),
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: 0.6 } }
      );
      items.forEach((li) =>
        ScrollTrigger.create({
          trigger: li,
          start: "top 65%",
          onEnter: () => li.classList.add("is-lit"),
          onLeaveBack: () => li.classList.remove("is-lit"),
        })
      );
    },
    { scope: ref }
  );

  return (
    <ol ref={ref} className="relative mt-5 flex flex-col gap-5">
      <span aria-hidden="true" className="absolute bottom-3 left-[13px] top-3 w-px bg-white/10" />
      <span
        data-fill
        aria-hidden="true"
        className="absolute bottom-3 left-[13px] top-3 w-px origin-top bg-gradient-to-b from-accent-from to-accent-to"
      />
      {PROCESS.map(({ title, text }, i) => (
        <li key={title} className="group relative flex gap-4">
          <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0e0e0e] font-mono-tech text-[11px] font-bold text-white/40 transition-[color,border-color,box-shadow] duration-500 group-[.is-lit]:border-accent-from group-[.is-lit]:text-accent-from group-[.is-lit]:shadow-[0_0_16px_-2px_rgba(255,122,26,0.6)]">
            {i + 1}
          </span>
          <div className="pt-0.5">
            <p className="text-sm font-semibold text-white">{title}</p>
            <p className="text-sm text-body-dim">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// The buyer's side of an unanswered enquiry. Messages arrive as the minutes
// without a reply climb; the last one is the buyer giving up.
const CHAT = [
  { at: 0, time: "10:02", text: "Hi! Is the 2-bedroom apartment in Dubai Marina still available?" },
  { at: 0, time: "10:03", text: "Could I view it this week? I'm free Thursday after 5." },
  { at: 25, time: "10:27", text: "Hello? Just checking you got my message." },
  { at: 52, time: "10:54", text: "No worries, I found another agent. Thanks anyway." },
];

function LeadCooling() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 70%"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const minutes = useTransform(scrollYProgress, (v) => Math.round(v * 60));
  const [mins, setMins] = useState(0);
  useMotionValueEvent(minutes, "change", setMins);
  const active = Math.min(PROBLEMS.length - 1, Math.floor((mins / 60) * PROBLEMS.length));
  const status = mins < 20 ? "Hot" : mins < 45 ? "Warm" : "Cold";

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
      {/* Chat */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Reveal y={28}>
          <span className="mb-3 inline-flex rounded-full border border-white/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
            Example conversation
          </span>
          <div className={`overflow-hidden rounded-[2rem] border border-accent-from/25 shadow-[0_40px_100px_-50px_rgba(255,122,26,0.45)] ${CARD_BG}`}>
            <div className="flex items-center gap-3 border-b border-white/[0.07] bg-[#0d0d0d] px-4 py-4 sm:px-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-from to-accent-to font-heading text-sm text-black">
                S
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">Sara, buyer</p>
                <p className="text-[11px] leading-snug text-white/45 sm:text-xs">Enquiry from a property portal</p>
              </div>
              <span
                className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] transition-colors sm:px-2.5 sm:text-[10px] sm:tracking-[0.18em] duration-500 ${
                  status === "Hot"
                    ? "border-accent-to/60 text-accent-to"
                    : status === "Warm"
                      ? "border-accent-from/60 text-accent-from"
                      : "border-slate-400/50 text-slate-300"
                }`}
              >
                {status} lead
              </span>
            </div>

            <div className="flex min-h-[19rem] flex-col justify-end gap-2.5 px-5 py-6">
              <p className="mb-2 self-center rounded-full bg-[#141414] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                Today
              </p>
              <AnimatePresence initial={false}>
                {CHAT.filter((c) => mins >= c.at).map((c) => (
                  <m.div
                    key={c.time}
                    layout
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="max-w-[85%] self-start rounded-2xl rounded-bl-md border border-white/[0.06] bg-[#1a1a1a] px-4 py-2.5"
                  >
                    <p className="text-sm leading-relaxed text-white/90">{c.text}</p>
                    <p className="mt-1 text-right text-[10px] text-white/35">{c.time}</p>
                  </m.div>
                ))}
              </AnimatePresence>
              <p className="mt-1 self-end text-[11px] italic text-white/35">No reply from the agency yet</p>
            </div>

            <div className="border-t border-white/[0.07] bg-[#0d0d0d] px-5 py-5">
              <div className="flex items-baseline justify-between">
                <span className={`${LABEL} text-white/45`}>Time without a reply</span>
                <span className="font-heading text-2xl text-white">
                  <span className="tabular-nums">{mins}</span>
                  <span className="ml-1 text-sm text-white/50">min</span>
                </span>
              </div>
              <div className="relative mt-4 h-[3px] rounded-full bg-gradient-to-r from-accent-to via-accent-from to-slate-600">
                <m.span
                  style={{ left }}
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#0d0d0d] bg-white shadow-[0_0_18px_2px_rgba(255,122,26,0.55)]"
                />
              </div>
              <div className="mt-3 flex justify-between text-[10px] font-semibold uppercase tracking-[0.22em]">
                <span className="text-accent-to">Hot</span>
                <span className="text-accent-from">Warm</span>
                <span className="text-slate-400">Cold</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Problems: each one lights up as the wait gets longer */}
      <Reveal stagger={0.08} y={22} className="flex flex-col gap-4">
        {PROBLEMS.map(({ Icon, title, text }, i) => {
          const on = i === active;
          return (
            <div
              key={title}
              className={`relative overflow-hidden rounded-[1.5rem] border p-5 transition-[border-color,box-shadow] duration-500 md:p-7 ${CARD_BG} ${
                on
                  ? "border-accent-from/45 shadow-[0_20px_60px_-30px_rgba(255,122,26,0.6)]"
                  : "border-white/[0.08]"
              }`}
            >
              <div className="flex items-start gap-4 md:gap-5">
                <span
                  className={`${ICON_TILE} h-10 w-10 md:h-12 md:w-12 transition-[box-shadow,border-color] duration-500 ${
                    on ? "border-accent-from/70 shadow-[0_0_28px_-4px_rgba(255,122,26,0.7)]" : ""
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-[15px] text-white md:text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body-dim md:text-[15px]">{text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </div>
  );
}

// Before / after dashboard. Plays "before" first, then switches to "after"
// once it's on screen; the visitor can flip between them with the toggle.
const METRICS = [
  { label: "First reply to an enquiry", before: "Hours", after: "< 1 min", b: 0.92, a: 0.04, lowerIsBetter: true },
  { label: "Hours a day enquiries are answered", before: "Office hours", after: "24 / 7", b: 0.38, a: 1 },
  { label: "Reminders before each viewing", before: "None", after: "2 automatic", b: 0.02, a: 1, note: "24 hours and 2 hours before" },
  { label: "Client history kept in one place", before: "Scattered", after: "Every lead", b: 0.2, a: 1, note: "Synced to HubSpot" },
];

function ResultsComparison() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const [after, setAfter] = useState(false);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!inView || touched) return;
    const t = setTimeout(() => setAfter(true), 1600);
    return () => clearTimeout(t);
  }, [inView, touched]);
  const pick = (v) => {
    setTouched(true);
    setAfter(v);
  };

  return (
    <Reveal y={28}>
      <div
        ref={ref}
        className={`grid overflow-hidden rounded-[2rem] border border-accent-from/25 shadow-[0_40px_100px_-50px_rgba(255,122,26,0.45)] lg:grid-cols-[0.8fr_1.2fr] ${CARD_BG}`}
      >
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.07] p-6 md:p-10 lg:border-b-0 lg:border-r">
          <div>
            <p className={`${LABEL} text-white/45`}>Real Estate Lead Response case study</p>
            <div role="tablist" aria-label="Compare" className="mt-5 inline-flex rounded-full border border-white/10 bg-[#0a0a0a] p-1">
              {[
                [false, "Before"],
                [true, "After going live"],
              ].map(([v, label]) => (
                <button
                  key={label}
                  role="tab"
                  aria-selected={after === v}
                  onClick={() => pick(v)}
                  className="relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-from"
                >
                  {after === v && (
                    <m.span
                      layoutId="re-toggle"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-full ${v ? "bg-gradient-to-r from-accent-from to-accent-to" : "bg-[#2a2a2a]"}`}
                    />
                  )}
                  <span className={`relative ${after === v ? (v ? "text-black" : "text-white") : "text-white/50"}`}>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className={`${LABEL} text-white/45`}>First reply to an enquiry</p>
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={String(after)}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`mt-2 font-heading text-6xl tracking-tight md:text-7xl ${after ? "text-accent-from" : "text-white/55"}`}
              >
                {after ? "< 1 min" : "Hours"}
              </m.p>
            </AnimatePresence>
          </div>

          <div>
            <p className="font-heading text-2xl leading-tight text-white md:text-3xl">
              {after ? (
                <>
                  Every lead answered, <span className="text-accent-from">day and night.</span>
                </>
              ) : (
                <>
                  Leads waiting, <span className="text-white/45">agents stretched thin.</span>
                </>
              )}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-body-dim">
              {after
                ? "Replies go out within a minute, hot leads book their own viewings, reminders cut no-shows, and the whole team sees every lead's status in one place."
                : "Slow replies let leads go cold, agents answer the same questions all day, booked viewings turn into no-shows, and nobody has the full client history."}
            </p>
          </div>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.07] bg-[#0b0b0b]">
          {METRICS.map((mt) => {
            const good = after;
            const fill = after ? mt.a : mt.b;
            return (
              <div key={mt.label} className="px-6 py-6 md:px-10">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm text-white/70">{mt.label}</p>
                  <AnimatePresence mode="wait" initial={false}>
                    <m.p
                      key={String(after)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className={`shrink-0 font-heading text-lg md:text-xl ${good ? "text-accent-from" : "text-white/60"}`}
                    >
                      {after ? mt.after : mt.before}
                    </m.p>
                  </AnimatePresence>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#1a1a1a]">
                  <m.div
                    initial={{ width: "0%" }}
                    animate={{ width: inView ? `${Math.max(fill, 0.02) * 100}%` : "0%" }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${
                      good ? "bg-gradient-to-r from-accent-from to-accent-to" : "bg-gradient-to-r from-[#5a2a2a] to-red-500/80"
                    }`}
                  />
                </div>
                <p className="mt-2 text-[11px] text-white/35">
                  {mt.lowerIsBetter ? "Shorter is better" : "Fuller is better"}
                  {mt.note && after ? ` · ${mt.note}` : ""}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}

// Small solid "screen" inside each feature card that shows the feature at work.
const VIGNETTE = "flex h-32 sm:h-36 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a0a0a] px-4";
const CHIP = "inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#171717] px-3 py-1.5 text-xs text-white/80";

function FeatureVisual({ index }) {
  if (index === 0)
    return (
      <div className={`${VIGNETTE} gap-2 sm:gap-4`}>
        <div className="flex flex-col gap-2">
          {[
            [MessageCircle, "WhatsApp"],
            [Mail, "Email"],
            [Globe, "Website form"],
          ].map(([I, label]) => (
            <span key={label} className={CHIP}>
              <I className="h-3.5 w-3.5 text-accent-from" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1 text-accent-from/70" aria-hidden="true">
          <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-accent-from sm:block" />
          <ArrowRight className="h-4 w-4" />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-from to-accent-to px-4 py-2 text-xs font-bold text-black">
          <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
          One conversation
        </span>
      </div>
    );
  if (index === 1)
    return (
      <div className={`${VIGNETTE} flex-wrap content-center gap-2`}>
        {["English", "العربية", "हिन्दी", "اردو"].map((l, i) => (
          <span key={l} className={i === 1 ? `${CHIP} border-accent-from/50 text-accent-to` : CHIP}>
            {l}
          </span>
        ))}
      </div>
    );
  if (index === 2)
    return (
      <div className={`${VIGNETTE} flex-col items-stretch justify-center gap-2`}>
        {["Price", "Location", "Viewing times"].map((q) => (
          <div key={q} className="flex items-center justify-between rounded-lg bg-[#151515] px-3 py-2 text-xs text-white/75">
            {q}
            <Check className="h-3.5 w-3.5 text-accent-from" strokeWidth={3} aria-hidden="true" />
          </div>
        ))}
      </div>
    );
  if (index === 3)
    return (
      <div className={`${VIGNETTE} flex-col gap-4`}>
        <div className="flex -space-x-2">
          {["A", "M", "R", "S"].map((n) => (
            <span
              key={n}
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0a0a0a] bg-[#1f1f1f] text-xs font-bold text-white/80"
            >
              {n}
            </span>
          ))}
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0a0a0a] bg-accent-from text-xs font-bold text-black">
            +
          </span>
        </div>
        <span className={CHIP}>
          <Users className="h-3.5 w-3.5 text-accent-from" aria-hidden="true" />
          Synced with HubSpot
        </span>
      </div>
    );
  return (
    <div className={`${VIGNETTE} flex-col gap-3`}>
      <div className="flex w-full max-w-[16rem] items-center justify-between rounded-lg bg-[#151515] px-3 py-2.5">
        <span className="text-xs text-white/80">Price negotiation</span>
        <m.span
          initial={{ backgroundColor: "#2a2a2a" }}
          whileInView={{ backgroundColor: "#ff7a1a" }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="relative h-5 w-9 rounded-full"
        >
          <m.span
            initial={{ x: 2 }}
            whileInView={{ x: 18 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ delay: 0.5, type: "spring", stiffness: 400, damping: 28 }}
            className="absolute top-0.5 h-4 w-4 rounded-full bg-white"
          />
        </m.span>
      </div>
      <span className="text-[11px] uppercase tracking-[0.18em] text-white/40">Sent to a person first</span>
    </div>
  );
}

export default function RealEstatePage() {
  useEffect(() => {
    document.title = "AI Lead Response for Real Estate Agencies - Nexoryn";
  }, []);

  return (
    <>
      <div className="relative overflow-x-clip">
        <SectionsBackground />
        <div className="relative z-10 w-full px-4 pb-24 pt-32 md:px-10 lg:px-[150px] lg:pt-40">
          {/* ── Hero ───────────────────────────────────────────── */}
          <section className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <Reveal y={16} animateOnMount>
                <Kicker>Built for real estate agencies</Kicker>
              </Reveal>
              <SplitText
                as="h1"
                animateOnMount
                delay={0.08}
                className="mt-6 text-balance font-heading text-[1.75rem] leading-[1.08] tracking-tight text-white sm:text-[2rem] md:text-[2.6rem] xl:text-[2.9rem]"
              >
                Your real estate agency's <span className="text-accent-from">24/7</span> assistant that replies, qualifies and books viewings for you.
              </SplitText>
              <Reveal
                as="p"
                y={20}
                delay={0.18}
                animateOnMount
                className="mt-6 max-w-xl text-pretty text-base font-light leading-relaxed text-body-dim md:text-lg 2xl:max-w-2xl"
              >
                Every enquiry gets an answer in under a minute, serious buyers are picked out before your agents step in, and
                viewings land straight in your calendar, so no lead goes cold waiting for a reply.
              </Reveal>
              <Reveal y={20} delay={0.26} animateOnMount className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <BookButton />
                <a
                  href="#pricing"
                  className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70 underline-offset-4 transition-colors duration-300 hover:text-accent-to hover:underline"
                >
                  View pricing
                </a>
              </Reveal>
              <Reveal
                stagger={0.08}
                y={16}
                delay={0.34}
                animateOnMount
                className="mt-10 grid max-w-xl grid-cols-3 2xl:max-w-2xl divide-x divide-white/10 border-t border-white/10 pt-6"
              >
                {HERO_STATS.map((s) => (
                  <div key={s.value} className="px-4 first:pl-0 last:pr-0">
                    <p className="font-heading text-xl text-white md:text-2xl">{s.value}</p>
                    <p className="mt-1 text-xs leading-snug text-white/50">{s.label}</p>
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal y={32} delay={0.3} animateOnMount>
              <Parallax speed={0.08}>
                <DemoScreen url={realEstateDemoVideoUrl} />
              </Parallax>
            </Reveal>
          </section>

          {/* ── The problem ────────────────────────────────────── */}
          <section className={SECTION}>
            <SectionHeader
              kicker="The problem"
              intro="Portals, ads, and referrals bring the enquiries in. What happens in the first few minutes decides whether they turn into viewings, and most agencies lose them right there."
            >
              You pay for every lead.<br /><span className="text-accent-from">Most go cold.</span>
            </SectionHeader>

            <LeadCooling />
          </section>

          {/* ── How it works ───────────────────────────────────── */}
          <section className={SECTION}>
            <SectionHeader
              kicker="How it works"
              intro="It runs in the background on the channels you already use. Your agents only step in when a lead is ready, or when a conversation needs a human touch."
            >
              From enquiry to viewing,<br /><span className="text-accent-from">in four steps.</span>
            </SectionHeader>

            <StepsRail />
            <Reveal stagger={0.1} y={22} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map(({ Icon, title, text }, i) => (
                <div
                  key={title}
                  className={`relative h-full overflow-hidden rounded-2xl border border-white/[0.08] p-5 transition-colors duration-500 hover:border-accent-from/35 md:p-6 ${CARD_BG}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-1 -top-4 font-heading text-[5.5rem] leading-none text-white/[0.04]"
                  >
                    {pad(i + 1)}
                  </span>
                  <span className={`${ICON_TILE} h-11 w-11`}>
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className={`mt-4 font-mono-tech ${LABEL} text-accent-from md:mt-6`}>Step {pad(i + 1)}</p>
                  <h3 className="mt-2 font-heading text-base text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body-dim">{text}</p>
                </div>
              ))}
            </Reveal>

            <Reveal y={14} className={`${CARD} mt-4 flex items-center justify-center gap-3 px-5 py-4 text-center`}>
              <BellRing className="h-4 w-4 shrink-0 text-accent-from" aria-hidden="true" />
              <p className="text-sm text-white/70">
                Your team is alerted the moment a hot lead comes in, and every conversation is saved for the next person
                who picks it up.
              </p>
            </Reveal>
          </section>

          {/* ── Case study + features ──────────────────────────── */}
          <section className={SECTION}>
            <SectionHeader
              kicker="Case study & features"
              intro="Based on our Real Estate Lead Response case study. Each slow, manual habit is replaced by something the system now handles for your team."
            >
              What changes<br /><span className="text-accent-from">once it goes live.</span>
            </SectionHeader>

            <ResultsComparison />

            <div className="mt-24 max-md:mt-16">
              <Reveal y={16} className="flex flex-col items-center gap-3 text-center">
                <Kicker center>Built around your agency</Kicker>
                <h3 className="text-balance font-heading text-xl text-white md:text-2xl">
                  No fixed template. Set up around how <span className="text-accent-from">your team works.</span>
                </h3>
              </Reveal>

              <Reveal stagger={0.08} y={22} className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map(({ title, text }, i) => (
                  <div
                    key={title}
                    className={`h-full min-w-0 rounded-[1.75rem] border border-accent-from/20 p-5 shadow-[0_30px_80px_-50px_rgba(255,122,26,0.5)] transition-colors duration-500 hover:border-accent-from/45 ${CARD_BG} md:p-6 ${
                      i === 0 ? "lg:col-span-2" : ""
                    } ${i === FEATURES.length - 1 ? "md:max-lg:col-span-2" : ""}`}
                  >
                    <FeatureVisual index={i} />
                    <h4 className="mt-5 font-heading text-[15px] text-white md:mt-6">{title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-body-dim">{text}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </section>

          {/* ── Pricing ────────────────────────────────────────── */}
          <section id="pricing" className={`${SECTION} scroll-mt-28`}>
            <SectionHeader
              kicker="Pricing & care plan"
              intro="Launch pricing for agencies joining now. Everything included is listed below."
            >
              One setup fee.<br /><span className="text-accent-from">One simple monthly plan.</span>
            </SectionHeader>

            <Reveal y={28}>
              {/* Gradient hairline border around the whole offer */}
              <div className="rounded-[2.1rem] bg-gradient-to-br from-accent-from/60 via-white/[0.08] to-accent-to/40 p-px shadow-[0_40px_120px_-50px_rgba(255,122,26,0.55)]">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#0b0b0b]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-accent-from/20 blur-[100px]"
                  />
                  <div className="relative grid lg:grid-cols-[1.5fr_1fr]">
                    {/* Offer */}
                    <div className="flex flex-col p-5 sm:p-6 md:p-10">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-accent-from/40 bg-accent-from/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-to">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inset-0 animate-ping rounded-full bg-accent-from/70" />
                            <span className="relative h-1.5 w-1.5 rounded-full bg-accent-from" />
                          </span>
                          Launch offer
                        </span>
                        <span className={`${LABEL} text-white/40`}>Real estate lead response system</span>
                      </div>

                      <div className="mt-8 grid flex-1 gap-4 sm:grid-cols-2">
                        {PLANS.map((plan) => (
                          <div
                            key={plan.label}
                            className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${
                              plan.featured ? `border-accent-from/30 ${CARD_BG}` : "border-white/[0.08] bg-white/[0.02]"
                            }`}
                          >
                            <p className={`${LABEL} text-white/50`}>{plan.label}</p>
                            <p className="mt-3 flex items-baseline gap-1 font-heading text-white">
                              <span className="text-2xl text-white/60">$</span>
                              <span className="text-5xl tabular-nums tracking-tight">
                                <CountUp to={Number(plan.price)} />
                              </span>
                              {plan.per && <span className="ml-1 text-sm text-white/50">{plan.per}</span>}
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-body-dim">{plan.note}</p>
                            <div className="mt-6 border-t border-white/[0.07] pt-6">
                              <p className={`${LABEL} text-accent-from`}>{plan.includesLabel}</p>
                              <ul className="mt-4 flex flex-col gap-3">
                                {plan.includes.map((item) => (
                                  <CheckItem key={item}>{item}</CheckItem>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <BookButton />
                        <p className="text-xs text-white/45">The demo call is free.</p>
                      </div>
                    </div>

                    {/* Guarantee + process */}
                    <div className="border-t border-white/[0.07] bg-white/[0.015] p-5 sm:p-6 md:p-10 lg:border-l lg:border-t-0">
                      <div className="flex items-start gap-4 rounded-2xl border border-accent-from/30 bg-accent-from/[0.06] p-5">
                        <span className={`${ICON_TILE} h-11 w-11`}>
                          <ShieldCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-heading text-[15px] leading-snug text-white">
                            Live within 10 days,
                            <br />
                            <span className="text-accent-from">or your deposit back.</span>
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-body-dim">
                            A clear timeline from day one, so you know exactly when you go live.
                          </p>
                        </div>
                      </div>

                      <p className={`mt-8 ${LABEL} text-white/40`}>How we get you live</p>
                      <ProcessTimeline />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* ── Final CTA ──────────────────────────────────────── */}
          <section className={SECTION}>
            <Reveal y={24}>
              <div
                className={`relative overflow-hidden rounded-[2rem] border border-white/[0.08] px-6 py-12 text-center md:px-12 md:py-16 ${CARD_BG}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-from/20 blur-[90px]"
                />
                <div className="relative mx-auto max-w-3xl">
                  <Kicker center>Free demo call</Kicker>
                  <SplitText className="mt-5 text-balance font-heading text-[1.65rem] leading-[1.1] tracking-tight text-white sm:text-3xl md:text-[2.6rem]">
                    See it working on<br /><span className="text-accent-from">your own listings.</span>
                  </SplitText>
                  <p className="mx-auto mt-5 max-w-2xl text-pretty text-[15px] font-light leading-relaxed text-body-dim md:text-base">
                    In a free call we'll walk you through a live demo using your own properties, show you how leads are
                    answered, qualified, and booked, and answer every question you have.
                  </p>
                  <div className="mt-8 flex justify-center">
                    <BookButton />
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-b from-transparent to-black md:h-40"
        />
      </div>

      <Footer />
    </>
  );
}
