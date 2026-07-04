"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  AtSign,
  CalendarDays,
  Check,
  ChevronDown,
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
  Users,
} from "lucide-react";
import Image from "next/image";
import { BookingForm } from "@/components/kaizen/booking-form";

const business = {
  name: "Kaizen Fitness Studio",
  shortName: "Kaizen",
  phoneDisplay: "098270 78181",
  phoneHref: "tel:+919827078181",
  whatsapp:
    "https://wa.me/919827078181?text=I%20want%20to%20book%20a%20trial%20at%20Kaizen%20Fitness%20Studio",
  instagram: "https://www.instagram.com/lb_kaizenstudio?igsh=MTgxNHVubmszOW0wdA==",
  maps:
    "https://www.google.com/maps/search/?api=1&query=Kaizen%20Fitness%20Studio%20456%20K3%20Kalinga%20Nagar%20Bhubaneswar",
  address:
    "456, K3, Plot Number, Kalinga Nagar, Ghatikia, Bhubaneswar, Odisha 751029",
  plusCode: "7Q86+F2 Bhubaneswar, Odisha",
};

const navItems = [
  { label: "Home", href: "#" },
  { label: "Studio", href: "#studio" },
  { label: "Programs", href: "#programs" },
  { label: "Membership", href: "#membership" },
  { label: "Book", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const dropdownItems = [
  { label: "Quick Actions", href: "#actions" },
  { label: "Schedule", href: "#schedule" },
  { label: "Amenities", href: "#amenities" },
  { label: "FAQs", href: "#faqs" },
];

const heroStats = [
  { value: "5.0", label: "Google rating" },
  { value: "10 PM", label: "Google closing time" },
  { value: "Kalinga", label: "Nagar studio" },
  { value: "LGBTQ+", label: "Friendly space" },
];

const quickActions = [
  {
    title: "Call the desk",
    copy: business.phoneDisplay,
    href: business.phoneHref,
    icon: Phone,
  },
  {
    title: "Get directions",
    copy: "Open Kaizen on Google Maps",
    href: business.maps,
    icon: MapPin,
  },
  {
    title: "DM on Instagram",
    copy: "@lb_kaizenstudio",
    href: business.instagram,
    icon: AtSign,
  },
  {
    title: "WhatsApp booking",
    copy: "Ask for a trial slot",
    href: business.whatsapp,
    icon: MessageCircle,
  },
];

const programs = [
  {
    number: "01",
    title: "Strength Floor",
    copy: "Barbell, dumbbell, machine, and cable work for members who want structured progress.",
  },
  {
    number: "02",
    title: "Cardio Conditioning",
    copy: "Treadmills, cycles, and simple endurance plans for fat-loss and heart-health routines.",
  },
  {
    number: "03",
    title: "Beginner Reset",
    copy: "Movement basics, form checks, and confidence-building sessions for first-time gym users.",
  },
];

const memberships = [
  {
    name: "Trial Visit",
    note: "Best first step",
    features: ["Studio walkthrough", "Goal discussion", "Trainer guidance", "Membership help"],
  },
  {
    name: "Monthly Access",
    note: "For daily routines",
    features: ["Cardio and strength floor", "Flexible visit timing", "Desk support", "Progress check-ins"],
  },
  {
    name: "Personal Plan",
    note: "For focused change",
    features: ["One-to-one coaching", "Workout progression", "Habit tracking", "Form corrections"],
  },
];

const schedule = [
  { time: "6:00 AM", label: "Cardio warm-up and treadmill floor" },
  { time: "7:30 AM", label: "Strength circuit for office routines" },
  { time: "6:00 PM", label: "Weight training and guided sets" },
  { time: "8:00 PM", label: "Mobility, recovery, and light cardio" },
];

const amenities = [
  {
    icon: Dumbbell,
    title: "Strength equipment",
    copy: "Machines, benches, free weights, and floor support for everyday training.",
  },
  {
    icon: Timer,
    title: "Cardio zone",
    copy: "Treadmills, cycles, and steady-state options in the front window area.",
  },
  {
    icon: ShieldCheck,
    title: "Welcoming space",
    copy: "Listed as LGBTQ+ friendly on Google, with a member-first studio culture.",
  },
  {
    icon: Users,
    title: "Desk support",
    copy: "Call, WhatsApp, Instagram, or visit the Kalinga Nagar studio for current slots.",
  },
];

const faqs = [
  {
    question: "Can I book a trial before joining?",
    answer: "Yes. Use the booking form or WhatsApp the desk and Kaizen will call back with a slot.",
  },
  {
    question: "Where is the studio?",
    answer: business.address,
  },
  {
    question: "Is current pricing shown online?",
    answer: "Membership pricing can change by plan and offer. The site routes visitors to the desk for current rates.",
  },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-3 text-sm font-bold uppercase text-[#2f7de1]">
      <Sparkles className="size-5 text-[#d8171f]" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function BrandMark() {
  return (
    <span className="inline-flex items-center gap-3" aria-label={`${business.name} home`}>
      <span className="relative grid size-11 place-items-center overflow-hidden rounded-full bg-white text-[#10131b] shadow-[0_0_0_4px_rgba(255,255,255,0.08)]">
        <span className="absolute inset-0 bg-[conic-gradient(from_140deg,#d8171f_0_33%,#ffffff_33%_66%,#1b75d0_66%_100%)]" />
        <span className="relative grid size-7 place-items-center rounded-full bg-[#10131b] font-bayon text-xl text-white">
          K
        </span>
      </span>
      <span>
        <span className="block font-bayon text-3xl uppercase leading-none text-white">
          Kaizen
        </span>
        <span className="block text-[0.62rem] font-bold uppercase tracking-[0.24em] text-white/58">
          Fitness Studio
        </span>
      </span>
    </span>
  );
}

function PrimaryLink({
  children,
  href = "#booking",
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d8171f] px-7 text-sm font-bold uppercase text-white shadow-[0_16px_50px_rgba(216,23,31,0.28)] transition hover:bg-[#1b75d0]"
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
    <main className="min-h-screen overflow-hidden bg-[#10131b] text-white">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#10131b]/88 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-4 sm:px-8">
          <a href="#">
            <BrandMark />
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-semibold text-white/78 transition hover:text-[#78b7ff]"
              >
                {item.label}
              </a>
            ))}
            <div className="relative">
              <button
                type="button"
                aria-expanded={isMoreOpen}
                aria-controls="desktop-more-menu"
                className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-white/78 transition hover:text-[#78b7ff]"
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
                  className="absolute right-0 top-9 w-56 rounded-[8px] border border-white/12 bg-[#171b27] p-2 shadow-2xl shadow-black/40"
                >
                  {dropdownItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block rounded-[6px] px-4 py-3 text-sm font-semibold text-white/75 transition hover:bg-white/[0.06] hover:text-[#78b7ff]"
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
            <PrimaryLink>Book Trial</PrimaryLink>
          </div>

          <div className="relative lg:hidden">
            <button
              type="button"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white"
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
                className="absolute right-0 top-14 w-[calc(100vw-2rem)] max-w-sm rounded-[8px] border border-white/12 bg-[#171b27] p-3 shadow-2xl shadow-black/50"
              >
                {[...navItems, ...dropdownItems].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block rounded-[6px] px-4 py-3 text-base font-semibold text-white/82 transition hover:bg-white/[0.06] hover:text-[#78b7ff]"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={business.phoneHref}
                  className="mt-3 flex min-h-12 w-full min-w-0 items-center justify-center rounded-full bg-[#d8171f] px-4 text-center text-sm font-bold uppercase text-white"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Call Kaizen
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <section className="relative min-h-[720px] pt-20">
        <div className="absolute inset-0">
          <div
            aria-hidden="true"
            className="kaizen-photo absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/kaizen/kaizen-profile.jpg')" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#10131b_0%,rgba(16,19,27,0.92)_35%,rgba(16,19,27,0.46)_68%,rgba(16,19,27,0.85)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#10131b] to-transparent" />
        </div>

        <div className="relative mx-auto grid min-h-[640px] max-w-[1320px] items-center gap-10 px-4 py-16 sm:px-8 lg:grid-cols-[0.94fr_1.06fr]">
          <div className="max-w-[720px]">
            <SectionEyebrow>Kalinga Nagar Gym</SectionEyebrow>
            <h1 className="font-bayon text-[4rem] uppercase leading-[0.9] text-white sm:text-[6rem] lg:text-[8.2rem]">
              Kaizen Fitness
              <span className="block text-[#78b7ff]">Studio</span>
            </h1>
            <p className="mt-6 max-w-xl text-base font-medium leading-7 text-[#f2e9dd] sm:text-lg">
              A welcoming strength and cardio studio in Kalinga Nagar, Ghatikia.
              Train with daily discipline, clear guidance, and a simple first-step booking.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <PrimaryLink>Book Trial</PrimaryLink>
              <a
                href={business.maps}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-bold uppercase text-white transition hover:border-[#78b7ff] hover:text-[#78b7ff]"
              >
                Directions
                <MapPin className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 self-end sm:grid-cols-4 lg:grid-cols-2 lg:justify-self-end xl:grid-cols-4">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="kaizen-card min-h-28 rounded-[8px] border border-white/14 bg-white/[0.07] px-4 py-5 backdrop-blur-sm sm:px-5 sm:py-6"
              >
                <p className="font-bayon text-4xl leading-none text-[#ffffff] sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase leading-5 text-white/70 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden border-y border-white/10 bg-white py-4 text-[#10131b]">
          <div className="marquee-track flex w-max gap-10 font-bayon text-3xl uppercase">
            {[
              "Kaizen Fitness Studio",
              "Kalinga Nagar",
              "5.0 Google Rating",
              "Cardio Floor",
              "Strength Training",
              "Beginner Friendly",
              "Open Until 10 PM",
              "Book Trial",
              "Kaizen Fitness Studio",
              "Kalinga Nagar",
              "5.0 Google Rating",
              "Cardio Floor",
              "Strength Training",
              "Beginner Friendly",
              "Open Until 10 PM",
              "Book Trial",
            ].map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center gap-10">
                {item}
                <span className={index % 2 === 0 ? "text-[#d8171f]" : "text-[#1b75d0]"}>
                  +
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="studio" className="bg-[#10131b] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_0.88fr]">
          <div className="relative min-h-[430px] overflow-hidden rounded-[8px] bg-[#171b27] sm:min-h-[600px]">
            <Image
              src="/kaizen/kaizen-profile.jpg"
              alt="Inside Kaizen Fitness Studio"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="kaizen-photo object-cover object-center"
            />
            <div className="absolute left-5 top-5 rounded-[8px] bg-white px-5 py-4 text-[#10131b] sm:left-6 sm:top-6">
              <p className="flex items-center gap-2 font-bayon text-4xl leading-none sm:text-5xl">
                5.0
                <Star className="size-7 fill-[#d8171f] text-[#d8171f]" aria-hidden="true" />
              </p>
              <p className="text-xs font-bold uppercase sm:text-sm">Google profile rating</p>
            </div>
          </div>

          <div>
            <SectionEyebrow>About Kaizen</SectionEyebrow>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              A local studio built around small daily improvement.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#f2e9dd]">
              Kaizen means continuous improvement. The website now reflects the real
              Kalinga Nagar studio: bright floor, cardio machines, strength equipment,
              and a simple path from discovery to trial booking.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[8px] border border-white/12 bg-white/[0.05] p-6">
                <HeartPulse className="size-10 text-[#d8171f]" aria-hidden="true" />
                <h3 className="mt-5 font-bayon text-4xl uppercase leading-none">
                  Cardio Ready
                </h3>
              </div>
              <div className="rounded-[8px] border border-white/12 bg-white/[0.05] p-6">
                <Trophy className="size-10 text-[#78b7ff]" aria-hidden="true" />
                <h3 className="mt-5 font-bayon text-4xl uppercase leading-none">
                  Strength Focused
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="actions" className="bg-[#f6f0e7] py-20 text-[#10131b] sm:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-bold uppercase text-[#d8171f]">Quick Actions</p>
              <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
                What visitors can do
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-[#444957] lg:justify-self-end">
              The site now routes real users into useful next steps: call, directions,
              Instagram, WhatsApp, trial booking, schedule review, and membership inquiry.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.title}
                  href={action.href}
                  target={action.href.startsWith("http") ? "_blank" : undefined}
                  rel={action.href.startsWith("http") ? "noopener" : undefined}
                  className="kaizen-lift rounded-[8px] border border-[#10131b]/10 bg-white p-6 shadow-[0_18px_60px_rgba(16,19,27,0.08)] transition hover:-translate-y-1 hover:border-[#1b75d0]/35"
                >
                  <Icon className="size-10 text-[#1b75d0]" aria-hidden="true" />
                  <h3 className="mt-6 font-bayon text-4xl uppercase leading-none">{action.title}</h3>
                  <p className="mt-3 text-sm font-semibold leading-6 text-[#555b68]">{action.copy}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="programs" className="bg-[#171b27] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-end">
            <div>
              <SectionEyebrow>Programs</SectionEyebrow>
              <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
                Training paths for Kalinga Nagar routines
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[#c9c2ba] lg:justify-self-end">
              Clear routes for members who want strength, cardio, fat-loss support, or
              a low-pressure start inside a local studio.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:gap-5">
            {programs.map((program) => (
              <a
                key={program.number}
                href="#booking"
                className="group grid gap-6 rounded-[8px] border border-white/12 bg-[#10131b] p-6 transition hover:border-[#78b7ff]/70 hover:bg-[#202635] md:grid-cols-[120px_1fr_auto] md:items-center md:p-8"
              >
                <span className="font-bayon text-6xl leading-none text-[#d8171f]">
                  {program.number}
                </span>
                <span>
                  <span className="block font-bayon text-5xl uppercase leading-none">
                    {program.title}
                  </span>
                  <span className="mt-3 block max-w-2xl text-base leading-7 text-[#c9c2ba]">
                    {program.copy}
                  </span>
                </span>
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-white text-[#10131b] transition group-hover:bg-[#78b7ff]">
                  <ArrowUpRight className="size-6" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="membership" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(216,23,31,0.24),transparent_34%),radial-gradient(circle_at_82%_10%,rgba(27,117,208,0.24),transparent_32%),#10131b]" />
        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <SectionEyebrow>Membership</SectionEyebrow>
              <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
                Start with the right visit
              </h2>
              <p className="mt-5 max-w-md text-lg leading-8 text-[#c9c2ba]">
                Kaizen can confirm current membership pricing at the desk, on call, or
                on WhatsApp. The site keeps the first step simple: choose your goal and book.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {memberships.map((plan, index) => (
                <article
                  key={plan.name}
                  className={`rounded-[8px] border p-7 ${
                    index === 1
                      ? "border-white bg-white text-[#10131b]"
                      : "border-white/14 bg-[#171b27]/92 text-white"
                  }`}
                >
                  <h3 className="font-bayon text-4xl uppercase leading-none">{plan.name}</h3>
                  <p
                    className={`mt-3 text-sm font-bold uppercase ${
                      index === 1 ? "text-[#d8171f]" : "text-[#78b7ff]"
                    }`}
                  >
                    {plan.note}
                  </p>
                  <ul className="mt-7 space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm font-semibold">
                        <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#booking"
                    className={`mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold uppercase transition ${
                      index === 1
                        ? "bg-[#d8171f] text-white hover:bg-[#1b75d0]"
                        : "bg-white text-[#10131b] hover:bg-[#78b7ff]"
                    }`}
                  >
                    Ask Kaizen
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch">
            <div className="rounded-[8px] border border-white/12 bg-white/[0.05] p-6">
              <CalendarDays className="size-10 text-[#78b7ff]" aria-hidden="true" />
              <h3 className="mt-5 font-bayon text-4xl uppercase leading-none">
                Trial visit at Kalinga Nagar
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#c9c2ba]">
                Share your goal, preferred time, and contact number. The studio desk can
                call back with a suitable slot and the current membership options.
              </p>
              <a
                href={business.phoneHref}
                className="mt-6 inline-flex text-sm font-bold uppercase text-[#78b7ff] hover:text-white"
              >
                Call {business.phoneDisplay}
              </a>
            </div>
            <BookingForm />
          </div>
        </div>
      </section>

      <section id="schedule" className="bg-[#f6f0e7] py-20 text-[#10131b] sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-bold uppercase text-[#d8171f]">Schedule</p>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              Choose a time that fits your day
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#555b68]">
              The profile showed Kaizen open with closing at 10 PM. These booking
              preferences help the desk place visitors into practical morning or evening slots.
            </p>
          </div>

          <div className="grid gap-4">
            {schedule.map((slot) => (
              <div
                key={slot.time}
                className="rounded-[8px] border border-[#10131b]/10 bg-white p-5 shadow-[0_16px_50px_rgba(16,19,27,0.08)] sm:flex sm:items-center sm:justify-between"
              >
                <p className="font-bayon text-4xl uppercase leading-none text-[#d8171f]">
                  {slot.time}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#555b68] sm:mt-0">{slot.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="amenities" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <Image
            src="/kaizen/kaizen-profile.jpg"
            alt=""
            fill
            sizes="100vw"
            className="kaizen-photo object-cover"
          />
          <div className="absolute inset-0 bg-[#10131b]/90" />
        </div>
        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="mb-12 max-w-3xl">
            <SectionEyebrow>Amenities</SectionEyebrow>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              A bright studio with practical equipment
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-[8px] border border-white/12 bg-white/[0.07] p-6 backdrop-blur-sm"
                >
                  <Icon className="size-10 text-[#78b7ff]" aria-hidden="true" />
                  <h3 className="mt-5 font-bayon text-3xl uppercase leading-none">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#c9c2ba]">{item.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-[#171b27] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionEyebrow>FAQs</SectionEyebrow>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              Useful answers before you visit
            </h2>
          </div>
          <div className="grid gap-4">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-[8px] border border-white/12 bg-[#10131b] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bayon text-3xl uppercase leading-none [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    className="size-5 shrink-0 transition group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 text-sm leading-7 text-[#c9c2ba]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 text-[#10131b] sm:py-16">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
            Book Kaizen before your first set
            <span className="block text-[#d8171f]">then visit Kalinga Nagar</span>
          </h2>
          <PrimaryLink>Book Trial</PrimaryLink>
        </div>
      </section>

      <footer id="contact" className="bg-[#10131b] py-16">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.8fr_1fr_1fr]">
          <div>
            <BrandMark />
            <p className="mt-6 max-w-sm text-base leading-7 text-[#c9c2ba]">
              {business.name} is a Kalinga Nagar, Ghatikia gym with cardio,
              strength equipment, phone booking, Instagram updates, and Google Maps directions.
            </p>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#78b7ff]">Studio</h3>
            <ul className="mt-5 space-y-3 text-[#f2e9dd]">
              {[
                ["Programs", "#programs"],
                ["Membership", "#membership"],
                ["Schedule", "#schedule"],
                ["Book Trial", "#booking"],
              ].map(([item, href]) => (
                <li key={item}>
                  <a href={href} className="transition hover:text-[#78b7ff]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#78b7ff]">Profile</h3>
            <dl className="mt-5 space-y-4 text-sm text-[#c9c2ba]">
              <div className="flex justify-between gap-6 border-b border-white/20 pb-3">
                <dt>Google rating</dt>
                <dd>5.0</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-white/20 pb-3">
                <dt>Status seen</dt>
                <dd>Closes 10 PM</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt>Plus code</dt>
                <dd>{business.plusCode}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#78b7ff]">Contact</h3>
            <ul className="mt-5 space-y-4 text-[#f2e9dd]">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 text-[#d8171f]" aria-hidden="true" />
                <a href={business.phoneHref} className="hover:text-[#78b7ff]">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <AtSign className="mt-0.5 size-5 text-[#d8171f]" aria-hidden="true" />
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-[#78b7ff]"
                >
                  @lb_kaizenstudio
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#d8171f]" aria-hidden="true" />
                <a
                  href={business.maps}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-[#78b7ff]"
                >
                  {business.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1320px] flex-col gap-4 border-t border-white/12 px-4 pt-8 text-sm text-[#c9c2ba] sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 {business.name}. Built for local booking and discovery.</p>
          <div className="flex gap-6">
            <a href={business.maps} target="_blank" rel="noopener" className="hover:text-[#78b7ff]">
              Directions
            </a>
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener"
              className="hover:text-[#78b7ff]"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
