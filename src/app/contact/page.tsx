"use client";

import { useState } from "react";
import { Mail, MessageCircle, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", company: "", message: "" });
    }, 3000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@stackoralabs.com",
      link: "mailto:hello@stackoralabs.com",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+1 (555) 123-4567",
      link: "https://wa.me/15551234567",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (555) 987-6543",
      link: "tel:+15559876543",
    },
    {
      icon: MapPin,
      title: "Office",
      value: "San Francisco, CA",
      link: "#",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-16 sm:py-24 border-b border-navy-800 bg-gradient-to-b from-navy-900 to-navy-950">
        <div className="section-container text-center max-w-3xl mx-auto">
          <h1 className="mb-4">Get in Touch</h1>
          <p className="text-lg text-navy-300">
            Have questions about your project? Want to discuss your SaaS idea?
            Let's talk. We respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 sm:py-24">
        <div className="section-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <a
                  key={index}
                  href={method.link}
                  target={method.link.startsWith("http") ? "_blank" : undefined}
                  rel={method.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="rounded-lg border border-navy-700 bg-navy-900/50 p-6 text-center hover:border-teal-500/50 transition-colors group"
                >
                  <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500/20 to-lime-500/20 w-14 h-14 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="text-teal-400" size={24} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">
                    {method.title}
                  </h3>
                  <p className="text-sm text-navy-300 group-hover:text-teal-400 transition-colors">
                    {method.value}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 sm:py-24 border-y border-navy-800 bg-navy-900/30">
        <div className="section-container max-w-2xl mx-auto">
          <h2 className="text-center mb-12">Send us a Message</h2>

          {submitted ? (
            <div className="rounded-lg border border-lime-500/50 bg-lime-500/10 p-8 text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-semibold text-lime-400 mb-2">
                Message Sent!
              </h3>
              <p className="text-navy-300">
                Thanks for reaching out. We'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-navy-200 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-navy-200 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-navy-200 mb-2"
                >
                  Company (Optional)
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                  placeholder="Your Company"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-navy-200 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500 resize-none"
                  placeholder="Tell us about your project or idea..."
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Send Message
              </button>

              <p className="text-xs text-navy-400 text-center">
                We'll respond within 24 hours. Your information is secure and private.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 sm:py-32">
        <div className="section-container max-w-3xl mx-auto">
          <h2 className="text-center mb-16">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: "What's your typical response time?",
                a: "We usually respond to inquiries within 24 hours. For urgent matters, reach out via WhatsApp.",
              },
              {
                q: "Do you offer free consultations?",
                a: "Yes! We offer a free 30-minute discovery call to understand your project and see if we're a good fit.",
              },
              {
                q: "What's your minimum project size?",
                a: "We typically work on projects with a budget of $50k+. However, we'll discuss custom arrangements for exceptional ideas.",
              },
              {
                q: "How long does a typical project take?",
                a: "Most SaaS projects take 3-4 months from discovery to launch. This varies based on complexity and scope.",
              },
              {
                q: "Do you provide ongoing support after launch?",
                a: "Absolutely. We offer maintenance, monitoring, and continuous improvement support after your product launches.",
              },
              {
                q: "Can you help with existing products?",
                a: "Yes! We help scale existing SaaS products, optimize performance, and add new features.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="rounded-lg border border-navy-700 bg-navy-900/50 p-6"
              >
                <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-navy-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 border-t border-navy-800 bg-navy-900/50">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="mb-4">Ready to Get Started?</h2>
          <p className="text-navy-300 mb-8">
            Let's discuss your project and create a plan for success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">Schedule Consultation</button>
            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
