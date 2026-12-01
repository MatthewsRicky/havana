"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  CheckCircle2,
} from "lucide-react";

const initialForm = {
  location: "Diani",
  date: "",
  time: "",
  guests: "2",
  occasion: "",
  name: "",
  phone: "",
  email: "",
  requests: "",
  website: "",
};

const inputClass =
  "w-full rounded-none border border-havana-espresso/15 bg-white/70 px-4 py-3.5 text-sm text-havana-espresso outline-none transition placeholder:text-havana-muted/70 focus:border-havana-gold";

const labelClass =
  "mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-havana-espresso/70";

export default function Reservations() {
  const [form, setForm] = useState(initialForm);

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [message, setMessage] = useState("");

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          guests: Number(form.guests),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "We couldn't submit your request. Please try again.",
        );
      }

      setStatus("success");

      setMessage(
        result.message ||
          "Your reservation request has been received. Our team will contact you to confirm.",
      );

      setForm(initialForm);
    } catch (error) {
      setStatus("error");

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <section
      id="reservations"
      className="relative overflow-hidden bg-havana-cream px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-havana-gold/5 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-havana-burgundy/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        {/* Introductory content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-center"
        >
          <span className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-havana-gold">
            Your table awaits
          </span>

          <h2 className="font-display text-5xl leading-[1.08] text-havana-espresso sm:text-6xl">
            Make an
            <br />
            evening of it.
          </h2>

          <p className="mt-7 max-w-md text-sm leading-8 text-havana-muted">
            Whether it&apos;s an intimate dinner, a celebration with friends, or
            simply a reason to enjoy good food, we&apos;d love to welcome you.
            Send us a reservation request and our team will be in touch.
          </p>

          <div className="mt-12 space-y-6 border-t border-havana-espresso/10 pt-8">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-havana-gold" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-havana-espresso">
                  Two locations
                </p>

                <p className="mt-2 text-sm text-havana-muted">
                  Nairobi · Diani Beach
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CalendarDays className="mt-1 h-4 w-4 shrink-0 text-havana-gold" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-havana-espresso">
                  Personalised service
                </p>

                <p className="mt-2 text-sm text-havana-muted">
                  Let us know about your occasion or special requests.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Reservation form */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="border border-havana-espresso/10 bg-white/65 p-6 shadow-[0_20px_70px_rgba(38,19,21,0.06)] sm:p-10"
        >
          <div className="mb-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-havana-gold">
              Reservations
            </span>

            <h3 className="mt-3 font-display text-3xl text-havana-espresso">
              Reserve your table
            </h3>

            <p className="mt-2 text-sm text-havana-muted">
              Complete the details below to send us a request.
            </p>
          </div>

          {status === "success" ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-havana-gold" />

              <h4 className="mt-6 font-display text-3xl text-havana-espresso">
                Thank you.
              </h4>

              <p className="mt-4 max-w-sm text-sm leading-7 text-havana-muted">
                {message}
              </p>

              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setMessage("");
                }}
                className="mt-8 border border-havana-gold px-7 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-havana-burgundy transition hover:bg-havana-burgundy hover:text-white"
              >
                Make another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Location and party size */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="reservation-location">
                    Location
                  </label>

                  <select
                    id="reservation-location"
                    value={form.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    className={inputClass}
                    required
                  >
                    <option value="Diani">Diani Beach</option>
                    <option value="Nairobi">Nairobi</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="reservation-guests">
                    Number of guests
                  </label>

                  <div className="relative">
                    <Users className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-havana-gold" />

                    <select
                      id="reservation-guests"
                      value={form.guests}
                      onChange={(e) => updateField("guests", e.target.value)}
                      className={`${inputClass} pl-11`}
                    >
                      {Array.from({ length: 30 }, (_, i) => i + 1).map(
                        (count) => (
                          <option key={count} value={count}>
                            {count} {count === 1 ? "Guest" : "Guests"}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className={labelClass} htmlFor="reservation-date">
                    Date
                  </label>

                  <input
                    id="reservation-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>

                {/* Time */}
                <div>
                  <label className={labelClass} htmlFor="reservation-time">
                    Preferred time
                  </label>

                  <div className="relative">
                    <Clock3 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-havana-gold" />

                    <select
                      id="reservation-time"
                      value={form.time}
                      onChange={(e) => updateField("time", e.target.value)}
                      className={`${inputClass} pl-11`}
                      required
                    >
                      <option value="">Select a time</option>

                      {Array.from({ length: 25 }, (_, i) => {
                        const hour = 10 + Math.floor(i / 2);
                        const minute = i % 2 === 0 ? "00" : "30";

                        const value = `${String(hour).padStart(2, "0")}:${minute}`;

                        const displayHour = hour % 12 || 12;

                        return (
                          <option key={value} value={value}>
                            {displayHour}:{minute} {hour >= 12 ? "PM" : "AM"}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>
              </div>

              {/* Occasion */}
              <div>
                <label className={labelClass} htmlFor="reservation-occasion">
                  Occasion{" "}
                  <span className="normal-case tracking-normal">
                    (optional)
                  </span>
                </label>

                <select
                  id="reservation-occasion"
                  value={form.occasion}
                  onChange={(e) => updateField("occasion", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Just dining</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Date night">Date night</option>
                  <option value="Business meeting">Business meeting</option>
                  <option value="Family gathering">Family gathering</option>
                  <option value="Other celebration">Other celebration</option>
                </select>
              </div>

              {/* Contact details */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="reservation-name">
                    Your name
                  </label>

                  <input
                    id="reservation-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Full name"
                    className={inputClass}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="reservation-phone">
                    Phone number
                  </label>

                  <input
                    id="reservation-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+254..."
                    className={inputClass}
                    required
                    minLength={7}
                    maxLength={30}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className={labelClass} htmlFor="reservation-email">
                  Email address{" "}
                  <span className="normal-case tracking-normal">
                    (optional)
                  </span>
                </label>

                <input
                  id="reservation-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              {/* Special requests */}
              <div>
                <label className={labelClass} htmlFor="reservation-requests">
                  Special requests{" "}
                  <span className="normal-case tracking-normal">
                    (optional)
                  </span>
                </label>

                <textarea
                  id="reservation-requests"
                  value={form.requests}
                  onChange={(e) => updateField("requests", e.target.value)}
                  placeholder="Any preferences or additional information?"
                  rows={3}
                  maxLength={1000}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="reservation-website">Website</label>

                <input
                  id="reservation-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField("website", e.target.value)}
                />
              </div>

              {/* Error message */}
              {status === "error" && (
                <p
                  role="alert"
                  className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {message}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-havana-burgundy px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-havana-espresso disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading"
                  ? "Sending request..."
                  : "Request a reservation"}
              </button>

              <p className="text-center text-[11px] leading-5 text-havana-muted">
                Your reservation is not confirmed until our team contacts you.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
