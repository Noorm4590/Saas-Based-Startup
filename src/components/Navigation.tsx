"use client";

import Link from "next/link";
import { useState } from "react";
import { Bot, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/marketplace", label: "AI Solutions" },
    { href: "/how-it-works", label: "Delivery Model" },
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
              <Bot size={18} className="text-navy-950" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-white">Stackora AI</h1>
              <p className="text-xs text-teal-400">Agentic AI and vision SaaS</p>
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
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link href="/start-project" className="btn-primary">
              Build AI SaaS
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-navy-200 hover:text-teal-400 transition-colors"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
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
                Build AI SaaS
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
