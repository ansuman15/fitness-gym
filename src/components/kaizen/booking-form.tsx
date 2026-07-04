"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const goals = ["Trial Visit", "Monthly Access", "Personal Plan"];
const slots = [
  "6:00 AM cardio floor",
  "7:30 AM strength circuit",
  "6:00 PM weight training",
  "8:00 PM mobility and light cardio",
];

export function BookingForm() {
  const [message, setMessage] = useState("");

  return (
    <form
      id="booking"
      className="grid gap-4 rounded-[8px] border border-white/12 bg-[#171b27] p-5 shadow-2xl shadow-black/30 sm:p-7"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get("name") || "Guest").trim() || "Guest";
        const goal = String(form.get("goal") || goals[0]);
        const slot = String(form.get("slot") || slots[0]);
        setMessage(
          `${name}, your Kaizen ${goal.toLowerCase()} request is noted for ${slot}. The Kalinga Nagar desk will call you shortly.`,
        );
        event.currentTarget.reset();
      }}
    >
      <div>
        <p className="text-sm font-bold uppercase text-[#78b7ff]">Book at Kaizen</p>
        <h3 className="mt-2 font-bayon text-4xl uppercase leading-none text-white">
          Trial and Membership Callback
        </h3>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Full name
          <input
            name="name"
            required
            placeholder="Your name"
            className="min-h-12 rounded-[8px] border border-white/12 bg-white/[0.06] px-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#78b7ff]"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Phone
          <input
            name="phone"
            required
            inputMode="tel"
            placeholder="+91 phone number"
            className="min-h-12 rounded-[8px] border border-white/12 bg-white/[0.06] px-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#78b7ff]"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Goal
          <select
            name="goal"
            className="min-h-12 rounded-[8px] border border-white/12 bg-[#10131b] px-4 text-white outline-none transition focus:border-[#78b7ff]"
          >
            {goals.map((goal) => (
              <option key={goal}>{goal}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-white/80">
          Preferred slot
          <select
            name="slot"
            className="min-h-12 rounded-[8px] border border-white/12 bg-[#10131b] px-4 text-white outline-none transition focus:border-[#78b7ff]"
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
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#d8171f] px-7 text-sm font-bold uppercase text-white transition hover:bg-[#1b75d0]"
        >
          Request Callback
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
        <a
          href="https://wa.me/919827078181?text=I%20want%20to%20book%20a%20trial%20at%20Kaizen%20Fitness%20Studio"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-white/18 px-7 text-sm font-bold uppercase text-white transition hover:border-[#78b7ff] hover:text-[#78b7ff]"
        >
          WhatsApp desk
        </a>
      </div>

      {message ? (
        <p className="flex gap-2 rounded-[8px] border border-[#78b7ff]/30 bg-[#78b7ff]/10 p-3 text-sm font-semibold leading-6 text-[#eef7ff]">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#78b7ff]" aria-hidden="true" />
          <span>{message}</span>
        </p>
      ) : null}
    </form>
  );
}
