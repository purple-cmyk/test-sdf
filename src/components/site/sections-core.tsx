import { useEffect, useState } from "react";
import { CalendarDays, MapPin, Sparkles, ArrowUpRight } from "lucide-react";
import { MagneticLink, Reveal, Section, SectionHeading } from "./primitives";
import { images } from "./data";

/* --------------------- SECTION 03 — CONFERENCE ------------------------ */
const TARGET = new Date("2027-01-03T09:00:00Z").getTime();

function Countdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(TARGET - Date.now(), 0);
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const cells: Array<[string, number]> = [
    ["Days", t.d],
    ["Hours", t.h],
    ["Minutes", t.m],
    ["Seconds", t.s],
  ];

  return (
    <div className="grid grid-cols-4 gap-px overflow-hidden rounded-sm border border-border bg-border">
      {cells.map(([label, v]) => (
        <div key={label} className="bg-surface/70 px-2 py-5 text-center backdrop-blur-lg">
          <p className="font-display text-[clamp(1.4rem,3.2vw,2.4rem)] leading-none font-medium tabular-nums text-foreground">
            {String(v).padStart(2, "0")}
          </p>
          <p className="mt-2 font-mono text-[9px] tracking-[0.22em] text-muted-foreground">
            {label.toUpperCase()}
          </p>
        </div>
      ))}
    </div>
  );
}

export function Conference() {
  return (
    <section id="conference" className="relative overflow-hidden border-y border-border/60">
      <div className="absolute inset-0">
        <img
          src={images.confStage}
          alt="SDF Summit main stage"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          width={1600}
          height={1000}
          className="h-full w-full object-cover opacity-[0.25]"
        />
        <div className="absolute inset-0 bg-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 py-28 md:px-10 md:py-40 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <SectionHeading
            index=""
            eyebrow=""
            title="ICDF 2027"
            description="Two days of original research all under one roof, with the people who are actually doing the work."
          />

          <Reveal delay={0.2} className="mt-12">
            <dl className="grid gap-8 sm:grid-cols-3">
              {[
                { icon: CalendarDays, label: "Date", value: "7–8 Jan 2027" },
                { icon: MapPin, label: "Venue", value: "Eros Hotel, Nehru Place" },
                { icon: Sparkles, label: "Theme", value: "Digital Forensic" },
              ].map((d) => (
                <div key={d.label}>
                  <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-muted-foreground">
                    <d.icon className="h-3.5 w-3.5 text-primary" />
                    {d.label.toUpperCase()}
                  </dt>
                  <dd className="mt-3 font-display text-lg leading-snug tracking-tight">
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="glass relative rounded-sm p-6 shadow-none md:p-9">
            <div
              aria-hidden
              className="absolute inset-x-8 -top-px h-px bg-[var(--gradient-line)]"
            />
            <p className="eyebrow">Past editions</p>
            <div className="mt-5 space-y-4">
              <p className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
                A snapshot of the work, the people, and the moments that shaped the community.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Explore the keynotes, research conversations, and leadership discussions from previous years.
              </p>
            </div>

            <MagneticLink
              href="https://www.ifip119.org/Conferences/"
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              className="mt-8 w-full justify-center"
            >
              View past conferences
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
