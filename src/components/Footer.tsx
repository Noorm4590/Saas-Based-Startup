import Link from "next/link";
import { Bot, Eye, Github, Linkedin, Mail, MessageCircle, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-800 bg-navy-900">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
              <Bot size={20} className="text-teal-400" />
              Stackora AI
            </h3>
            <p className="text-sm text-navy-300 mb-4">
              Agentic AI and computer vision SaaS, shipped.
            </p>
            <p className="text-xs text-navy-400">
              We design, build, and deploy automation agents, vision pipelines,
              and AI-native SaaS platforms.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-navy-50 mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/marketplace"
                  className="text-sm text-navy-300 hover:text-teal-400 transition-colors"
                >
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-sm text-navy-300 hover:text-teal-400 transition-colors"
                >
                  Delivery Model
                </Link>
              </li>
              <li>
                <Link
                  href="/start-project"
                  className="text-sm text-navy-300 hover:text-teal-400 transition-colors"
                >
                  Start AI Project
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-navy-50 mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-navy-300 hover:text-teal-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-navy-300 hover:text-teal-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-navy-300 hover:text-teal-400 transition-colors"
                >
                  AI Playbooks
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-navy-50 mb-4">Get in Touch</h4>
            <div className="space-y-2">
              <a
                href="mailto:hello@stackoralabs.com"
                className="flex items-center gap-2 text-sm text-navy-300 hover:text-teal-400 transition-colors"
              >
                <Mail size={16} />
                hello@stackoralabs.com
              </a>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-navy-300 hover:text-teal-400 transition-colors"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <p className="flex items-center gap-2 text-sm text-navy-300">
                <Eye size={16} />
                Vision audits and agent pilots
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-navy-400">
            © {currentYear} Stackora AI. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a
              href="#"
              className="text-navy-400 hover:text-teal-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="#"
              className="text-navy-400 hover:text-teal-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="text-navy-400 hover:text-teal-400 transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
