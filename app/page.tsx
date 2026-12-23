"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

const work = [
  ["showers", "Bathrooms", "Walk-in shower", "Shower surrounds", "We plan the tile layout around the niche, fixtures and corners, then waterproof the surround before setting tile."],
  ["kitchen", "Kitchens", "Kitchen backsplash", "Backsplashes", "The range and cabinet lines guide the layout. We plan cuts around outlets and finish the edges where tile meets the wall."],
  ["flooring", "Floors", "Open-plan flooring", "Tile flooring", "We check the subfloor and plan transitions at doorways so the pattern carries through adjoining spaces."],
  ["custom", "Custom", "Decorative tilework", "Custom designs", "A dry layout lets you compare patterns, grout lines and border placement before installation."],
  ["commercial", "Commercial", "Commercial interior", "Commercial tile", "For busy spaces, we consider foot traffic, cleaning requirements and installation timing with your contractor."],
];

const wrap = "mx-auto w-[89%] max-w-[1440px]";
const label = "text-xs font-semibold uppercase tracking-[.19em]";
const heading = "font-serif text-4xl tracking-tight md:text-6xl";
const circle = "grid size-11 cursor-pointer place-items-center rounded-full border border-white/60 text-xl transition hover:bg-white hover:text-black";

export default function Home() {
  const [featured, setFeatured] = useState(0);
  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{x:number; y:number} | null>(null);
  const visible = work.filter(item => filter === "All" || item[1] === filter);
  const selected = work[current];
  const hero = work[featured];

  function open(index: number) {
    setCurrent(index);
    dialog.current?.showModal();
  }

  function controls(index: number, change: (i: number) => void) {
    return <div className="flex items-center gap-2">
      <span className="mr-1 text-sm tracking-widest tabular-nums" aria-live="polite">0{index + 1} / 0{work.length}</span>
      {[-1, 1].map(step => <button key={step} className={circle}
        aria-label={step < 0 ? "Previous project" : "Next project"}
        onClick={() => change((index + step + work.length) % work.length)}>
        {step < 0 ? "←" : "→"}
      </button>)}
    </div>;
  }

  return <div className="bg-[#faf9f5] text-[#163933]">
    <header className={wrap + " flex flex-wrap items-center justify-between gap-y-4 py-5"}>
      <a href="/" className="flex items-center gap-3">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
          {[0,90,180,270].map(a => <path key={a} transform={`rotate(${a} 20 20)`} d="M1 1H19V19L1 10Z M1 12L15 19H1Z"/>)}
        </svg>
        <span className="font-serif text-2xl leading-none md:text-3xl">Stoltzfus
          <span className="mt-1 block font-sans text-[10px] font-semibold uppercase tracking-[.29em]">Custom Tile</span>
        </span>
      </a>
      <nav aria-label="Main" className="order-last flex w-full justify-between gap-4 text-sm font-medium md:order-none md:w-auto md:gap-8">
        <a href="#gallery">Projects</a><a href="#services">Services</a>
        <a href="#testimonials">Reviews</a><Link href="/faq">FAQ</Link>
      </nav>
      <a className="bg-[#163933] px-3 py-3 text-sm text-white hover:bg-teal-800 md:px-6" href="#contact">Get an estimate ↗</a>
    </header>

    <main id="main-content">
      <section aria-label="Featured projects" className="relative isolate flex min-h-[clamp(530px,68svh,800px)] flex-col justify-center bg-stone-800 text-white">
        <Image src={"/" + hero[0] + ".jpg"} alt={hero[2]} fill priority sizes="100vw" className="-z-20 object-cover"/>
        <div className="absolute inset-0 -z-10" style={{background:"linear-gradient(90deg,#0e1918d9,transparent 98%),linear-gradient(transparent 60%,#101612bf)"}}/>
        <div className={wrap + " py-28"}>
          <p className={label + " flex items-center gap-4"}><span className="h-px w-10 bg-[#e0bd89]"/>Lancaster County, PA</p>
          <h1 className="my-7 font-serif text-[clamp(3rem,6.6vw,7.5rem)] leading-[.99] tracking-[-.045em]">Custom tilework<br/><em>for your home.</em></h1>
          <a href="#gallery" className="inline-flex items-center gap-8 bg-[#faf9f5] px-6 py-4 font-medium text-[#163933] hover:bg-[#efddbe]">Explore projects <span>↓</span></a>
        </div>
        <div className={wrap + " absolute inset-x-0 bottom-6 flex items-center justify-between gap-2 border-t border-white/40 pt-5"}>
          <button aria-haspopup="dialog" onClick={() => open(featured)} className="cursor-pointer text-left text-sm hover:underline md:text-lg">{hero[2]} ↗</button>
          {controls(featured, setFeatured)}
        </div>
      </section>

      <section id="gallery" aria-labelledby="gallery-title" className={wrap + " py-16 md:py-24"}>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <h2 id="gallery-title" className={heading}>Project gallery</h2>
          <div className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-wrap" role="group" aria-label="Filter projects">
            {["All", ...work.map(item => item[1])].map(name =>
              <button key={name} aria-controls="projects" aria-pressed={filter === name} onClick={() => setFilter(name)}
                className="cursor-pointer border-b-2 border-transparent py-2 text-sm hover:border-stone-400 aria-pressed:border-[#163933] aria-pressed:font-semibold">{name}</button>)}
          </div>
        </div>
        <p className="sr-only" role="status" aria-atomic="true">{filter}: {visible.length} {visible.length === 1 ? "project" : "projects"}</p>
        <div id="projects" key={filter} className="grid gap-x-6 gap-y-7 md:grid-cols-6">
          {visible.map((item,i) => <button key={item[0]} onClick={() => open(work.indexOf(item))}
            aria-haspopup="dialog" aria-label={item[2] + ", view project"}
            style={{animationDelay: i * 65 + "ms"}}
            className={"project-card cursor-pointer text-left " + (visible.length === 1 ? "md:col-span-4" : i < 2 ? "md:col-span-3" : "md:col-span-2")}>
            <span className="relative block aspect-[4/3] overflow-hidden bg-stone-200">
              <Image src={"/" + item[0] + ".jpg"} alt="" fill sizes="(max-width:768px) 90vw, 45vw"
                className="object-cover"/>
            </span>
            <span className="mt-4 flex justify-between font-serif text-2xl">{item[2]} <span className="expand" aria-hidden="true">↗</span></span>
          </button>)}
        </div>
      </section>

      <dialog ref={dialog} aria-labelledby="project-title" aria-describedby="project-description" className="fixed inset-0 m-auto w-[96vw] max-h-[94dvh] overflow-y-auto overscroll-contain max-w-6xl bg-[#112824] text-white backdrop:bg-black/85"
        onKeyDown={e => {
          if (e.key === "ArrowLeft") setCurrent((current + work.length - 1) % work.length);
          if (e.key === "ArrowRight") setCurrent((current + 1) % work.length);
        }}>
        <div className="flex items-center justify-between sticky top-0 z-10 bg-[#112824] p-2 sm:p-4">{controls(current,setCurrent)}
          <button className={circle} aria-label="Close viewer" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="relative h-[min(56svh,72vw)] overflow-hidden bg-black/20"
          onTouchStart={e => {
            const finger = e.touches[0];
            touch.current = e.touches.length === 1 ? {x:finger.clientX, y:finger.clientY} : null;
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={e => {
            const start = touch.current;
            touch.current = null;
            if (!start || e.changedTouches.length !== 1) return;
            const dx = e.changedTouches[0].clientX - start.x;
            const dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > Math.max(45, 2 * Math.abs(dy)))
              setCurrent((current + (dx < 0 ? 1 : -1) + work.length) % work.length);
          }}>
          <Image key={selected[0]} src={"/" + selected[0] + ".jpg"} alt={selected[2]} fill sizes="95vw" className="object-contain"/>
        </div>
        <div className="p-4 sm:p-6">
          <h3 id="project-title" aria-live="polite" aria-atomic="true" className="font-serif text-2xl sm:text-3xl">{selected[2]}</h3>
          <p id="project-description" className="my-3 max-w-3xl">{selected[4]}</p>
          <a href="#contact" className="inline-flex min-h-11 items-center underline" onClick={() => dialog.current?.close()}>Discuss a similar project ↗</a>
        </div>
      </dialog>

      <section id="services" className="bg-[#eae9e1] py-16">
        <div className={wrap + " grid gap-8 md:grid-cols-2"}>
          <h2 className={heading}>Tile installation<br/>services</h2>
          <div>{work.map(item => <details key={item[0]} className="border-b border-black/20 py-4">
            <summary className="cursor-pointer text-xl">{item[3]}</summary>
            <p className="pt-3">{item[4]}</p>
          </details>)}</div>
        </div>
      </section>
      <div className="bg-white"><Testimonials/></div>
      <section id="contact" className="bg-[#163933] px-5 py-20 text-center text-white">
        <h2 className={heading}>Tell us about your project</h2>
        <p className="mx-auto my-5 max-w-lg">For an estimate, include your town, approximate dimensions and a few photos of the space.</p>
        <a className="inline-block bg-white px-6 py-4 font-medium text-[#163933]" href="mailto:info@stoltzfuscustomtiles.com?subject=Tile%20estimate&body=Location%3A%20%0AProject%3A%20%0ADimensions%3A%20%0ATimeline%3A%20">Start an email ↗</a>
        <p className="mt-4 select-all">info@stoltzfuscustomtiles.com</p>
      </section>
    </main>
    <Footer/>
  </div>;
}

