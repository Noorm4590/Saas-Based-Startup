"use client";

import { useState } from "react";
import { Bot, Eye, Filter, Search, ShieldCheck, Sparkles } from "lucide-react";

export default function Marketplace() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "all", label: "All Solutions" },
    { id: "agentic", label: "Agentic AI" },
    { id: "vision", label: "Computer Vision" },
    { id: "platform", label: "AI SaaS Platform" },
    { id: "governance", label: "Governance" },
  ];

  const solutions = [
    {
      id: 1,
      name: "Operations Agent Suite",
      category: "agentic",
      description: "Agents that plan tasks, call tools, update systems, and escalate exceptions.",
      price: "Pilot from $8k",
      icon: Bot,
      features: ["Tool calling", "Workflow memory", "Human approval"],
    },
    {
      id: 2,
      name: "Document Intelligence SaaS",
      category: "agentic",
      description: "Extract, classify, validate, and route PDFs, forms, invoices, and emails.",
      price: "Pilot from $6k",
      icon: Sparkles,
      features: ["OCR + LLM", "Validation queues", "Export APIs"],
    },
    {
      id: 3,
      name: "Vision Inspection Platform",
      category: "vision",
      description: "Detect defects, count objects, monitor compliance, and review image evidence.",
      price: "Pilot from $10k",
      icon: Eye,
      features: ["Detection models", "Review dashboard", "Camera ingest"],
    },
    {
      id: 4,
      name: "Visual Search and Matching",
      category: "vision",
      description: "Search products, assets, inventory, or cases using image similarity.",
      price: "Pilot from $7k",
      icon: Search,
      features: ["Embeddings", "Similarity API", "Admin tools"],
    },
    {
      id: 5,
      name: "AI SaaS Starter Platform",
      category: "platform",
      description: "Auth, billing-ready architecture, dashboards, APIs, and AI job orchestration.",
      price: "Build from $15k",
      icon: Sparkles,
      features: ["Next.js app", "API backend", "AI worker queue"],
    },
    {
      id: 6,
      name: "AI Evaluation and Guardrails",
      category: "governance",
      description: "Measure quality, monitor drift, control permissions, and audit AI outputs.",
      price: "Audit from $5k",
      icon: ShieldCheck,
      features: ["Eval datasets", "Monitoring", "Safety policies"],
    },
  ];

  const filteredSolutions = solutions.filter((solution) => {
    const matchesCategory =
      selectedCategory === "all" || solution.category === selectedCategory;
    const matchesSearch =
      solution.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      solution.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full">
      <section className="border-b border-navy-800 bg-gradient-to-b from-navy-900 to-navy-950 py-16 sm:py-24">
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4">AI Services and SaaS Solutions</h1>
            <p className="mb-8 text-lg text-navy-300">
              Practical packages for agentic automation, computer vision, and
              AI-native SaaS products.
            </p>

            <div className="relative mb-8">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search AI solutions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-navy-700 bg-navy-900 py-3 pl-12 pr-4 text-white placeholder-navy-400 focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-container">
          <div className="mb-8 flex items-center gap-2">
            <Filter size={20} className="text-teal-400" />
            <h2 className="text-2xl font-bold">Filter by Service Area</h2>
          </div>

          <div className="mb-12 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-lg px-4 py-2 font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-lime-500 text-navy-900"
                    : "border border-navy-700 text-navy-200 hover:border-teal-500 hover:text-teal-400"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {filteredSolutions.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredSolutions.map((solution) => {
                const Icon = solution.icon;
                return (
                  <div
                    key={solution.id}
                    className="overflow-hidden rounded-lg border border-navy-700 bg-navy-900/50 transition-colors hover:border-teal-500/50"
                  >
                    <div className="flex h-36 items-center justify-center bg-gradient-to-br from-navy-800 to-navy-900">
                      <Icon size={54} className="text-teal-400" />
                    </div>
                    <div className="p-6">
                      <h3 className="mb-2 text-lg font-semibold text-white">
                        {solution.name}
                      </h3>
                      <p className="mb-4 text-sm text-navy-300">
                        {solution.description}
                      </p>
                      <ul className="mb-5 space-y-1 border-b border-navy-800 pb-5 text-xs text-navy-300">
                        {solution.features.map((feature) => (
                          <li key={feature}>- {feature}</li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-bold text-lime-500">
                          {solution.price}
                        </span>
                        <button className="btn-secondary px-4 py-2">
                          Discuss
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="mb-4 text-xl text-navy-300">No solutions found</p>
              <p className="text-navy-400">Try another service area or search term.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
