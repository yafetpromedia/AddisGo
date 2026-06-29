"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IconBox } from "@/components/ui/FlatIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { transportPhotos } from "@/lib/transport-photos";

function PhotoCard({
  photo,
  index,
}: {
  photo: (typeof transportPhotos)[0];
  index: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group relative h-full min-h-[200px] overflow-hidden rounded-xl border border-white/[0.08] sm:min-h-[220px] sm:rounded-2xl ${photo.className}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1536px) 50vw, 22vw"
        className="object-cover brightness-[1.1] saturate-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        priority={index < 2}
      />

      {/* Caption scrim — bottom only, photos stay visible */}
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-near-black/85 via-near-black/35 to-transparent" />

      <figcaption className="absolute inset-x-0 bottom-0 z-10 px-3.5 pb-3.5 sm:px-4 sm:pb-4">
        <div className="flex items-center gap-2.5">
          <IconBox
            name={photo.icon}
            variant="yellow"
            size={16}
            className="shrink-0"
          />
          <p className="font-heading text-xs font-semibold leading-snug text-white sm:text-sm">
            {photo.caption}
          </p>
        </div>
      </figcaption>

      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.08] transition-colors duration-500 group-hover:ring-taxi-yellow/30 sm:rounded-2xl" />
    </motion.figure>
  );
}

const transportTags = ["Taxis", "Light Rail", "Minibus", "Walking", "Timetable"];

export function TransportGallery() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-near-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(0,212,255,0.07)_0%,transparent_60%)]" />

      <div className="relative mx-auto w-full px-4 sm:px-6 md:max-w-3xl md:px-8 lg:max-w-4xl xl:max-w-[min(1000px,68vw)] 2xl:max-w-[min(1200px,60vw)]">
        <SectionHeader
          label="The City"
          labelClassName="text-gps-blue"
          title={
            <>
              Real streets.
              <br className="hidden sm:block" />
              <span className="text-gradient-gold"> Real transport.</span>
            </>
          }
          description="Addis Go is built for the way people actually move — rain or shine, day or night."
        />

        <div className="mt-2 grid grid-cols-1 gap-3 sm:gap-3.5 md:grid-cols-3 md:grid-rows-[repeat(4,minmax(180px,auto))] md:gap-3.5 lg:grid-rows-[repeat(4,minmax(200px,auto))] 2xl:grid-rows-[repeat(4,minmax(190px,auto))] 2xl:gap-3.5">
          {transportPhotos.map((photo, i) => (
            <PhotoCard key={photo.src} photo={photo} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8"
        >
          {transportTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-1.5 text-xs text-white/55 backdrop-blur-sm transition-colors hover:border-white/20 hover:text-white/80"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
