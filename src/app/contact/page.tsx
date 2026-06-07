"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", company: "", message: "" });
    }, 3000);
  };

  const contactMethods = [
    { icon: Mail, title: "Email", value: "hello@stackoralabs.com", link: "mailto:hello@stackoralabs.com" },
    { icon: MessageCircle, title: "WhatsApp", value: "+1 (555) 123-4567", link: "https://wa.me/15551234567" },
    { icon: Phone, title: "Phone", value: "+1 (555) 987-6543", link: "tel:+15559876543" },
    { icon: MapPin, title: "Office", value: "San Francisco, CA", link: "#" },
  ];

  const faqs = [
    ["What's your typical response time?", "We usually respond within 24 hours. For urgent matters, reach out via WhatsApp."],
    ["Do you offer free consultations?", "Yes. We offer a free 30-minute discovery call to understand your project and decide the right next step."],
    ["What's your minimum project size?", "We typically work on projects with a budget of $50k+, with custom arrangements for focused smaller builds."],
    ["How long does a typical project take?", "Most SaaS projects take 3-4 months from discovery to launch, depending on complexity and scope."],
  ];

  return (
    <div className="w-full">
      <section className="page-hero">
        <div className="section-container mx-auto max-w-3xl text-center">
          <div className="eyebrow">Contact</div>
          <h1 className="mb-4">Get in Touch</h1>
          <p className="text-lg text-navy-600 dark:text-navy-300">
            Have questions about your project or SaaS idea? Tell us what you are building and we will respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <a
                  key={method.title}
                  href={method.link}
                  target={method.link.startsWith("http") ? "_blank" : undefined}
                  rel={method.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="card text-center"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-teal-100 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-navy-950 dark:text-white">{method.title}</h3>
                  <p className="text-sm font-medium text-navy-600 dark:text-navy-300">{method.value}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="muted-section section-padding">
        <div className="section-container mx-auto max-w-2xl">
          <h2 className="mb-12 text-center">Send Us a Message</h2>
          {submitted ? (
            <div className="rounded-lg border border-lime-300 bg-lime-50 p-8 text-center dark:border-lime-500/40 dark:bg-lime-500/10">
              <CheckCircle2 className="mx-auto mb-4 text-lime-700 dark:text-lime-300" size={44} />
              <h3 className="mb-2 text-xl font-bold text-navy-950 dark:text-white">Message Sent</h3>
              <p className="text-navy-600 dark:text-navy-300">Thanks for reaching out. We will get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-navy-800 dark:text-navy-200">Full Name *</label>
                  <input id="name" name="name" value={formData.name} onChange={handleChange} required className="input-field" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-navy-800 dark:text-navy-200">Email *</label>
                  <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required className="input-field" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="company" className="mb-2 block text-sm font-semibold text-navy-800 dark:text-navy-200">Company</label>
                <input id="company" name="company" value={formData.company} onChange={handleChange} className="input-field" placeholder="Your Company" />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-navy-800 dark:text-navy-200">Message *</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} className="input-field resize-none" placeholder="Tell us about your project or idea..." />
              </div>
              <button type="submit" className="btn-primary w-full">Send Message</button>
              <p className="text-center text-xs text-navy-500 dark:text-navy-400">Your information is secure and private.</p>
            </form>
          )}
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container mx-auto max-w-3xl">
          <h2 className="mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map(([q, a]) => (
              <div key={q} className="card">
                <h3 className="mb-2 text-lg font-bold text-navy-950 dark:text-white">{q}</h3>
                <p className="text-navy-600 dark:text-navy-300">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
