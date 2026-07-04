"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Dumbbell,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Trophy,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { BookingForm } from "@/components/dk2more/booking-form";

const business = {
  name: "DK 2 MORE FITNESS",
  shortName: "DK 2 MORE",
  category: "Gym in Bhubaneswar, Odisha",
  phoneDisplay: "070080 60780",
  phoneHref: "tel:+917008060780",
  whatsapp:
    "https://wa.me/917008060780?text=I%20want%20to%20book%20a%20visit%20at%20DK%202%20MORE%20FITNESS",
  maps:
    "https://www.google.com/maps/search/?api=1&query=DK%202%20MORE%20FITNESS%201215%2F1397%20Khandagiribari%20Khandagiri%20Bhubaneswar",
  address:
    "1215/1397, Khandagiribari, Khandagiri, Bhubaneswar, Odisha 751030",
  area: "Khandagiribari, Khandagiri",
  rating: "4.8",
  reviews: "44",
  closing: "10:30 pm",
  popularTime: "7 pm usually a little busy",
  typicalVisit: "1-2 hours",
};

const navItems = [
  { label: "Profile", href: "#profile" },
  { label: "Training", href: "#training" },
  { label: "Plans", href: "#plans" },
  { label: "Book", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const dropdownItems = [
  { label: "Photos", href: "#photos" },
  { label: "Timing", href: "#timing" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faqs" },
];

const heroStats = [
  { value: business.rating, label: "Google rating" },
  { value: business.reviews, label: "Google reviews" },
  { value: business.closing, label: "Profile closing time" },
  { value: business.typicalVisit, label: "Typical visit" },
];

const quickActions = [
  {
    title: "Call the desk",
    copy: business.phoneDisplay,
    href: business.phoneHref,
    icon: Phone,
  },
  {
    title: "Open directions",
    copy: business.area,
    href: business.maps,
    icon: MapPin,
  },
  {
    title: "WhatsApp visit",
    copy: "Ask for today's slots",
    href: business.whatsapp,
    icon: MessageCircle,
  },
  {
    title: "Late training",
    copy: `Listed open until ${business.closing}`,
    href: "#timing",
    icon: Clock3,
  },
];

const trainingZones = [
  {
    number: "01",
    title: "Strength Floor",
    copy: "Free weights, machines, benches, mirrors, and form-focused sets for muscle gain and everyday strength.",
    icon: Dumbbell,
  },
  {
    number: "02",
    title: "Cardio Push",
    copy: "Simple conditioning blocks for fat-loss routines, warmups, heart health, and stamina building.",
    icon: HeartPulse,
  },
  {
    number: "03",
    title: "Group Energy",
    copy: "A bright studio area for dance-fitness, Zumba-style sessions, and high-mood group movement.",
    icon: Zap,
  },
  {
    number: "04",
    title: "Trainer Support",
    copy: "Goal checks, exercise selection, and one-to-one guidance for members who want a clearer plan.",
    icon: ShieldCheck,
  },
];

const planCards = [
  {
    name: "First Visit",
    note: "Best entry point",
    features: ["Call or WhatsApp", "Walkthrough at Khandagiri", "Goal discussion", "Plan guidance"],
  },
  {
    name: "Daily Access",
    note: "For routine training",
    features: ["Strength and cardio floor", "Flexible gym rhythm", "Evening-friendly profile hours", "Member support"],
  },
  {
    name: "Coached Plan",
    note: "For focused change",
    features: ["Trainer-led sessions", "Form corrections", "Workout progression", "Habit check-ins"],
  },
];

const timing = [
  { time: "Morning", label: "Start with cardio, mobility, or lighter strength sessions." },
  { time: "Evening", label: `${business.popularTime}; plan ahead for peak floor energy.` },
  { time: "Late", label: `Google profile shows closing at ${business.closing}.` },
];

const reviewHighlights = [
  "Members call out the gym environment and equipment quality.",
  "Google lists a 4.8 rating from 44 reviews.",
  "The profile notes people typically spend 1-2 hours here.",
];

const faqs = [
  {
    question: "Where is DK 2 MORE FITNESS?",
    answer: business.address,
  },
  {
    question: "How do I confirm current pricing?",
    answer:
      "Call or WhatsApp the desk. Pricing can change by membership length, trainer support, and active offers.",
  },
  {
    question: "Is this a unisex gym?",
    answer:
      "Public business listings describe DK 2 MORE FITNESS as a complete unisex gym. Call before visiting if you need a specific time or program.",
  },
];

const gallery = [
  {
    src: "/dk2more/profile-1.jpg",
    alt: "DK 2 MORE FITNESS strength floor mirror area",
    label: "Strength culture",
  },
  {
    src: "/dk2more/profile-2.jpg",
    alt: "Group training session inside DK 2 MORE FITNESS",
    label: "Group sessions",
  },
  {
    src: "/dk2more/profile-3.jpg",
    alt: "Training floor and turf lane at DK 2 MORE FITNESS",
    label: "Open floor",
  },
  {
    src: "/dk2more/profile-4.jpg",
    alt: "Dance fitness class at DK 2 MORE FITNESS",
    label: "Dance energy",
  },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-3 text-sm font-extrabold uppercase text-[#ff5b2e]">
      <Sparkles className="size-5 text-[#c8ff00]" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function BrandMark() {
  return (
    <span className="inline-flex items-center gap-3" aria-label={`${business.name} home`}>
      <span className="relative grid size-12 place-items-center overflow-hidden rounded-full border border-[#c8ff00]/55 bg-[#10110d] text-white shadow-[0_0_0_4px_rgba(200,255,0,0.12)]">
        <span className="absolute inset-1 rounded-full border border-white/20" />
        <span className="relative font-bayon text-3xl leading-none text-[#c8ff00]">DK</span>
      </span>
      <span>
        <span className="block font-bayon text-3xl uppercase leading-none text-white">
          DK 2 MORE
        </span>
        <span className="block text-[0.62rem] font-extrabold uppercase text-[#c8ff00]">
          Fitness
        </span>
      </span>
    </span>
  );
}

function PrimaryLink({
  children,
  href = "#booking",
  tone = "volt",
}: {
  children: ReactNode;
  href?: string;
  tone?: "volt" | "ghost";
}) {
  const classes =
    tone === "volt"
      ? "bg-[#c8ff00] text-[#10110d] shadow-[0_18px_55px_rgba(200,255,0,0.22)] hover:bg-[#ff5b2e] hover:text-white"
      : "border border-white/28 text-white hover:border-[#c8ff00] hover:text-[#c8ff00]";

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener" : undefined}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-extrabold uppercase transition ${classes}`}
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}

export default function Home() {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#10110d] text-white">
      <header className="sticky left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#10110d]/92 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-4 sm:px-8">
          <a href="#" aria-label="Go to top">
            <BrandMark />
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-bold text-white/78 transition hover:text-[#c8ff00]"
              >
                {item.label}
              </a>
            ))}
            <div className="relative">
              <button
                type="button"
                aria-expanded={isMoreOpen}
                aria-controls="desktop-more-menu"
                className="flex cursor-pointer items-center gap-2 text-sm font-bold text-white/78 transition hover:text-[#c8ff00]"
                onClick={() => setIsMoreOpen((open) => !open)}
              >
                More
                <ChevronDown
                  className={`size-4 transition ${isMoreOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {isMoreOpen ? (
                <div
                  id="desktop-more-menu"
                  className="absolute right-0 top-9 w-56 rounded-[8px] border border-white/12 bg-[#191b15] p-2 shadow-2xl shadow-black/50"
                >
                  {dropdownItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block rounded-[6px] px-4 py-3 text-sm font-bold text-white/75 transition hover:bg-white/[0.06] hover:text-[#c8ff00]"
                      onClick={() => setIsMoreOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="hidden lg:block">
            <PrimaryLink href={business.phoneHref}>Call Now</PrimaryLink>
          </div>

          <div className="relative lg:hidden">
            <button
              type="button"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/18 text-white"
              aria-label="Open menu"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMobileOpen((open) => !open)}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
            {isMobileOpen ? (
              <div
                id="mobile-menu"
                className="absolute right-0 top-14 w-[calc(100vw-2rem)] max-w-sm rounded-[8px] border border-white/12 bg-[#191b15] p-3 shadow-2xl shadow-black/50"
              >
                {[...navItems, ...dropdownItems].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block rounded-[6px] px-4 py-3 text-base font-bold text-white/82 transition hover:bg-white/[0.06] hover:text-[#c8ff00]"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={business.phoneHref}
                  className="mt-3 flex min-h-12 w-full min-w-0 items-center justify-center rounded-full bg-[#c8ff00] px-4 text-center text-sm font-extrabold uppercase text-[#10110d]"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Call DK 2 MORE
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#10110d]">
        <div className="absolute inset-0">
          <Image
            src="/dk2more/profile-1.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_40%] opacity-55 sm:opacity-70"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#10110d_0%,rgba(16,17,13,0.9)_42%,rgba(16,17,13,0.42)_76%,#10110d_100%)]" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_82px)] opacity-30" />
        </div>

        <div className="relative mx-auto max-w-[1320px] px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
          <div className="max-w-4xl">
            <SectionEyebrow>{business.category}</SectionEyebrow>
            <h1 className="max-w-3xl font-bayon text-6xl uppercase leading-[0.9] text-white sm:text-8xl lg:text-[8.8rem]">
              DK 2 MORE{" "}
              <span className="block text-[#c8ff00]">Fitness</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base font-semibold leading-7 text-[#f5f2e8] sm:text-lg">
              A Khandagiri training floor for strength, cardio, personal guidance, and
              group-class energy, built around the Google-listed DK 2 MORE FITNESS profile.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <PrimaryLink href={business.phoneHref}>Call {business.phoneDisplay}</PrimaryLink>
              <PrimaryLink href={business.maps} tone="ghost">
                Directions
              </PrimaryLink>
            </div>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="dk-stat min-h-28 rounded-[8px] border border-white/14 bg-[#10110d]/72 px-4 py-5 backdrop-blur-sm sm:px-5"
              >
                <p className="font-bayon text-5xl leading-none text-white">{stat.value}</p>
                <p className="mt-2 text-xs font-extrabold uppercase leading-5 text-white/72">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-[#10110d]/15 bg-[#c8ff00] py-4 text-[#10110d]">
        <div className="dk-marquee flex w-max gap-10 font-bayon text-3xl uppercase">
          {[
            "DK 2 MORE FITNESS",
            "Khandagiribari",
            "4.8 Google Rating",
            "44 Google Reviews",
            "Unisex Gym",
            "Strength Floor",
            "Group Energy",
            "Open Until 10:30 PM",
            "DK 2 MORE FITNESS",
            "Khandagiribari",
            "4.8 Google Rating",
            "44 Google Reviews",
            "Unisex Gym",
            "Strength Floor",
            "Group Energy",
            "Open Until 10:30 PM",
          ].map((item, index) => (
            <span key={`${item}-${index}`} className="inline-flex items-center gap-10">
              {item}
              <span className={index % 2 === 0 ? "text-[#ff5b2e]" : "text-[#19b6ff]"}>
                /
              </span>
            </span>
          ))}
        </div>
      </section>

      <section className="bg-white py-12 text-[#10110d]">
        <div className="mx-auto grid max-w-[1320px] gap-4 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <a
                key={action.title}
                href={action.href}
                target={action.href.startsWith("http") ? "_blank" : undefined}
                rel={action.href.startsWith("http") ? "noopener" : undefined}
                className="dk-lift rounded-[8px] border border-[#10110d]/10 bg-[#f4f5ef] p-5 transition hover:-translate-y-1 hover:border-[#ff5b2e]/50"
              >
                <Icon className="size-9 text-[#ff5b2e]" aria-hidden="true" />
                <h3 className="mt-5 font-bayon text-3xl uppercase leading-none">
                  {action.title}
                </h3>
                <p className="mt-2 text-sm font-bold leading-6 text-[#4b5245]">
                  {action.copy}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      <section id="profile" className="bg-[#f4f5ef] py-20 text-[#10110d] sm:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-extrabold uppercase text-[#ff5b2e]">
              Google profile snapshot
            </p>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              Khandagiri gym with real local proof.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#3d4237]">
              The business profile resolves to DK 2 MORE FITNESS at Khandagiribari,
              Khandagiri. The site now mirrors the listed phone, address, rating,
              review count, late closing time, and practical routes to call, WhatsApp,
              or get directions.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {[
                ["Rating", business.rating],
                ["Reviews", business.reviews],
                ["Area", "Khandagiri"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[8px] border border-[#10110d]/12 bg-white p-5">
                  <p className="font-bayon text-5xl leading-none text-[#10110d]">{value}</p>
                  <p className="mt-2 text-xs font-extrabold uppercase text-[#5a6153]">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="photos" className="grid min-h-[520px] gap-3 sm:grid-cols-5 sm:grid-rows-6">
            {gallery.map((photo, index) => (
              <figure
                key={photo.src}
                className={`relative overflow-hidden rounded-[8px] bg-[#10110d] ${
                  index === 0
                    ? "min-h-[320px] sm:col-span-3 sm:row-span-6"
                    : index === 1
                      ? "min-h-[180px] sm:col-span-2 sm:row-span-2"
                      : "min-h-[150px] sm:col-span-2 sm:row-span-2"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={index === 0 ? "(min-width: 1024px) 45vw, 100vw" : "40vw"}
                  className="object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-[#c8ff00] px-3 py-1 text-xs font-extrabold uppercase text-[#10110d]">
                  {photo.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="training" className="bg-[#10110d] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-end">
            <div>
              <SectionEyebrow>Training Mix</SectionEyebrow>
              <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
                Built for more than one kind of member.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[#d6d9cc] lg:justify-self-end">
              The design leans into the gym name: more strength, more energy,
              more ways to start without guessing what to do on day one.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {trainingZones.map((zone) => {
              const Icon = zone.icon;
              return (
                <article
                  key={zone.number}
                  className="dk-lift rounded-[8px] border border-white/12 bg-[#191b15] p-6 transition hover:-translate-y-1 hover:border-[#c8ff00]/65"
                >
                  <div className="flex items-center justify-between gap-5">
                    <span className="font-bayon text-5xl leading-none text-[#ff5b2e]">
                      {zone.number}
                    </span>
                    <Icon className="size-10 text-[#c8ff00]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-bayon text-4xl uppercase leading-none text-white">
                    {zone.title}
                  </h3>
                  <p className="mt-4 text-sm font-semibold leading-7 text-[#d6d9cc]">
                    {zone.copy}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="plans" className="bg-[#ff5b2e] py-20 text-[#10110d] sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="mb-4 text-sm font-extrabold uppercase text-white">Start options</p>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              Pick the right first move.
            </h2>
            <p className="mt-6 max-w-md text-lg font-semibold leading-8">
              Membership rates are best confirmed directly with the desk. This site
              keeps the first step fast: call, WhatsApp, or request a callback.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {planCards.map((plan, index) => (
              <article
                key={plan.name}
                className={`rounded-[8px] border p-7 ${
                  index === 1
                    ? "border-[#10110d] bg-[#10110d] text-white"
                    : "border-[#10110d]/16 bg-white text-[#10110d]"
                }`}
              >
                <h3 className="font-bayon text-4xl uppercase leading-none">{plan.name}</h3>
                <p
                  className={`mt-3 text-sm font-extrabold uppercase ${
                    index === 1 ? "text-[#c8ff00]" : "text-[#ff5b2e]"
                  }`}
                >
                  {plan.note}
                </p>
                <ul className="mt-7 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm font-bold">
                      <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#booking"
                  className={`mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-extrabold uppercase transition ${
                    index === 1
                      ? "bg-[#c8ff00] text-[#10110d] hover:bg-white"
                      : "bg-[#10110d] text-white hover:bg-[#c8ff00] hover:text-[#10110d]"
                  }`}
                >
                  Request Callback
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="timing" className="bg-[#f4f5ef] py-20 text-[#10110d] sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-extrabold uppercase text-[#ff5b2e]">Timing</p>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              Plan around the busy evening floor.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#3d4237]">
              Google shows DK 2 MORE FITNESS as open with a listed closing time of
              10:30 pm, and notes 7 pm is usually a little busy.
            </p>
          </div>

          <div className="grid gap-4">
            {timing.map((slot) => (
              <div
                key={slot.time}
                className="rounded-[8px] border border-[#10110d]/10 bg-white p-5 shadow-[0_16px_55px_rgba(16,17,13,0.08)] sm:flex sm:items-center sm:justify-between sm:gap-6"
              >
                <p className="font-bayon text-4xl uppercase leading-none text-[#ff5b2e]">
                  {slot.time}
                </p>
                <p className="mt-2 text-sm font-bold text-[#4b5245] sm:mt-0 sm:max-w-md">
                  {slot.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="relative overflow-hidden bg-[#10110d] py-20 sm:py-28">
        <div className="absolute inset-0">
          <Image
            src="/dk2more/profile-2.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-28"
          />
          <div className="absolute inset-0 bg-[#10110d]/82" />
        </div>
        <div className="relative mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionEyebrow>Local Signals</SectionEyebrow>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              The profile already has momentum.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {reviewHighlights.map((item, index) => (
              <article
                key={item}
                className="rounded-[8px] border border-white/12 bg-white/[0.07] p-6 backdrop-blur-sm"
              >
                {index === 0 ? (
                  <Trophy className="size-10 text-[#c8ff00]" aria-hidden="true" />
                ) : index === 1 ? (
                  <Star className="size-10 fill-[#ff5b2e] text-[#ff5b2e]" aria-hidden="true" />
                ) : (
                  <Timer className="size-10 text-[#19b6ff]" aria-hidden="true" />
                )}
                <p className="mt-5 text-base font-bold leading-7 text-[#f4f5ef]">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#191b15] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-4 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch">
          <div className="rounded-[8px] border border-white/12 bg-[#10110d] p-6">
            <CalendarDays className="size-10 text-[#c8ff00]" aria-hidden="true" />
            <h2 className="mt-5 font-bayon text-5xl uppercase leading-none">
              Book before the first set.
            </h2>
            <p className="mt-5 text-sm font-semibold leading-7 text-[#d6d9cc]">
              Share your goal, phone number, and preferred training window. The callback
              note is local to this page, while the call and WhatsApp links connect
              directly to the listed DK 2 MORE FITNESS number.
            </p>
            <a
              href={business.phoneHref}
              className="mt-6 inline-flex text-sm font-extrabold uppercase text-[#c8ff00] hover:text-white"
            >
              Call {business.phoneDisplay}
            </a>
          </div>
          <BookingForm />
        </div>
      </section>

      <section id="faqs" className="bg-[#f4f5ef] py-20 text-[#10110d] sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="mb-4 text-sm font-extrabold uppercase text-[#ff5b2e]">FAQs</p>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              Useful details before visiting.
            </h2>
          </div>
          <div className="grid gap-4">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-[8px] border border-[#10110d]/12 bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bayon text-3xl uppercase leading-none [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    className="size-5 shrink-0 transition group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 text-sm font-semibold leading-7 text-[#4b5245]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#10110d] py-16">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.8fr_1fr_1fr]">
          <div>
            <BrandMark />
            <p className="mt-6 max-w-sm text-base leading-7 text-[#d6d9cc]">
              DK 2 MORE FITNESS is listed as a Bhubaneswar gym in Khandagiribari,
              Khandagiri, with phone booking, directions, late profile hours, and
              member-friendly training options.
            </p>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#c8ff00]">Studio</h3>
            <ul className="mt-5 space-y-3 text-[#f4f5ef]">
              {[
                ["Training", "#training"],
                ["Plans", "#plans"],
                ["Timing", "#timing"],
                ["Book Visit", "#booking"],
              ].map(([item, href]) => (
                <li key={item}>
                  <a href={href} className="transition hover:text-[#c8ff00]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#c8ff00]">Profile</h3>
            <dl className="mt-5 space-y-4 text-sm text-[#d6d9cc]">
              <div className="flex justify-between gap-6 border-b border-white/18 pb-3">
                <dt>Google rating</dt>
                <dd>{business.rating}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-white/18 pb-3">
                <dt>Reviews</dt>
                <dd>{business.reviews}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt>Closes</dt>
                <dd>{business.closing}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#c8ff00]">Contact</h3>
            <ul className="mt-5 space-y-4 text-[#f4f5ef]">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 text-[#ff5b2e]" aria-hidden="true" />
                <a href={business.phoneHref} className="hover:text-[#c8ff00]">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 size-5 text-[#ff5b2e]" aria-hidden="true" />
                <a
                  href={business.whatsapp}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-[#c8ff00]"
                >
                  WhatsApp visit request
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#ff5b2e]" aria-hidden="true" />
                <a
                  href={business.maps}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-[#c8ff00]"
                >
                  {business.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1320px] flex-col gap-4 border-t border-white/12 px-4 pt-8 text-sm text-[#d6d9cc] sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 {business.name}. Built for local booking and discovery.</p>
          <div className="flex gap-6">
            <a href={business.maps} target="_blank" rel="noopener" className="hover:text-[#c8ff00]">
              Directions
            </a>
            <a
              href={business.whatsapp}
              target="_blank"
              rel="noopener"
              className="hover:text-[#c8ff00]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
