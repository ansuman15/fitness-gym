import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Dumbbell,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  Users,
} from "lucide-react";
import Image from "next/image";
import { BookingForm } from "@/components/gympro/booking-form";

const navItems = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about-us" },
  { label: "Services", href: "#services" },
  { label: "Membership", href: "#membership" },
  { label: "Trainers", href: "#trainers" },
  { label: "Contact", href: "#contact" },
];

const dropdownItems = [
  { label: "Facilities", href: "#facilities" },
  { label: "Member Stories", href: "#testimonials" },
  { label: "Training Journal", href: "#blogs" },
  { label: "Book Trial", href: "#booking" },
];

const heroStats = [
  { value: "1.2k", label: "Bhubaneswar Members" },
  { value: "42+", label: "Weekly Sessions" },
  { value: "12", label: "Certified Coaches" },
  { value: "3", label: "City Branches" },
];

const marqueeItems = [
  "Saheed Nagar Strength",
  "Patia HIIT",
  "Kalinga Nagar Conditioning",
  "Coach-led Training",
  "No Guesswork",
  "Real Progress",
  "Bhubaneswar Fitness",
];

const services = [
  {
    number: "01",
    title: "Strength Coaching",
    copy: "Structured barbell, machine, and dumbbell plans with weekly coach reviews.",
  },
  {
    number: "02",
    title: "Fat Loss Conditioning",
    copy: "HIIT, steady-state cardio, and food-habit check-ins tuned for busy city routines.",
  },
  {
    number: "03",
    title: "Group Fitness",
    copy: "Small-batch classes for strength, mobility, boxing drills, and weekend burnouts.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "INR 1,499",
    note: "For students and first-time lifters",
    highlight: false,
    features: [
      "Single-branch access",
      "2 group classes per week",
      "Monthly body-composition check",
      "Starter movement screen",
      "Locker and shower access",
    ],
  },
  {
    name: "Transformation",
    price: "INR 2,799",
    note: "Best value for 12-week progress",
    highlight: true,
    features: [
      "All Bhubaneswar branch access",
      "Unlimited group classes",
      "Weekly coach-led plan update",
      "Nutrition habit tracking",
      "Free trial for one friend",
    ],
  },
  {
    name: "Athlete",
    price: "INR 4,999",
    note: "For serious strength and sport prep",
    highlight: false,
    features: [
      "4 personal coaching sessions",
      "Performance testing every month",
      "Priority peak-hour slots",
      "Recovery and mobility programming",
      "Competition prep support",
    ],
  },
];

const trainers = [
  {
    name: "Amit Das",
    role: "Strength Coach",
    image: "/gympro/trainer-1.jpg",
  },
  {
    name: "Priyanka Mohanty",
    role: "HIIT Coach",
    image: "/gympro/trainer-2.jpg",
  },
  {
    name: "Sourav Nayak",
    role: "Mobility Coach",
    image: "/gympro/trainer-3.jpg",
  },
  {
    name: "Riya Patnaik",
    role: "Nutrition Coach",
    image: "/gympro/trainer-4.jpg",
  },
];

const facilities = [
  {
    icon: Dumbbell,
    title: "Serious Equipment",
    copy: "Squat racks, cable stations, plate-loaded machines, and free-weight zones.",
  },
  {
    icon: Trophy,
    title: "Coach-led Floor",
    copy: "Trainers correct form, set progressions, and keep peak hours organized.",
  },
  {
    icon: Timer,
    title: "Flexible Slots",
    copy: "Morning, office-break, and late-evening sessions for Bhubaneswar schedules.",
  },
  {
    icon: ShieldCheck,
    title: "Clean and Safe",
    copy: "Daily sanitization, CCTV, changing rooms, and secure locker access.",
  },
];

const progress = [
  { label: "Member retention", value: 96 },
  { label: "Plan adherence", value: 92 },
  { label: "Trial-to-member conversion", value: 89 },
];

