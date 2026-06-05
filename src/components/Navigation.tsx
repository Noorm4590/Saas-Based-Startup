"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/marketplace", label: "Marketplace" },
    { href: "/how-it-works", label: "How it Works" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-navy-800 bg-navy-950/80 backdrop-blur-md">
      <div className="section-container">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-400 to-lime-500">
              <span className="text-xs font-bold text-navy-950">SL</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-white">Stackora Labs</h1>
              <p className="text-xs text-teal-400">Your idea. Our Stack. Shipped.</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-navy-200 transition-colors hover:text-teal-400"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/start-project" className="btn-primary">
              Start Project
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-navy-200 hover:text-teal-400 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="border-t border-navy-800 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-navy-200 transition-colors hover:text-teal-400 hover:bg-navy-900 rounded"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/start-project"
                onClick={() => setIsOpen(false)}
                className="btn-primary mt-4 w-full text-center"
              >
                Start Project
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
