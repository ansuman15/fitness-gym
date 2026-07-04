"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const goals = ["First Visit", "Daily Access", "Coached Plan", "Group Session"];
const slots = [
  "Morning training window",
  "Afternoon floor check",
  "Evening strength session",
  "Late training before 10:30 pm",
];

export function BookingForm() {
  const [message, setMessage] = useState("");

  return (
    <form
      id="booking"
      className="grid gap-4 rounded-[8px] border border-white/12 bg-[#10110d] p-5 shadow-2xl shadow-black/35 sm:p-7"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get("name") || "Guest").trim() || "Guest";
        const goal = String(form.get("goal") || goals[0]);
        const slot = String(form.get("slot") || slots[0]);
        setMessage(
          `${name}, your DK 2 MORE FITNESS ${goal.toLowerCase()} callback request is noted for the ${slot.toLowerCase()}. Call or WhatsApp the desk for fastest confirmation.`,
        );
        event.currentTarget.reset();
      }}
    >
      <div>
        <p className="text-sm font-extrabold uppercase text-[#c8ff00]">Book DK 2 MORE</p>
        <h3 className="mt-2 font-bayon text-4xl uppercase leading-none text-white">
          Visit and Membership Callback
        </h3>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-white/82">
          Full name
          <input
            name="name"
            required
            placeholder="Your name"
            className="min-h-12 rounded-[8px] border border-white/12 bg-white/[0.06] px-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#c8ff00]"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-white/82">
          Phone
          <input
            name="phone"
            required
            inputMode="tel"
            placeholder="+91 phone number"
            className="min-h-12 rounded-[8px] border border-white/12 bg-white/[0.06] px-4 text-white outline-none transition placeholder:text-white/35 focus:border-[#c8ff00]"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-white/82">
          Goal
          <select
            name="goal"
            className="min-h-12 rounded-[8px] border border-white/12 bg-[#191b15] px-4 text-white outline-none transition focus:border-[#c8ff00]"
          >
            {goals.map((goal) => (
              <option key={goal}>{goal}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-white/82">
          Preferred slot
          <select
            name="slot"
            className="min-h-12 rounded-[8px] border border-white/12 bg-[#191b15] px-4 text-white outline-none transition focus:border-[#c8ff00]"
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
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#c8ff00] px-7 text-sm font-extrabold uppercase text-[#10110d] transition hover:bg-[#ff5b2e] hover:text-white"
        >
          Request Callback
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
        <a
          href="https://wa.me/917008060780?text=I%20want%20to%20book%20a%20visit%20at%20DK%202%20MORE%20FITNESS"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-white/18 px-7 text-sm font-extrabold uppercase text-white transition hover:border-[#c8ff00] hover:text-[#c8ff00]"
        >
          WhatsApp desk
        </a>
      </div>

      {message ? (
        <p className="flex gap-2 rounded-[8px] border border-[#c8ff00]/35 bg-[#c8ff00]/10 p-3 text-sm font-bold leading-6 text-[#f4f5ef]">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#c8ff00]" aria-hidden="true" />
          <span>{message}</span>
        </p>
      ) : null}
    </form>
  );
}
