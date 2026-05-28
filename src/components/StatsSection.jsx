"use client";

import Image from "next/image";
import {
  BriefcaseBusiness,
  Building2,
  CircleUserRound,
  Star,
} from "lucide-react";

const stats = [
  {
    id: 1,
    icon: <BriefcaseBusiness size={22} />,
    value: "50K",
    label: "Active Jobs",
  },
  {
    id: 2,
    icon: <Building2 size={22} />,
    value: "12K",
    label: "Companies",
  },
  {
    id: 3,
    icon: <CircleUserRound size={22} />,
    value: "2M",
    label: "Job Seekers",
  },
  {
    id: 4,
    icon: <Star size={22} />,
    value: "97%",
    label: "Satisfaction Rate",
  },
];

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0">
        {/* Globe Background Image */}
        <Image
          src="/images/globe.png"
          alt="Globe"
          fill
          priority
          className="object-cover object-center opacity-90"
        />

        {/* Purple Glow */}
        <div className="absolute left-1/2 top-20 h-125 w-225 -translate-x-1/2 rounded-full bg-violet-700/40 blur-3xl" />

        {/* Stars Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-size-[28px_28px] opacity-30" />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <h2 className="text-3xl font-semibold leading-tight text-muted">
            Assisting over <span className="text-white">15,000 job seekers</span>
            <br />
            find their dream positions.
          </h2>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.id}
              className="
                rounded-3xl
                border border-white/10
                bg-white/3
                p-7
                backdrop-blur-xl
                transition-all duration-300
                hover:-translate-y-1
                hover:border-violet-500/40
                hover:bg-white/5
              "
            >
              {/* Icon */}
              <div className="mb-10 text-white/80">{item.icon}</div>

              {/* Number */}
              <h3 className="text-5xl font-bold text-white">
                {item.value}
              </h3>

              {/* Label */}
              <p className="mt-3 text-base text-gray-300">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}