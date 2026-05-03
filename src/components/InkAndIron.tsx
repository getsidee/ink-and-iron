import { useState } from "react";
import { CustomCursor } from "./CustomCursor";

import t1 from "@/assets/tattoo-1.jpg";
import t2 from "@/assets/tattoo-2.jpg";
import t3 from "@/assets/tattoo-3.jpg";
import t4 from "@/assets/tattoo-4.jpg";
import t5 from "@/assets/tattoo-5.jpg";
import t6 from "@/assets/tattoo-6.jpg";
import heroBg from "@/assets/hero-bg.jpg";

/* ----------------------------------------------------------------
 * INK & IRON — vintage American Traditional tattoo studio landing
 * Layout logic: single long page broken into self-contained sections.
 * Each section is bordered like a vintage print plate (thick black borders,
 * sharp corners, hard offset shadows, parchment background).
 * --------------------------------------------------------------- */

const PORTFOLIO = [
  { src: t1, alt: "Eagle and rose flash sheet", span: "row-span-2" },
  { src: t2, alt: "Swallow and rose tattoo on arm", span: "" },
  { src: t3, alt: "Panther and dagger tattoo", span: "row-span-2" },
  { src: t4, alt: "Lighthouse and waves tattoo", span: "" },
  { src: t5, alt: "Skull and roses tattoo", span: "" },
  { src: t6, alt: "Traditional ship tattoo", span: "" },
];

/* SVG paths for the small "flash" icons — kept inline so they inherit currentColor */
const FLASH = [
  { name: "Skull", d: "M32 4c-13 0-22 9-22 22 0 7 3 12 8 16v8h6v-6h4v6h8v-6h4v6h6v-8c5-4 8-9 8-16 0-13-9-22-22-22zm-8 22a4 4 0 110 8 4 4 0 010-8zm16 0a4 4 0 110 8 4 4 0 010-8z" },
  { name: "Rose", d: "M32 6c8 0 14 6 14 14 0 4-2 8-6 10 6 2 10 7 10 13 0 8-7 14-18 14s-18-6-18-14c0-6 4-11 10-13-4-2-6-6-6-10 0-8 6-14 14-14zm0 8a6 6 0 100 12 6 6 0 000-12z" },
  { name: "Dagger", d: "M32 2L26 14h12L32 2zM28 14v28h-6l10 18 10-18h-6V14h-8z" },
  { name: "Anchor", d: "M32 6a4 4 0 110 8 4 4 0 010-8zm-2 12h4v6h8v4h-8v18c8-1 14-6 16-14h-4l8-10 8 10h-4c-2 14-12 22-26 22S8 46 6 32H2l8-10 8 10h-4c2 8 8 13 16 14V28h-8v-4h8v-6z" },
  { name: "Heart", d: "M32 56S6 40 6 22a14 14 0 0126-7 14 14 0 0126 7c0 18-26 34-26 34z" },
  { name: "Snake", d: "M8 16c8 0 8 8 16 8s8-8 16-8 8 8 16 8v8c-8 0-8-8-16-8s-8 8-16 8-8-8-16-8v-8zm44 18a4 4 0 11-8 0 4 4 0 018 0z" },
  { name: "Eye", d: "M32 16C16 16 4 32 4 32s12 16 28 16 28-16 28-16-12-16-28-16zm0 8a8 8 0 110 16 8 8 0 010-16z" },
  { name: "Star", d: "M32 4l7 18 20 2-15 14 5 20-17-11-17 11 5-20L5 24l20-2z" },
  { name: "Horseshoe", d: "M16 8h8v22a8 8 0 0016 0V8h8v22a16 16 0 01-32 0V8zm-2 36h6v6h-6v-6zm30 0h6v6h-6v-6z" },
  { name: "Cross", d: "M26 4h12v18h18v12H38v26H26V34H8V22h18z" },
  { name: "Bottle", d: "M24 4h16v8l4 8v40H20V20l4-8V4zm0 22h16v24H24V26z" },
  { name: "Lightning", d: "M36 4L12 34h12L20 60l24-30H32l4-26z" },
];

