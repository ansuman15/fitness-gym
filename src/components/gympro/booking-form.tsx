"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const branches = ["Saheed Nagar", "Patia", "Kalinga Nagar"];
const plans = ["Starter", "Transformation", "Athlete"];
const slots = [
  "6:00 AM strength floor",
  "7:30 AM HIIT group",
  "6:00 PM strength floor",
  "8:00 PM mobility and recovery",
];

export function BookingForm() {
  const [message, setMessage] = useState("");

  return (
    <form
      id="booking"
      className="grid gap-4 rounded-[8px] border border-white/12 bg-[#0b0e1a] p-5 shadow-2xl shadow-black/30 sm:p-7"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get("name") || "Guest").trim() || "Guest";
        const branch = String(form.get("branch") || branches[0]);
        const slot = String(form.get("slot") || slots[0]);
        setMessage(
          `${name}, your ${branch} trial request is noted for ${slot}. Our Bhubaneswar desk will call you shortly.`,
        );
        event.currentTarget.reset();
      }}
    >
      <div>
        <p className="text-sm font-bold uppercase text-[#53f0b8]">Book in Bhubaneswar</p>
        <h3 className="mt-2 font-bayon text-4xl uppercase leading-none text-white">
          Free Trial Session
        </h3>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Full name
          <input
            name="name"
            required
            placeholder="Your name"
            className="min-h-12 rounded-[8px] border border-white/12 bg-white/[0.06] px-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#53f0b8]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Phone
          <input
            name="phone"
            required
            inputMode="tel"
            placeholder="+91 phone number"
            className="min-h-12 rounded-[8px] border border-white/12 bg-white/[0.06] px-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#53f0b8]"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Branch
          <select
            name="branch"
            className="min-h-12 rounded-[8px] border border-white/12 bg-[#070915] px-4 text-white outline-none transition focus:border-[#53f0b8]"
          >
            {branches.map((branch) => (
              <option key={branch}>{branch}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Plan
          <select
            name="plan"
            className="min-h-12 rounded-[8px] border border-white/12 bg-[#070915] px-4 text-white outline-none transition focus:border-[#53f0b8]"
          >
            {plans.map((plan) => (
              <option key={plan}>{plan}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Preferred slot
          <select
            name="slot"
            className="min-h-12 rounded-[8px] border border-white/12 bg-[#070915] px-4 text-white outline-none transition focus:border-[#53f0b8]"
          >
            {slots.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#53f0b8] px-7 text-sm font-bold uppercase text-[#070915] transition hover:bg-[#fcde3b]"
        >
          Confirm trial
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
        <a
          href="https://wa.me/919437245110?text=I%20want%20to%20book%20a%20GymPro%20Bhubaneswar%20trial"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-white/18 px-7 text-sm font-bold uppercase text-white transition hover:border-[#fcde3b] hover:text-[#fcde3b]"
        >
          WhatsApp desk
        </a>
      </div>

      {message ? (
        <p className="flex gap-2 rounded-[8px] border border-[#53f0b8]/30 bg-[#53f0b8]/10 p-3 text-sm font-semibold leading-6 text-[#dffff2]">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#53f0b8]" aria-hidden="true" />
          <span>{message}</span>
        </p>
      ) : null}
    </form>
  );
}
