"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "I finally stopped getting lost when changing taxis. Addis Go tells me exactly where to get off.",
    author: "University Student",
    location: "Addis Ababa University",
    rating: 5,
  },
  {
    quote:
      "As a visitor, I was terrified of the taxi system. This app made me feel like a local within a day.",
    author: "Tourist",
    location: "From Germany",
    rating: 5,
  },
  {
    quote:
      "I save 30 minutes every morning on my commute. The route suggestions are incredibly accurate.",
    author: "Office Worker",
    location: "Bole Area",
    rating: 5,
  },
  {
    quote:
      "My whole family uses it now. Even my parents who don't speak much English can follow the app.",
    author: "Parent",
    location: "Megenagna",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium tracking-widest text-taxi-yellow uppercase">
            Testimonials
          </p>
          <h2 className="font-heading text-3xl font-bold md:text-5xl">
            Loved by the
            <br />
            <span className="text-gradient-gold">Addis community</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="mb-4 flex text-taxi-yellow">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>
              <blockquote className="mb-4 text-base leading-relaxed text-white/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div>
                <p className="font-heading text-sm font-semibold">{t.author}</p>
                <p className="text-xs text-white/40">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