function FlashIcon({ d, name, active, onClick }: { d: string; name: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor="hover"
      aria-pressed={active}
      aria-label={name}
      className={`flash-icon group flex aspect-square items-center justify-center border-ink-3 bg-parchment p-3 ${active ? "active" : ""}`}
    >
      <svg viewBox="0 0 64 64" className="h-full w-full" fill="currentColor" aria-hidden>
        <path d={d} />
      </svg>
    </button>
  );
}

function StampBadge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center border-ink-3 bg-mustard px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-foreground ${className}`}>
      {text}
    </div>
  );
}

export default function InkAndIron() {
  const [activeFlash, setActiveFlash] = useState<number[]>([]);
  const toggleFlash = (i: number) =>
    setActiveFlash((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  return (
    <div className="grain bg-parchment-paper min-h-screen text-foreground">
      <CustomCursor />

      {/* Webfonts: classic blackletter + typewriter */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=UnifrakturCook:wght@700&family=Cormorant+Garamond:wght@700&family=Special+Elite&display=swap"
      />

      {/* ---------------- TOP TICKER ---------------- */}
      <div className="border-b-[3px] border-ink bg-ink py-2 text-parchment">
        <div className="overflow-hidden">
          <div className="ticker-track text-xs uppercase tracking-[0.4em]">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k} className="px-6">
                ✦ Walk-ins Welcome ✦ Est. 1972 ✦ Hand-poked &amp; Machine ✦ Sterile Studio ✦ Custom Designs ✦ American Traditional ✦ Honor the Craft ✦ Bookings Open ✦ &nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------- NAV ---------------- */}
      <header className="border-b-[3px] border-ink">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <a href="#top" className="font-display text-2xl leading-none md:text-3xl">
            INK <span className="text-blood">&amp;</span> IRON
          </a>
          <ul className="hidden gap-8 text-xs font-bold uppercase tracking-[0.3em] md:flex">
            <li><a href="#portfolio" className="hover:text-blood">Hall of Fame</a></li>
            <li><a href="#flash" className="hover:text-blood">Flash</a></li>
            <li><a href="#ethics" className="hover:text-blood">Ethics</a></li>
            <li><a href="#book" className="hover:text-blood">Book</a></li>
          </ul>
          <a
            href="#book"
            className="border-ink-3 bg-ink px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-parchment shadow-stamp-blood hover:bg-blood"
          >
            Get Inked
          </a>
        </nav>
      </header>

      {/* ---------------- HERO ---------------- */}
      <section id="top" className="relative overflow-hidden border-b-[3px] border-ink">
        <div
          className="absolute inset-0 opacity-25 mix-blend-multiply"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-12 md:px-8 md:py-28">
          {/* Left: tagline + CTA */}
          <div className="md:col-span-8">
            <StampBadge text="Est. 1972 · Brooklyn, NY" />
            <h1 className="mt-6 font-display text-[3.2rem] leading-[0.95] sm:text-7xl md:text-[7.5rem]">
              YOUR BODY,
              <br />
              YOUR <span className="text-blood">MANIFESTO</span>.
            </h1>
            <p className="mt-6 max-w-xl border-l-4 border-ink pl-4 font-mono text-sm uppercase tracking-widest md:text-base">
              Honoring tradition through ink and iron.
              <br />
              Bold lines. Solid color. Built to last a lifetime.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="border-ink-4 bg-blood px-8 py-4 font-display text-2xl uppercase tracking-wider text-parchment shadow-stamp hover:bg-ink"
              >
                Get Inked
              </a>
              <a
                href="#portfolio"
                className="border-ink-4 bg-parchment px-8 py-4 font-display text-2xl uppercase tracking-wider shadow-stamp hover:bg-mustard"
              >
                See the Work
              </a>
            </div>
          </div>

          {/* Right: vintage placard */}
          <aside className="relative md:col-span-4">
            <div className="border-ink-4 bg-parchment p-6 shadow-stamp stamp-r">
              <p className="font-display text-3xl leading-tight">
                "Tattoos are the<br />stories the body<br />refuses to forget."
              </p>
              <hr className="my-4 border-ink" />
              <p className="font-mono text-xs uppercase tracking-widest">
                — Hank "The Iron" Mercer,<br />Founder
              </p>
            </div>
            <div className="mt-6 border-ink-3 bg-mustard p-4 stamp shadow-stamp">
              <p className="font-mono text-[11px] uppercase tracking-widest">
                Open Tue–Sat · 12pm–10pm<br />
                115 Wythe Ave, Brooklyn
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------------- PORTFOLIO / HALL OF FAME ---------------- */}
      <section id="portfolio" className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b-[3px] border-ink pb-6">
            <div>
              <StampBadge text="Vol. IX · The Archive" />
              <h2 className="mt-3 font-display text-5xl md:text-7xl">
                The Hall of Fame
              </h2>
            </div>
            <p className="max-w-md font-mono text-xs uppercase tracking-widest md:text-sm">
              Hover any plate to bring it back to life. Each piece — a permanent contract between artist and skin.
            </p>
          </div>

          {/* Masonry via CSS columns */}
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {PORTFOLIO.map((p, i) => (
              <figure
                key={i}
                data-cursor="hover"
                className="portfolio-card group relative break-inside-avoid border-ink-3 bg-ink shadow-stamp"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="portfolio-img block w-full"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t-[3px] border-ink bg-parchment/95 px-3 py-2 font-mono text-[10px] uppercase tracking-widest opacity-0 transition-opacity group-hover:opacity-100">
                  <span>Plate №{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-blood">{p.alt}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FLASH SET ---------------- */}
      <section id="flash" className="border-b-[3px] border-ink bg-parchment-dark/40">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b-[3px] border-ink pb-6">
            <div>
              <StampBadge text="$80 Flash · Walk-Ins" />
              <h2 className="mt-3 font-display text-5xl md:text-7xl">The Flash Set</h2>
            </div>
            <p className="max-w-md font-mono text-xs uppercase tracking-widest md:text-sm">
              Tap an icon to claim it. Selected designs are first-come,
              first-served on Sundays.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6">
            {FLASH.map((f, i) => (
              <FlashIcon
                key={f.name}
                d={f.d}
                name={f.name}
                active={activeFlash.includes(i)}
                onClick={() => toggleFlash(i)}
              />
            ))}
          </div>

          <p className="mt-6 font-mono text-xs uppercase tracking-widest">
            Selected: <span className="text-blood">{activeFlash.length}</span> / {FLASH.length}
          </p>
        </div>
      </section>

      {/* ---------------- ETHICS / SAFETY ---------------- */}
      <section id="ethics" className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
          <div className="mb-12 max-w-3xl">
            <StampBadge text="The House Rules" />
            <h2 className="mt-3 font-display text-5xl md:text-7xl">Sterile. Premium. Single-Use.</h2>
            <p className="mt-4 font-mono text-sm uppercase tracking-widest">
              The craft is sacred. So is your safety.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Sterile Equipment",
                body: "Hospital-grade autoclave on every tool. Workstations broken down and re-wrapped between every client. No exceptions, ever.",
              },
              {
                n: "02",
                title: "Premium Pigments",
                body: "Vegan, REACH-compliant inks sourced from World Famous & Eternal. Bold blacks and reds that age the way they should.",
              },
              {
                n: "03",
                title: "Single-Use Supplies",
                body: "Needles, tubes, gloves, ink caps — opened in front of you, disposed of in front of you. Nothing touches you twice.",
              },
            ].map((c) => (
              <article key={c.n} className="border-ink-4 bg-parchment p-6 shadow-stamp">
                <div className="flex items-baseline justify-between border-b-[3px] border-ink pb-3">
                  <span className="font-display text-5xl text-blood">{c.n}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest">Code of Ink</span>
                </div>
                <h3 className="mt-4 font-display text-3xl">{c.title}</h3>
                <p className="mt-3 font-mono text-sm leading-relaxed">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BOOKING / CLASSIFIED AD ---------------- */}
      <section id="book" className="border-b-[3px] border-ink bg-parchment">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-8 border-ink-4 bg-parchment p-6 shadow-stamp md:grid-cols-12 md:p-10">
            {/* Newspaper masthead */}
            <header className="md:col-span-12 border-b-[4px] border-ink pb-4">
              <div className="flex flex-wrap items-end justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
                <span>Vol. IX · No. 47</span>
                <span>The Brooklyn Inkwell</span>
                <span>Sunday Edition · 25¢</span>
              </div>
              <h2 className="mt-3 text-center font-display text-6xl md:text-8xl">Classified · Bookings</h2>
              <p className="mt-1 text-center font-mono text-xs uppercase tracking-[0.4em]">
                — Reserve your chair · Limited slots —
              </p>
            </header>

            {/* Form (left) */}
            <form
              className="md:col-span-7 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Request received. We'll be in touch within 48 hours.");
              }}
            >
              {[
                { label: "Full Name", name: "name", type: "text" },
                { label: "Email Address", name: "email", type: "email" },
                { label: "Phone (Optional)", name: "phone", type: "tel" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest">
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    name={f.name}
                    required={f.name !== "phone"}
                    className="w-full border-ink-3 bg-transparent px-3 py-3 font-mono text-sm focus:bg-mustard/30 focus:outline-none"
                  />
                </div>
              ))}

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest">
                  Style of Interest
                </label>
                <select
                  name="style"
                  className="w-full border-ink-3 bg-transparent px-3 py-3 font-mono text-sm focus:bg-mustard/30 focus:outline-none"
                >
                  <option>American Traditional</option>
                  <option>Neo-Traditional</option>
                  <option>Black &amp; Grey</option>
                  <option>Lettering / Script</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest">
                  Describe Your Idea
                </label>
                <textarea
                  name="idea"
                  rows={4}
                  className="w-full border-ink-3 bg-transparent px-3 py-3 font-mono text-sm focus:bg-mustard/30 focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-3 font-mono text-xs uppercase tracking-widest">
                <input type="checkbox" required className="mt-1 h-5 w-5 border-ink-3 accent-[oklch(0.48_0.18_25)]" />
                <span>
                  I am 18+ and acknowledge tattoos are permanent. I have read the studio's
                  health waiver.
                </span>
              </label>

              <button
                type="submit"
                className="w-full border-ink-4 bg-blood px-6 py-4 font-display text-2xl uppercase tracking-wider text-parchment shadow-stamp hover:bg-ink"
              >
                Submit Request
              </button>
            </form>

            {/* FAQ column (right) */}
            <aside className="md:col-span-5 border-ink-3 bg-parchment-dark/30 p-5">
              <h3 className="border-b-[3px] border-ink pb-2 font-display text-3xl">FAQ</h3>
              <dl className="mt-4 space-y-4 font-mono text-sm">
                {[
                  { q: "What's the minimum?", a: "Shop minimum is $150. Most pieces start around $250." },
                  { q: "Deposit required?", a: "Yes — $100 non-refundable, applied to your final session." },
                  { q: "Cover-ups?", a: "Absolutely. Send a clear photo with your booking request." },
                  { q: "Touch-ups?", a: "Free within 90 days for any work done in-house." },
                ].map((item) => (
                  <div key={item.q} className="border-b border-ink/40 pb-3 last:border-b-0">
                    <dt className="font-bold uppercase tracking-widest text-blood">{item.q}</dt>
                    <dd className="mt-1">{item.a}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-ink-3 bg-ink p-4 text-parchment stamp">
                <p className="font-display text-xl leading-tight">CALL THE SHOP</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest">
                  (718) 555-0142<br />Tue–Sat · Noon to 10pm
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="bg-ink text-parchment">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 md:flex-row md:items-center md:px-8">
          <div>
            <p className="font-display text-3xl">INK &amp; IRON</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-parchment/70">
              Brooklyn · Est. 1972 · Honor the craft
            </p>
          </div>
          <ul className="flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.3em]">
            <li><a className="hover:text-blood" href="#portfolio">Portfolio</a></li>
            <li><a className="hover:text-blood" href="#flash">Flash</a></li>
            <li><a className="hover:text-blood" href="#ethics">Ethics</a></li>
            <li><a className="hover:text-blood" href="#book">Booking</a></li>
            <li><a className="hover:text-blood" href="#">Instagram</a></li>
          </ul>
          <p className="font-mono text-[10px] uppercase tracking-widest text-parchment/60">
            © {new Date().getFullYear()} Ink &amp; Iron Co.
          </p>
        </div>
      </footer>
    </div>
  );
}
