"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Layers } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on link click
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/marketplace", label: "Marketplace" },
    { href: "/how-it-works", label: "Process" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-navy-200 bg-white/95 shadow-sm shadow-navy-900/5 backdrop-blur-xl dark:border-navy-800 dark:bg-navy-950/95"
          : "border-b border-navy-200/70 bg-white/80 backdrop-blur-md dark:border-navy-800/70 dark:bg-navy-950/80"
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between py-4 sm:py-5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity flex-shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-950 text-white shadow-sm dark:bg-white dark:text-navy-950">
              <Layers size={18} />
            </div>
            <div className="hidden sm:block">
              <div className="text-base font-bold text-navy-950 dark:text-white">Stackora Labs</div>
              <p className="text-xs font-medium text-navy-500 dark:text-navy-400">SaaS Product Studio</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-semibold text-navy-700 transition-all hover:bg-navy-100 hover:text-navy-950 dark:text-navy-200 dark:hover:bg-navy-800/70 dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Theme Toggle & CTA Button */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <ThemeToggle />
            <Link href="/start-project" className="btn-primary">
              Start Project
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2 flex-shrink-0">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-navy-700 transition-colors hover:bg-navy-100 hover:text-navy-950 dark:text-navy-200 dark:hover:bg-navy-800"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="animate-slide-in-up border-t border-navy-200 bg-white/95 backdrop-blur-md dark:border-navy-800/70 dark:bg-navy-900/95 md:hidden">
            <div className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-md px-4 py-3 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-100 hover:text-navy-950 dark:text-navy-100 dark:hover:bg-navy-800"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-navy-200 pt-2 dark:border-navy-800/70">
                <Link
                  href="/start-project"
                  onClick={closeMenu}
                  className="block px-4 py-3 text-sm font-semibold text-center btn-primary rounded-lg"
                >
                  Start Project
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
