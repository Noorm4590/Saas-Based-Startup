import Link from "next/link";
import { Github, Layers, Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Product",
      links: [
        { label: "Marketplace", href: "/marketplace" },
        { label: "How it Works", href: "/how-it-works" },
        { label: "Start Project", href: "/start-project" },
        { label: "Pricing", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Blog", href: "#" },
        { label: "Contact", href: "/contact" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", href: "#" },
        { label: "API Reference", href: "#" },
        { label: "Community", href: "#" },
        { label: "Support", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:hello@stackoralabs.com" },
  ];

  return (
    <footer className="border-t border-navy-200 bg-white dark:border-navy-800/70 dark:bg-navy-950">
      <div className="section-container py-12 sm:py-16">
        <div className="rounded-lg border border-navy-200 bg-navy-50 p-8 text-center dark:border-navy-800 dark:bg-navy-900/70 sm:p-12">
          <h3 className="mb-4 text-2xl font-bold text-navy-950 dark:text-white sm:text-3xl">
            Ready to Build with AI?
          </h3>
          <p className="mx-auto mb-6 max-w-2xl text-navy-600 dark:text-navy-300">
            Transform your vision into a reliable SaaS product with a focused product, design, and engineering team.
          </p>
          <Link href="/start-project" className="btn-primary">
            Start Your Project Today
          </Link>
        </div>
      </div>

      <div className="section-container py-12 sm:py-16">
        <div className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-400">
                <Layers size={20} className="text-navy-950" />
              </div>
              <h3 className="text-lg font-bold text-navy-950 dark:text-white">Stackora Labs</h3>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
              Professional SaaS development powered by AI, practical product thinking, and production-grade engineering.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy-200 bg-white text-navy-600 transition-all hover:border-teal-300 hover:text-teal-700 dark:border-navy-800 dark:bg-navy-900 dark:text-navy-300 dark:hover:border-teal-500/50 dark:hover:text-teal-300"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="mb-4 text-sm font-bold uppercase text-navy-950 dark:text-white">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={`${section.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="inline-block text-sm font-medium text-navy-600 transition-colors hover:text-teal-700 dark:text-navy-300 dark:hover:text-teal-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider my-8" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-navy-600 dark:text-navy-300">
            © {currentYear} Stackora Labs. All rights reserved. |{" "}
            <Link href="#" className="font-medium text-teal-700 hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200">
              Privacy Policy
            </Link>{" "}
            |{" "}
            <Link href="#" className="font-medium text-teal-700 hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200">
              Terms of Service
            </Link>
          </p>
          <p className="text-xs text-navy-600 dark:text-navy-300">Built by Stackora Labs</p>
        </div>
      </div>
    </footer>
  );
}