const blogs = [
  {
    date: "Saheed Nagar Guide",
    title: "How to train before office without losing your morning",
    copy: "A tight 45-minute plan for Bhubaneswar professionals who need strength, sweat, and a clean exit.",
    image: "/gympro/blog-1.jpg",
  },
  {
    date: "Coach Notes",
    title: "Why most fat-loss plans fail after three weeks",
    copy: "The fix is not a harder diet. It is a repeatable plan, weekly measurement, and sensible recovery.",
    image: "/gympro/blog-2.jpg",
  },
  {
    date: "Weekend Session",
    title: "A beginner-friendly strength circuit for rainy days",
    copy: "A Bhubaneswar monsoon routine using dumbbells, cables, and sled pushes inside the gym.",
    image: "/gympro/blog-3.jpg",
  },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-3 text-sm font-bold uppercase text-[#53f0b8]">
      <Sparkles className="size-5 text-[#fcde3b]" aria-hidden="true" />
      <span>{children}</span>
    </div>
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
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#53f0b8] px-7 text-sm font-bold uppercase text-[#070915] transition hover:bg-[#fcde3b]"
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070915] text-white">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#050711]/88 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-4 sm:px-8">
          <a href="#" aria-label="GymPro home" className="shrink-0">
            <Image
              src="/gympro/logo.svg"
              alt="GymPro"
              width={130}
              height={42}
              priority
              className="h-11 w-auto"
            />
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-semibold text-white/80 transition hover:text-[#53f0b8]"
              >
                {item.label}
              </a>
            ))}
            <details className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-[#53f0b8] [&::-webkit-details-marker]:hidden">
                Programs
                <ChevronDown
                  className="size-4 transition group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="absolute right-0 top-9 w-56 rounded-[8px] border border-white/12 bg-[#0b0e1a] p-2 shadow-2xl shadow-black/40">
                {dropdownItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block rounded-[6px] px-4 py-3 text-sm font-semibold text-white/75 transition hover:bg-white/[0.06] hover:text-[#53f0b8]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </details>
          </nav>
          <div className="hidden lg:block">
            <PrimaryLink>Book Free Trial</PrimaryLink>
          </div>
          <details className="group relative lg:hidden">
            <summary
              className="inline-flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-white/15 text-white [&::-webkit-details-marker]:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </summary>
            <div className="absolute right-0 top-14 w-[calc(100vw-2rem)] max-w-sm rounded-[8px] border border-white/12 bg-[#0b0e1a] p-3 shadow-2xl shadow-black/50">
              {[...navItems, ...dropdownItems].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block rounded-[6px] px-4 py-3 text-base font-semibold text-white/82 transition hover:bg-white/[0.06] hover:text-[#53f0b8]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="tel:+919437245110"
                className="mt-3 flex min-h-12 w-full min-w-0 items-center justify-center rounded-full bg-[#53f0b8] px-4 text-center text-sm font-bold uppercase text-[#070915]"
              >
                Call GymPro BBSR
              </a>
            </div>
          </details>
        </div>
      </header>

      <section className="relative min-h-[690px] pt-20 sm:min-h-[760px]">
        <div className="absolute inset-0">
          <Image
            src="/gympro/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="gympro-photo object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#050711_0%,rgba(5,7,17,0.90)_36%,rgba(5,7,17,0.38)_68%,rgba(5,7,17,0.80)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050711] to-transparent" />
        </div>

        <div className="relative mx-auto grid min-h-[610px] max-w-[1320px] items-center px-4 py-16 sm:min-h-[680px] sm:px-8 sm:py-20 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="max-w-[700px]">
            <SectionEyebrow>Bhubaneswar Fitness &amp; Gym</SectionEyebrow>
            <h1 className="font-bayon text-[3.45rem] uppercase leading-[0.94] text-white sm:text-[5.5rem] lg:text-[7.3rem] xl:text-[8.25rem]">
              Discover GymPRO
              <span className="block text-[#53f0b8]">Your Path To Strength</span>
              and Wellness
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-7 text-[#ddd7cd] sm:text-lg">
              Coach-led strength, fat-loss, and conditioning programs across Saheed Nagar,
              Patia, and Kalinga Nagar.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <PrimaryLink>Book Free Trial</PrimaryLink>
              <a
                href="#about-us"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-bold uppercase text-white transition hover:border-[#fcde3b] hover:text-[#fcde3b]"
              >
                About Us
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 self-end sm:grid-cols-4 sm:gap-4 lg:mt-0 lg:grid-cols-2 lg:justify-self-end xl:grid-cols-4">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="min-h-28 rounded-[8px] border border-white/12 bg-white/[0.07] px-4 py-5 backdrop-blur-sm sm:px-5 sm:py-6"
              >
                <p className="font-bayon text-4xl leading-none text-[#fcde3b] sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase leading-5 text-white/70 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative border-y border-white/10 bg-[#53f0b8] py-4 text-[#070915]">
          <div className="marquee-track flex w-max gap-10 font-bayon text-3xl uppercase">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center gap-10">
                {item}
                <span className="text-[#fcde3b]">+</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="about-us" className="bg-[#050711] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_0.88fr]">
          <div className="relative min-h-[410px] overflow-hidden rounded-[8px] bg-[#111827] sm:min-h-[560px]">
            <Image
              src="/gympro/about.png"
              alt="Two GymPro athletes holding dumbbells"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="gympro-photo object-cover object-bottom"
            />
            <div className="absolute left-5 top-5 rounded-[8px] bg-[#fcde3b] px-5 py-4 text-[#070915] sm:left-6 sm:top-6 sm:px-6 sm:py-5">
              <p className="font-bayon text-4xl leading-none sm:text-5xl">1.2k+</p>
              <p className="text-xs font-bold uppercase sm:text-sm">Active Members</p>
            </div>
          </div>

          <div>
            <SectionEyebrow>About GYMPRO</SectionEyebrow>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              Built for people who want coaching, not guesswork.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#ddd7cd]">
              GymPro Bhubaneswar pairs serious equipment with trainers who actually watch
              your form, track your progress, and adjust your plan as your body changes.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[8px] border border-white/12 bg-white/[0.05] p-6">
                <HeartPulse className="size-10 text-[#53f0b8]" aria-hidden="true" />
                <h3 className="mt-5 font-bayon text-4xl uppercase leading-none">
                  Measured Progress
                </h3>
              </div>
              <div className="rounded-[8px] border border-white/12 bg-white/[0.05] p-6">
                <Users className="size-10 text-[#fcde3b]" aria-hidden="true" />
                <h3 className="mt-5 font-bayon text-4xl uppercase leading-none">
                  Local Community
                </h3>
              </div>
            </div>
            <div className="mt-9">
              <PrimaryLink>Book Assessment</PrimaryLink>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#0b0e1a] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-end">
            <div>
              <SectionEyebrow>Our Services</SectionEyebrow>
              <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
                Coaching tracks for real Bhubaneswar routines
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[#a6a6a6] lg:justify-self-end">
              Choose the lane that fits your goal. Every track has a plan, a coach, and a
              clear next step so training does not become random after week two.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:gap-5">
            {services.map((service) => (
              <a
                key={service.number}
                href="#booking"
                className="group grid gap-6 rounded-[8px] border border-white/12 bg-[#070915] p-6 transition hover:border-[#53f0b8]/70 hover:bg-[#101525] md:grid-cols-[120px_1fr_auto] md:items-center md:p-8"
              >
                <span className="font-bayon text-6xl leading-none text-[#53f0b8]">
                  {service.number}
                </span>
                <span>
                  <span className="block font-bayon text-5xl uppercase leading-none">
                    {service.title}
                  </span>
                  <span className="mt-3 block max-w-2xl text-base leading-7 text-[#a6a6a6]">
                    {service.copy}
                  </span>
                </span>
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-white text-[#070915] transition group-hover:bg-[#fcde3b]">
                  <ArrowUpRight className="size-6" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="membership"
        className="relative overflow-hidden py-20 sm:py-28"
      >
        <div className="absolute inset-0">
          <Image
            src="/gympro/pricing-bg.png"
            alt=""
            fill
            sizes="100vw"
            className="gympro-photo object-cover"
          />
          <div className="absolute inset-0 bg-[#050711]/90" />
        </div>
        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <SectionEyebrow>Our Membership</SectionEyebrow>
              <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
                Bhubaneswar membership plans
              </h2>
              <p className="mt-5 max-w-md text-lg leading-8 text-[#a6a6a6]">
                Transparent monthly pricing in INR. Pick one branch, train across the
                city, or add personal coaching when your goal needs more attention.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Saheed Nagar", "Patia", "Kalinga Nagar", "GST bill available", "Free trial"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {pricing.map((plan) => (
                <article
                  key={plan.name}
                  className={`rounded-[8px] border p-7 ${
                    plan.highlight
                      ? "border-[#53f0b8] bg-[#53f0b8] text-[#070915]"
                      : "border-white/14 bg-[#070915]/92 text-white"
                  }`}
                >
                  <h3 className="font-bayon text-4xl uppercase leading-none">{plan.name}</h3>
                  <div className="mt-6">
                    <span className="block font-bayon text-5xl leading-none sm:text-6xl">
                      {plan.price}
                    </span>
                    <span className="mt-1 block text-sm font-bold uppercase opacity-70">
                      per month
                    </span>
                  </div>
                  <p className="mt-3 text-base font-semibold opacity-75">{plan.note}</p>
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
                      plan.highlight
                        ? "bg-[#070915] text-white hover:bg-[#fcde3b] hover:text-[#070915]"
                        : "bg-white text-[#070915] hover:bg-[#fcde3b]"
                    }`}
                  >
                    Book Trial
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch">
            <div className="rounded-[8px] border border-white/12 bg-white/[0.05] p-6">
              <CalendarDays className="size-10 text-[#fcde3b]" aria-hidden="true" />
              <h3 className="mt-5 font-bayon text-4xl uppercase leading-none">
                Trial includes coach assessment
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#a6a6a6]">
                We check movement quality, training history, work schedule, and branch
                preference before suggesting a plan. No hard sell, no generic chart.
              </p>
              <a
                href="tel:+919437245110"
                className="mt-6 inline-flex text-sm font-bold uppercase text-[#53f0b8] hover:text-[#fcde3b]"
              >
                Call +91 94372 45110
              </a>
            </div>
            <BookingForm />
          </div>
        </div>
      </section>

      <section id="trainers" className="bg-[#050711] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionEyebrow>Our Trainers</SectionEyebrow>
              <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
                Coaches who run the floor
              </h2>
            </div>
            <PrimaryLink>Meet a Coach</PrimaryLink>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((trainer) => (
              <article
                key={trainer.name}
                className="group overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.05]"
              >
                <div className="relative aspect-[0.82] overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={`${trainer.name}, ${trainer.role}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="gympro-photo object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bayon text-4xl uppercase leading-none text-white">
                    {trainer.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#53f0b8]">{trainer.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="facilities" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <Image
            src="/gympro/facilities-bg.png"
            alt=""
            fill
            sizes="100vw"
            className="gympro-photo object-cover"
          />
          <div className="absolute inset-0 bg-[#050711]/86" />
        </div>
        <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionEyebrow>Our Facilities</SectionEyebrow>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              Built for disciplined daily training
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#ddd7cd]">
              The floor is arranged for fast transitions, clean sightlines, and coach
              supervision. You get serious training energy without chaotic crowding.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {facilities.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="rounded-[8px] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm"
                  >
                    <Icon className="size-10 text-[#53f0b8]" aria-hidden="true" />
                    <h3 className="mt-5 font-bayon text-3xl uppercase leading-none">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#a6a6a6]">{item.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
          <div className="relative min-h-[430px] sm:min-h-[600px]">
            <div className="absolute inset-x-3 bottom-0 top-12 rounded-[8px] bg-[#fcde3b] sm:inset-x-4 sm:top-16" />
            <Image
              src="/gympro/facilities.png"
              alt="GymPro athletes training with dumbbells"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="relative z-10 gympro-photo object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-[#050711] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionEyebrow>Our Testimonials</SectionEyebrow>
            <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
              What Bhubaneswar members say
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#a6a6a6]">
              The strongest proof is not a perfect before-after photo. It is members who
              keep showing up because the plan feels clear.
            </p>
            <blockquote className="mt-9 rounded-[8px] border border-white/12 bg-white/[0.05] p-7">
              <p className="text-xl leading-9 text-white/90">
                &quot;I joined the Patia branch after years of random workouts. The coach fixed
                my deadlift, gave me a realistic food plan, and I dropped 7 kg without
                stopping my office routine.&quot;
              </p>
              <footer className="mt-6">
                <p className="font-bayon text-3xl uppercase leading-none">Ananya Mishra</p>
                <p className="mt-1 text-sm font-semibold text-[#53f0b8]">Patia member</p>
              </footer>
            </blockquote>
          </div>

          <div className="grid gap-6 md:grid-cols-[0.8fr_1fr] md:items-center">
            <Image
              src="/gympro/testimonial.png"
              alt="Members training at GymPro"
              width={1256}
              height={954}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="gympro-photo h-full max-h-[620px] w-full rounded-[8px] object-cover"
            />
            <div className="rounded-[8px] border border-white/12 bg-[#0b0e1a] p-7">
              <h3 className="font-bayon text-5xl uppercase leading-none">
                Empower Your Fitness Journey
              </h3>
              <div className="mt-8 space-y-7">
                {progress.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                      <span>{item.label}</span>
                      <span className="text-[#fcde3b]">{item.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/12">
                      <div
                        className="h-full rounded-full bg-[#53f0b8]"
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="blogs" className="bg-[#0b0e1a] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionEyebrow>Our Blogs</SectionEyebrow>
              <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
                Training Journal
              </h2>
            </div>
            <a
              href="#booking"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-bold uppercase text-white transition hover:border-[#fcde3b] hover:text-[#fcde3b]"
            >
              Ask a Coach
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {blogs.map((post) => (
              <article
                key={post.title}
                className="group overflow-hidden rounded-[8px] border border-white/12 bg-[#070915]"
              >
                <div className="relative aspect-[1.38] overflow-hidden">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="gympro-photo object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-bold uppercase text-[#53f0b8]">{post.date}</p>
                  <h3 className="mt-4 font-bayon text-4xl uppercase leading-none">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-[#a6a6a6]">{post.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#53f0b8] py-14 text-[#070915] sm:py-16">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-bayon text-5xl uppercase leading-none sm:text-7xl">
            Book a trial in Bhubaneswar
            <span className="block">before you buy a plan</span>
          </h2>
          <a
            href="#booking"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#070915] px-7 text-sm font-bold uppercase text-white transition hover:bg-[#fcde3b] hover:text-[#070915]"
          >
            Book Free Trial
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer id="contact" className="bg-[#050711] py-16">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:px-8 lg:grid-cols-[1.2fr_0.7fr_1fr_1fr]">
          <div>
            <Image
              src="/gympro/footer-logo.svg"
              alt="GymPro"
              width={130}
              height={42}
              className="h-11 w-auto"
            />
            <p className="mt-6 max-w-sm text-base leading-7 text-[#a6a6a6]">
              Coach-led strength, conditioning, and fat-loss training for Bhubaneswar
              members who want a clear plan and a serious floor.
            </p>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#53f0b8]">Company</h3>
            <ul className="mt-5 space-y-3 text-[#ddd7cd]">
              {[
                ["About Us", "#about-us"],
                ["Services", "#services"],
                ["Membership", "#membership"],
                ["Book Trial", "#booking"],
              ].map(([item, href]) => (
                <li key={item}>
                  <a href={href} className="transition hover:text-[#fcde3b]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#53f0b8]">
              Operational Hour
            </h3>
            <dl className="mt-5 space-y-4 text-sm text-[#a6a6a6]">
              <div className="flex justify-between gap-6 border-b border-white/20 pb-3">
                <dt>Monday - Friday :</dt>
                <dd>05:30 AM - 10:30 PM</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-white/20 pb-3">
                <dt>Saturday :</dt>
                <dd>06:00 AM - 09:00 PM</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt>Sunday :</dt>
                <dd>07:00 AM - 01:00 PM</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="font-bayon text-3xl uppercase text-[#53f0b8]">Contact Us</h3>
            <ul className="mt-5 space-y-4 text-[#ddd7cd]">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 text-[#fcde3b]" aria-hidden="true" />
                <a href="tel:+919437245110" className="hover:text-[#fcde3b]">
                  +91 94372 45110
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 text-[#fcde3b]" aria-hidden="true" />
                <a href="mailto:hello@gymprobbsr.in" className="hover:text-[#fcde3b]">
                  hello@gymprobbsr.in
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#fcde3b]" aria-hidden="true" />
                <a href="https://www.google.com/maps" className="hover:text-[#fcde3b]">
                  Plot 214, Saheed Nagar, Bhubaneswar 751007
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1320px] flex-col gap-4 border-t border-white/12 px-4 pt-8 text-sm text-[#a6a6a6] sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>
            Copyright 2026 All Right Reserved by{" "}
            <a href="#contact" className="text-[#fcde3b]">
              GymPro Bhubaneswar
            </a>
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#fcde3b]">
              Terms &amp; Conditions
            </a>
            <a href="#" className="text-[#fcde3b]">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
