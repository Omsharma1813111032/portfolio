"use client";

import Link from "next/link";
import { useState } from "react";

import { getSiteContent } from "@/lib/data";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Works", href: "#projects" },
  { label: "Awards", href: "#awards" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { hero, links } = getSiteContent();

  return (
    <>
      <div className="fixed left-4 top-4 z-50 flex items-center gap-3 sm:left-6 sm:top-6">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open full page navigation"
          className="grid h-14 w-14 place-items-center rounded-full border border-white/10 bg-[#161a22] text-text-primary transition-colors hover:border-accent"
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="-mt-4 block h-0.5 w-3 bg-current" />
        </button>
        {/* <p className="font-heading text-2xl leading-5 text-text-primary">
          {hero.name.split(" ")[0]}
          <br />
          {hero.name.split(" ").slice(1).join(" ")}.
        </p> */}
      </div>

      <aside
        className={`fixed inset-0 z-[70] transition-all duration-400 ${
          open ? "pointer-events-auto bg-[#03060d]/95 opacity-100 backdrop-blur-sm" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1200px] flex-col px-6 py-8 md:px-10">
          <div className="flex items-center justify-between">
            <p className="font-heading text-3xl text-text-primary">{hero.name}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-text-primary hover:border-accent hover:text-accent"
            >
              Close
            </button>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center">
            <nav className="space-y-5 text-center">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block text-4xl font-semibold text-text-secondary transition-all duration-500 hover:text-lime-300 sm:text-5xl ${
                    open ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-10 flex flex-col items-center gap-4">
              <a
                href={links?.resume ?? "/files/Om_Sharma_FullStack.pdf"}
                download
                className="rounded-full bg-lime-300 px-8 py-3 text-sm font-semibold text-[#0d1220] hover:bg-lime-200"
              >
                Download Resume
              </a>
              <p className="text-sm text-text-secondary">Use this menu for full-page navigation.</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
