"use client";

import { useState } from "react";
import { CheckCircle, CheckCircle2 } from "lucide-react";

export default function StartProject() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    projectName: "",
    description: "",
    targetUsers: "",
    budget: "",
    timeline: "",
    mainFeatures: "",
    uniqueValue: "",
    competitors: "",
    existingCode: "",
    supportNeeded: "",
  });

  const steps = [
    { number: 1, title: "Client Information" },
    { number: 2, title: "Project Brief" },
    { number: 3, title: "Project Details" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fieldLabel = "mb-2 block text-sm font-semibold text-navy-800 dark:text-navy-200";

  return (
    <div className="w-full">
      <section className="page-hero">
        <div className="section-container mx-auto max-w-3xl text-center">
          <div className="eyebrow">Start a Project</div>
          <h1 className="mb-4">Start Your SaaS Project</h1>
          <p className="text-lg text-navy-600 dark:text-navy-300">
            Share your idea and requirements. We will review your brief and respond within 48 hours with a custom proposal.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container mx-auto max-w-2xl">
          {submitted ? (
            <div className="rounded-lg border border-lime-300 bg-lime-50 p-10 text-center dark:border-lime-500/40 dark:bg-lime-500/10">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-lime-100 dark:bg-lime-500/15">
                <CheckCircle size={40} className="text-lime-700 dark:text-lime-300" />
              </div>
              <h2 className="mb-3 text-3xl font-bold text-navy-950 dark:text-white">Project Submitted</h2>
              <p className="mb-6 text-navy-600 dark:text-navy-300">
                Thank you for choosing Stackora Labs. We will review your project brief and send a custom proposal within 48 hours.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <button onClick={() => setSubmitted(false)} className="btn-secondary">Submit Another Project</button>
                <a href="/" className="btn-ghost">Back to Home</a>
              </div>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="card">
              <div className="mb-10">
                <div className="grid grid-cols-3 gap-3">
                  {steps.map((s) => (
                    <div key={s.number} className="text-center">
                      <div
                        className={`mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition-all ${
                          step >= s.number
                            ? "bg-navy-950 text-white dark:bg-white dark:text-navy-950"
                            : "border border-navy-300 text-navy-500 dark:border-navy-700 dark:text-navy-400"
                        }`}
                      >
                        {step > s.number ? <CheckCircle2 size={18} /> : s.number}
                      </div>
                      <p className={`text-xs font-semibold ${step >= s.number ? "text-navy-950 dark:text-white" : "text-navy-500 dark:text-navy-400"}`}>
                        {s.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl">Tell Us About Yourself</h2>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className={fieldLabel}>First Name *</label>
                      <input name="firstName" value={formData.firstName} onChange={handleChange} required className="input-field" placeholder="John" />
                    </div>
                    <div>
                      <label className={fieldLabel}>Last Name *</label>
                      <input name="lastName" value={formData.lastName} onChange={handleChange} required className="input-field" placeholder="Doe" />
                    </div>
                  </div>
                  <div>
                    <label className={fieldLabel}>Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-field" placeholder="john@example.com" />
                  </div>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className={fieldLabel}>Company Name *</label>
                      <input name="company" value={formData.company} onChange={handleChange} required className="input-field" placeholder="Your Company" />
                    </div>
                    <div>
                      <label className={fieldLabel}>Phone Number</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field" placeholder="+1 (555) 123-4567" />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl">Tell Us About Your Project</h2>
                  <div>
                    <label className={fieldLabel}>Project Name *</label>
                    <input name="projectName" value={formData.projectName} onChange={handleChange} required className="input-field" placeholder="Analytics Dashboard" />
                  </div>
                  <div>
                    <label className={fieldLabel}>Project Description *</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} required rows={4} className="input-field resize-none" placeholder="Describe your SaaS product idea..." />
                  </div>
                  <div>
                    <label className={fieldLabel}>Target Users/Market *</label>
                    <input name="targetUsers" value={formData.targetUsers} onChange={handleChange} required className="input-field" placeholder="Small marketing agencies" />
                  </div>
                  <div>
                    <label className={fieldLabel}>Unique Value Proposition *</label>
                    <textarea name="uniqueValue" value={formData.uniqueValue} onChange={handleChange} required rows={3} className="input-field resize-none" placeholder="What makes your product valuable?" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl">Project Scope and Details</h2>
                  <div>
                    <label className={fieldLabel}>Main Features *</label>
                    <textarea name="mainFeatures" value={formData.mainFeatures} onChange={handleChange} required rows={3} className="input-field resize-none" placeholder="Authentication, dashboard, reporting engine" />
                  </div>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className={fieldLabel}>Budget Range *</label>
                      <select name="budget" value={formData.budget} onChange={handleChange} required className="input-field">
                        <option value="">Select budget</option>
                        <option value="50k-100k">$50k - $100k</option>
                        <option value="100k-250k">$100k - $250k</option>
                        <option value="250k-500k">$250k - $500k</option>
                        <option value="500k+">$500k+</option>
                      </select>
                    </div>
                    <div>
                      <label className={fieldLabel}>Timeline *</label>
                      <select name="timeline" value={formData.timeline} onChange={handleChange} required className="input-field">
                        <option value="">Select timeline</option>
                        <option value="urgent">1-2 months</option>
                        <option value="3-4-months">3-4 months</option>
                        <option value="5-6-months">5-6 months</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={fieldLabel}>Competitors</label>
                    <input name="competitors" value={formData.competitors} onChange={handleChange} className="input-field" placeholder="Tool A, Tool B" />
                  </div>
                  <div>
                    <label className={fieldLabel}>Do You Have Existing Code?</label>
                    <select name="existingCode" value={formData.existingCode} onChange={handleChange} className="input-field">
                      <option value="">Select option</option>
                      <option value="no">No, starting from scratch</option>
                      <option value="prototype">Yes, early prototype</option>
                      <option value="partial">Yes, partial implementation</option>
                    </select>
                  </div>
                  <div>
                    <label className={fieldLabel}>Additional Support Needed</label>
                    <textarea name="supportNeeded" value={formData.supportNeeded} onChange={handleChange} rows={3} className="input-field resize-none" placeholder="UI/UX design, DevOps setup, product strategy..." />
                  </div>
                </div>
              )}

              <div className="mt-10 flex gap-4">
                {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="btn-ghost flex-1">Back</button>}
                {step < 3 ? (
                  <button type="button" onClick={() => setStep(step + 1)} className="btn-primary flex-1">Next</button>
                ) : (
                  <button type="submit" className="btn-primary flex-1">Submit Project Brief</button>
                )}
              </div>
            </form>
          )}
        </div>
      </section>

      {!submitted && (
        <section className="muted-section section-padding">
          <div className="section-container mx-auto max-w-3xl">
            <h2 className="mb-12 text-center">What Happens Next?</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                ["1", "We Review", "Our team reviews your project brief within 48 hours."],
                ["2", "We Consult", "We schedule a call to discuss timeline, tech stack, and budget."],
                ["3", "We Propose", "You receive a detailed proposal with scope, pricing, and milestones."],
              ].map(([number, title, description]) => (
                <div key={number} className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-teal-100 text-xl font-black text-teal-800 dark:bg-teal-500/10 dark:text-teal-300">{number}</div>
                  <h3 className="mb-2 text-lg font-bold text-navy-950 dark:text-white">{title}</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
