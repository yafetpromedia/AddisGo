"use client";

import { motion } from "framer-motion";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function PhoneMockupSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 aurora-bg opacity-40" />

      <div className="container-app relative">
        <SectionHeader
          label="The App"
          labelClassName="text-taxi-yellow"
          title={
            <>
              Everything you need,
              <br className="hidden sm:block" />
              <span className="text-gradient-blue"> in one screen</span>
            </>
          }
          description="Full-screen app preview — move your mouse to tilt the phone"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <PhoneMockup variant="detail" />
        </motion.div>
      </div>
    </section>
  );
}
