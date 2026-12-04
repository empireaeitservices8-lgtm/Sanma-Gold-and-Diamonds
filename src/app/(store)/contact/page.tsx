"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

const contactCards = [
  {
    icon: MapPin,
    title: "Visit Our Showroom",
    line1: "Sanma Gold & Diamonds Flagship",
    line2: "Jewellery Avenue, Kerala, India",
  },
  {
    icon: Phone,
    title: "Speak With Us",
    line1: "+91 98765 43210",
    line2: "Direct showroom assistance",
  },
  {
    icon: Mail,
    title: "Email Enquiries",
    line1: "hello@sanmagold.com",
    line2: "We reply within 24 hours",
  },
  {
    icon: Clock,
    title: "Showroom Hours",
    line1: "Mon – Sat: 10:00 AM – 8:00 PM",
    line2: "Sunday: 11:00 AM – 6:00 PM",
  },
];

export default function ContactPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Thank you for reaching out. Your enquiry has been recorded in demo mode — connect an email service to receive live messages."
    );
  }

  return (
    <main className="min-h-screen bg-[#FBF2E3]">
      <PageHero
        eyebrow="We Are Here For You"
        titleStart="Contact"
        titleAccent="Sanma"
        description="Have a question about our jewellery, bridal styling, or custom orders? Send us an enquiry and our specialists will assist you."
        imageSrc="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Sanma Gold and Diamonds showroom"
      />

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:py-20">
        {/* Left: Showroom Details */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A0F18]">
              Get In Touch
            </p>
            <span className="h-px w-10 bg-[#C9A24B]" />
          </div>
          <h2 className="text-3xl tracking-tight text-[#1A1412] sm:text-4xl">
            <span className="font-bold">We&apos;d Love To</span>{" "}
            <span className="font-light text-[#5A0F18]">Hear From You</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#5C4F48]">
            Whether you are exploring a collection, looking for a special gift,
            or need product information, our team is ready to help.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex items-start gap-4 rounded-2xl border border-[#D6C5B3]/65 bg-[#F4E9D7]/60 p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FBF2E3]">
                    <Icon size={19} strokeWidth={1.6} className="text-[#5A0F18]" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-lg text-[#1A1412]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#2A1F1D]">
                      {card.line1}
                    </p>
                    <p className="text-xs text-[#5C4F48]">{card.line2}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl bg-[#5A0F18] p-6 text-[#FBF2E3]">
            <div className="flex items-center gap-3 text-[#C9A24B]">
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Private Consultation
              </span>
              <span className="h-px w-8 bg-[#C9A24B]" />
            </div>
            <p className="mt-2 text-sm leading-7 text-[#FBF2E3]/85">
              Planning a bridal trousseau or bespoke diamond piece? Book a
              one-on-one viewing with our jewellery consultants.
            </p>
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="rounded-2xl border border-[#D6C5B3]/70 bg-[#F4E9D7]/65 p-6 sm:p-10">
          <h2 className="text-2xl tracking-tight text-[#1A1412] sm:text-3xl">
            <span className="font-bold">Send Us An</span>{" "}
            <span className="font-light text-[#5A0F18]">Enquiry</span>
          </h2>
          <p className="mt-2 text-sm text-[#5C4F48]">
            Fill out the form below and we will get back to you shortly.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                Full Name *
                <input
                  required
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>

              <label className="block text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
                />
              </label>
            </div>

            <label className="block text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
              Email Address *
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
              />
            </label>

            <label className="block text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
              Subject *
              <select
                required
                name="subject"
                defaultValue=""
                className="mt-2 w-full rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
              >
                <option value="" disabled>
                  Select an enquiry type
                </option>
                <option value="product">Product Enquiry</option>
                <option value="bridal">Bridal / Private Viewing</option>
                <option value="order">Order Assistance</option>
                <option value="custom">Custom Jewellery</option>
                <option value="other">Other</option>
              </select>
            </label>

            <label className="block text-xs font-medium uppercase tracking-wider text-[#2A1F1D]">
              Your Message *
              <textarea
                required
                name="message"
                rows={5}
                placeholder="How can we help you?"
                className="mt-2 w-full resize-y rounded-xl border border-[#8C7A6B]/45 bg-[#FBF2E3] px-4 py-3 text-sm normal-case tracking-normal text-[#1A1412] outline-none transition focus:border-[#5A0F18]"
              />
            </label>

            {message && (
              <p
                role="status"
                className="rounded-xl border border-[#C9A24B]/50 bg-[#FBF2E3] p-4 text-sm leading-6 text-[#5A0F18]"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-full bg-[#5A0F18] px-6 py-4 text-sm font-medium text-white shadow-sm transition hover:bg-[#430A11]"
            >
              Send Enquiry <Send size={16} />
            </button>

            <p className="text-center text-xs leading-6 text-[#5C4F48]">
              Demo form only. No information is currently sent or stored.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
