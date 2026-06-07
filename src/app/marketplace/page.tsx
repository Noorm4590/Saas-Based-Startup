"use client";

import { useState } from "react";
import { BarChart3, CheckCircle2, Filter, MessageSquare, Search, ShieldCheck, ShoppingCart, Star, Users } from "lucide-react";

const categoryLabels: Record<string, string> = {
  analytics: "Analytics",
  crm: "CRM",
  "project-mgmt": "Project Management",
  invoicing: "Invoicing",
  communication: "Communication",
};

export default function Marketplace() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "all", label: "All Products" },
    { id: "analytics", label: "Analytics" },
    { id: "crm", label: "CRM" },
    { id: "project-mgmt", label: "Project Management" },
    { id: "invoicing", label: "Invoicing" },
    { id: "communication", label: "Communication" },
  ];

  const products = [
    { id: 1, name: "InsightPro Analytics", category: "analytics", description: "Real-time analytics and reporting dashboard for operating teams.", price: 299, rating: 4.8, reviews: 127, icon: BarChart3, features: ["Real-time data", "Custom reports", "Team collaboration"] },
    { id: 2, name: "FlowCRM", category: "crm", description: "Modern customer pipeline software built for growing teams.", price: 399, rating: 4.9, reviews: 203, icon: Users, features: ["Contact management", "Pipeline tracking", "Automation"] },
    { id: 3, name: "TaskFlow Pro", category: "project-mgmt", description: "Agile project planning with timelines, boards, and approvals.", price: 199, rating: 4.7, reviews: 89, icon: CheckCircle2, features: ["Kanban boards", "Time tracking", "Team sync"] },
    { id: 4, name: "InvoiceHub", category: "invoicing", description: "Smart invoicing, recurring billing, and payment reminders.", price: 149, rating: 4.6, reviews: 156, icon: ShieldCheck, features: ["Auto billing", "Payment reminders", "Tax calculation"] },
    { id: 5, name: "TeamChat Pro", category: "communication", description: "Unified team messaging with calls, channels, and integrations.", price: 99, rating: 4.5, reviews: 234, icon: MessageSquare, features: ["Chat channels", "Video calls", "Integrations"] },
    { id: 6, name: "DataVault Pro", category: "analytics", description: "Secure data storage and analytics workflows for regulated teams.", price: 499, rating: 4.9, reviews: 98, icon: ShieldCheck, features: ["Encryption", "Backups", "API access"] },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full">
      <section className="page-hero">
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Marketplace</div>
            <h1 className="mb-5">Ready-Made SaaS Products</h1>
            <p className="mb-8 text-lg text-navy-600 dark:text-navy-300">
              Curated production-ready SaaS applications for teams that want to launch faster without starting from zero.
            </p>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="mb-8 flex items-center gap-2">
            <Filter size={20} className="text-teal-600 dark:text-teal-300" />
            <h2 className="text-2xl">Filter by Category</h2>
          </div>

          <div className="mb-12 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                  selectedCategory === category.id
                    ? "bg-navy-950 text-white dark:bg-white dark:text-navy-950"
                    : "border border-navy-300 text-navy-700 hover:border-teal-500 hover:text-teal-700 dark:border-navy-700 dark:text-navy-300 dark:hover:border-teal-400 dark:hover:text-teal-300"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const Icon = product.icon;
                return (
                  <div key={product.id} className="card overflow-hidden p-0">
                    <div className="border-b border-navy-200 bg-navy-50 p-6 dark:border-navy-800 dark:bg-navy-900">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                        <Icon size={24} />
                      </div>
                      <span className="badge">{categoryLabels[product.category]}</span>
                    </div>

                    <div className="p-6">
                      <h3 className="mb-2 text-lg font-bold text-navy-950 dark:text-white">{product.name}</h3>
                      <p className="mb-4 text-sm text-navy-600 dark:text-navy-300">{product.description}</p>

                      <div className="mb-4 flex items-center gap-2">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-lime-600 text-lime-600" : "text-navy-300 dark:text-navy-700"} />
                          ))}
                        </div>
                        <span className="text-xs font-medium text-navy-500 dark:text-navy-400">
                          {product.rating} ({product.reviews} reviews)
                        </span>
                      </div>

                      <ul className="mb-5 space-y-2 border-b border-navy-200 pb-5 dark:border-navy-800">
                        {product.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-navy-600 dark:text-navy-300">
                            <CheckCircle2 size={15} className="text-teal-600 dark:text-teal-300" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-black text-navy-950 dark:text-white">${product.price}</span>
                          <span className="text-xs font-medium text-navy-500 dark:text-navy-400">/month</span>
                        </div>
                        <button className="btn-primary px-4" aria-label={`Add ${product.name} to cart`}>
                          <ShoppingCart size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-lg border border-navy-200 bg-navy-50 py-16 text-center dark:border-navy-800 dark:bg-navy-900/50">
              <p className="mb-2 text-xl font-bold text-navy-950 dark:text-white">No products found</p>
              <p className="text-navy-600 dark:text-navy-300">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </section>

      <section className="muted-section section-padding">
        <div className="section-container mx-auto max-w-2xl text-center">
          <h2 className="mb-4">Need a Custom Solution?</h2>
          <p className="mb-8 text-navy-600 dark:text-navy-300">
            Our team can design and build a SaaS product tailored to your workflows, customers, and growth plans.
          </p>
          <button className="btn-primary">Request Custom Build</button>
        </div>
      </section>
    </div>
  );
}
