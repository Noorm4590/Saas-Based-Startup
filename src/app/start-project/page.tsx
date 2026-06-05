"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function StartProject() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Client Info
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",

    // Step 2: Project Brief
    projectName: "",
    description: "",
    targetUsers: "",
    budget: "",
    timeline: "",
    mainFeatures: "",
    uniqueValue: "",
    competitors: "",

    // Step 3: Team & Tech
    teamSize: "",
    teamExperience: "",
    preferredTech: "",
    existingCode: "",
    supportNeeded: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const steps = [
    { number: 1, title: "Client Information" },
    { number: 2, title: "Project Brief" },
    { number: 3, title: "Project Details" },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-16 sm:py-24 border-b border-navy-800 bg-gradient-to-b from-navy-900 to-navy-950">
        <div className="section-container text-center max-w-3xl mx-auto">
          <h1 className="mb-4">Start Your SaaS Project</h1>
          <p className="text-lg text-navy-300">
            Tell us about your idea. We'll review your brief and get back to you
            within 48 hours with a custom proposal and timeline.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 sm:py-24">
        <div className="section-container max-w-2xl mx-auto">
          {submitted ? (
            <div className="rounded-lg border border-lime-500/50 bg-lime-500/10 p-12 text-center">
              <div className="inline-flex items-center justify-center rounded-full bg-lime-500/20 w-20 h-20 mb-6">
                <CheckCircle size={40} className="text-lime-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">
                Project Submitted!
              </h2>
              <p className="text-navy-300 mb-6">
                Thank you for choosing Stackora Labs. We'll review your project brief
                and send you a custom proposal within 48 hours.
              </p>
              <p className="text-sm text-navy-400 mb-8">
                Check your email for updates. You can also chat with us on WhatsApp
                for faster communication.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary"
                >
                  Submit Another Project
                </button>
                <a href="/" className="btn-ghost">
                  Back to Home
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Progress Steps */}
              <div className="mb-12">
                <div className="flex items-center justify-between gap-4">
                  {steps.map((s, index) => (
                    <div key={s.number} className="flex items-center">
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-full font-bold transition-all ${
                          step >= s.number
                            ? "bg-lime-500 text-navy-900"
                            : "border-2 border-navy-700 text-navy-300"
                        }`}
                      >
                        {step > s.number ? "✓" : s.number}
                      </div>
                      <div className="hidden sm:block ml-3">
                        <p
                          className={`text-sm font-medium ${
                            step >= s.number
                              ? "text-lime-400"
                              : "text-navy-400"
                          }`}
                        >
                          {s.title}
                        </p>
                      </div>
                      {index < steps.length - 1 && (
                        <div
                          className={`hidden sm:block w-12 h-1 ml-4 ${
                            step > s.number
                              ? "bg-lime-500"
                              : "bg-navy-700"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 1: Client Information */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold mb-8">Tell us about yourself</h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-navy-200 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-200 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-navy-200 mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-200 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Project Brief */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold mb-8">Tell us about your project</h2>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Project Name *
                    </label>
                    <input
                      type="text"
                      name="projectName"
                      value={formData.projectName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                      placeholder="E.g., Analytics Dashboard"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Project Description *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500 resize-none"
                      placeholder="Describe your SaaS product idea..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Target Users/Market *
                    </label>
                    <input
                      type="text"
                      name="targetUsers"
                      value={formData.targetUsers}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                      placeholder="E.g., Small marketing agencies"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Unique Value Proposition *
                    </label>
                    <textarea
                      name="uniqueValue"
                      value={formData.uniqueValue}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500 resize-none"
                      placeholder="What makes your product unique?"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Project Details */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold mb-8">Project scope and details</h2>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Main Features (comma-separated) *
                    </label>
                    <textarea
                      name="mainFeatures"
                      value={formData.mainFeatures}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500 resize-none"
                      placeholder="E.g., User authentication, Analytics dashboard, Reporting engine"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-navy-200 mb-2">
                        Budget Range *
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white focus:outline-none focus:border-teal-500"
                      >
                        <option value="">Select budget</option>
                        <option value="50k-100k">$50k - $100k</option>
                        <option value="100k-250k">$100k - $250k</option>
                        <option value="250k-500k">$250k - $500k</option>
                        <option value="500k+">$500k+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-200 mb-2">
                        Timeline *
                      </label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white focus:outline-none focus:border-teal-500"
                      >
                        <option value="">Select timeline</option>
                        <option value="urgent">1-2 months (Urgent)</option>
                        <option value="3-4-months">3-4 months</option>
                        <option value="5-6-months">5-6 months</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Competitors (comma-separated)
                    </label>
                    <input
                      type="text"
                      name="competitors"
                      value={formData.competitors}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
                      placeholder="E.g., Tool A, Tool B"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Do you have existing code?
                    </label>
                    <select
                      name="existingCode"
                      value={formData.existingCode}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white focus:outline-none focus:border-teal-500"
                    >
                      <option value="">Select option</option>
                      <option value="no">No, starting from scratch</option>
                      <option value="prototype">Yes, early prototype</option>
                      <option value="partial">Yes, partial implementation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-200 mb-2">
                      Additional Support Needed
                    </label>
                    <textarea
                      name="supportNeeded"
                      value={formData.supportNeeded}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500 resize-none"
                      placeholder="E.g., UI/UX design, DevOps setup, Product strategy consulting..."
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-12">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="btn-ghost flex-1"
                  >
                    Back
                  </button>
                )}
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-primary flex-1 ml-auto"
                  >
                    Next
                  </button>
                ) : (
                  <button type="submit" className="btn-primary flex-1 ml-auto">
                    Submit Project Brief
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Info Section */}
      {!submitted && (
        <section className="py-16 sm:py-24 border-t border-navy-800 bg-navy-900/50">
          <div className="section-container max-w-3xl mx-auto">
            <h2 className="text-center mb-12">What Happens Next?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  number: "1",
                  title: "We Review",
                  description:
                    "Our team reviews your project brief within 48 hours",
                },
                {
                  number: "2",
                  title: "We Consult",
                  description:
                    "Schedule a call to discuss timeline, tech stack, and budget",
                },
                {
                  number: "3",
                  title: "We Propose",
                  description:
                    "Receive a detailed proposal with timeline and pricing",
                },
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-lime-500 w-16 h-16 text-navy-900 font-bold text-xl mb-4">
                    {item.number}
                  </div>
                  <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-navy-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
