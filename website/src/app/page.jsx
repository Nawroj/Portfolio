"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

const BG =
  "min-h-screen text-zinc-900 bg-gradient-to-b from-orange-100/30 via-white to-white";

// Navbar items
const NAV = [
  { id: "home", href: "#home", label: "Home" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "about", href: "#about", label: "About" },
  { id: "contact", href: "#contact", label: "Contact" },
];

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

// Glassy pill navbar with scrollspy highlight
function GlassNav({ active }) {
  return (
    <div className="sticky top-4 z-40">
      <Container className="flex justify-center">
        <nav
          className={[
            "w-fit rounded-full border backdrop-blur",
            "bg-white/60 border-white/60 shadow-lg shadow-orange-500/5",
            "px-4 sm:px-5 py-2 flex items-center gap-2",
          ].join(" ")}
        >
          {/* Logo text (Nawroj.) */}
          <span className="rounded-full px-3 py-1 text-sm font-semibold text-zinc-900">
            Nawroj<span className="text-zinc-400">.</span>
          </span>

          {NAV.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={[
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                active === item.id
                  ? "bg-orange-500 text-white"
                  : "text-zinc-700 hover:text-zinc-900 hover:bg-orange-500/10",
              ].join(" ")}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </div>
  );
}

// Tiny “scroll down” cue
const ScrollCue = () => (
  <div className="mt-10 text-center">
    <a
      href="#projects"
      className="inline-block text-sm text-zinc-500 hover:text-zinc-700"
    >
      Scroll Down
    </a>
  </div>
);


export default function Page() {
  const [active, setActive] = useState("home");

  // Scrollspy (highlights active nav item)
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (top) setActive(top.target.id);
      },
      { threshold: 0.5 }
    );
    sections.forEach((s) => io.observe(s));
    return () => sections.forEach((s) => io.unobserve(s));
  }, []);

  return (
    <div className={BG}>
      {/* NAVBAR */}
      <GlassNav active={active} />

      {/* HOME / HERO */}
      <section id="home" className="pt-16 sm:pt-20">
        <Container>
          

          {/* Name + tagline */}
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-extrabold tracking-tight leading-none"
              style={{
                fontSize: "clamp(36px, 8vw, 96px)",
                letterSpacing: "-0.02em",
              }}
            >
              Nawroj<span className="text-orange-500">.</span>Imteaj
            </motion.h1>

            <p className="mt-4 text-lg sm:text-2xl font-semibold text-zinc-800">
  Hi, I develop Apps, Websites and Software <br />
  that solve Real World Problems.
</p>

            {/* Icons row */}
            <div className="mt-10 flex justify-center">
              <Image
                src="/Icons.png"
                alt="Tech icons"
                width={1000}
                height={120}
                className="h-16 sm:h-20 w-auto object-contain"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="py-16 sm:py-24">
        <Container>
          <h2 className="text-center text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured Project
          </h2>

          {/* Project header */}
            <div className="flex h-20 w-20 items-center justify-center rounded-md overflow-hidden border bg-white">
  <Image
    src="/favicon.png"
    alt="App Icon"
    width={85}
    height={85}
    className="object-contain"
  />
</div>
<div>
  <div className="font-semibold">LinkAu</div>
  <div className="text-sm text-zinc-500">
    Public transport trip planner for Australia
  </div>
</div>

          {/* Mockup image */}
          <div className="mt-6 rounded-2xl overflow-hidden border bg-white/60">
  <Link href="/linkau" aria-label="Open LinkAu case study">
    <Image
      src="/LinkAU.png"
      alt="LinkAU mockups"
      width={2400}
      height={1400}
      className="w-full h-auto object-cover cursor-pointer"
      priority
    />
  </Link>
</div>

          <div className="mt-6 text-center">
            <a href="#projects" className="text-sm font-medium text-zinc-700 hover:underline">
              see more &gt;
            </a>
          </div>
        </Container>
      </section>

      {/* AVAILABLE TO WORK */}
      <section id="about" className="py-16 sm:py-24 bg-zinc-50 border-t">
        <Container>
          <h2
            className="font-extrabold tracking-tight text-orange-500"
            style={{ fontSize: "clamp(32px, 6vw, 72px)" }}
          >
            Available to Work
          </h2>

          <p className="mt-6 max-w-2xl text-lg sm:text-xl text-zinc-800 font-semibold">
            I’m eager to kickstart my career in software development, bringing curiosity,
            dedication, and a strong foundation in mobile and DevOps to real-world projects.
          </p>
        </Container>
      </section>

      {/* CONTACT / FOOTER */}
      <section id="contact" className="py-10 border-t">
        <Container>
          <div className="grid sm:grid-cols-2 gap-8 items-end">
            <div>
              <h3 className="text-sm font-semibold text-orange-500">Connect</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li><a className="hover:underline" href="https://linkedin.com/in/nawroj-imteaj-lubdhak" target="_blank">LinkedIn</a></li>
                <li><a className="hover:underline" href="https://www.seek.com.au/profile/nawrojimteaj-lubdhak-6fwmJ4VHKS" target="_blank">Seek</a></li>
                <li><a className="hover:underline" href="https://github.com/Nawroj" target="_blank">Github</a></li>
              </ul>
            </div>

            <p className="text-center sm:text-right text-xs text-zinc-500">
              © {new Date().getFullYear()} Nawroj. All rights reserved.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
