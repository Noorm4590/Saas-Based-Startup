"use client";

import { useState } from "react";
import { Search, ShoppingCart, Star, Filter } from "lucide-react";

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
    {
      id: 1,
      name: "InsightPro Analytics",
      category: "analytics",
      description: "Real-time analytics and reporting dashboard",
      price: 299,
      rating: 4.8,
      reviews: 127,
      image: "📊",
      features: ["Real-time data", "Custom reports", "Team collaboration"],
    },
    {
      id: 2,
      name: "FlowCRM",
      category: "crm",
      description: "Modern CRM built for growing teams",
      price: 399,
      rating: 4.9,
      reviews: 203,
      image: "👥",
      features: ["Contact management", "Pipeline tracking", "Automation"],
    },
    {
      id: 3,
      name: "TaskFlow Pro",
      category: "project-mgmt",
      description: "Agile project management made simple",
      price: 199,
      rating: 4.7,
      reviews: 89,
      image: "✅",
      features: ["Kanban boards", "Time tracking", "Team sync"],
    },
    {
      id: 4,
      name: "InvoiceHub",
      category: "invoicing",
      description: "Smart invoicing and payment collection",
      price: 149,
      rating: 4.6,
      reviews: 156,
      image: "💳",
      features: ["Auto billing", "Payment reminders", "Tax calc"],
    },
    {
      id: 5,
      name: "TeamChat Pro",
      category: "communication",
      description: "Unified communication platform for teams",
      price: 99,
      rating: 4.5,
      reviews: 234,
      image: "💬",
      features: ["Chat channels", "Video calls", "Integrations"],
    },
    {
      id: 6,
      name: "DataVault Pro",
      category: "analytics",
      description: "Secure data storage and analytics",
      price: 499,
      rating: 4.9,
      reviews: 98,
      image: "🔐",
      features: ["Encryption", "Backup", "API access"],
    },
    {
      id: 7,
      name: "SalesForce Connect",
      category: "crm",
      description: "Sales team collaboration platform",
      price: 349,
      rating: 4.7,
      reviews: 167,
      image: "📈",
      features: ["Lead scoring", "Sales forecasting", "Reports"],
    },
    {
      id: 8,
      name: "TimeTracker Elite",
      category: "project-mgmt",
      description: "Time tracking and resource planning",
      price: 179,
      rating: 4.8,
      reviews: 112,
      image: "⏱️",
      features: ["Time logging", "Resource planning", "Billing"],
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-16 sm:py-24 border-b border-navy-800 bg-gradient-to-b from-navy-900 to-navy-950">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-4">Ready-Made SaaS Products</h1>
            <p className="text-lg text-navy-300 mb-8">
              Choose from our curated collection of production-ready SaaS applications.
              Start immediately with white-label solutions.
            </p>

            {/* Search */}
            <div className="relative mb-8">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-navy-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-navy-700 bg-navy-900 text-white placeholder-navy-400 focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-16 sm:py-24">
        <div className="section-container">
          <div className="flex items-center gap-2 mb-8">
            <Filter size={20} className="text-teal-400" />
            <h2 className="text-2xl font-bold">Filter by Category</h2>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-lime-500 text-navy-900"
                    : "border border-navy-700 text-navy-200 hover:border-teal-500 hover:text-teal-400"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-lg border border-navy-700 bg-navy-900/50 overflow-hidden hover:border-teal-500/50 transition-colors group"
                >
                  {/* Product Image Area */}
                  <div className="h-40 bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                    {product.image}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-navy-300 mb-4">
                      {product.description}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={
                              i < Math.floor(product.rating)
                                ? "fill-lime-500 text-lime-500"
                                : "text-navy-600"
                            }
                          />
                        ))}
                      </div>
                      <span className="text-xs text-navy-400">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>

                    {/* Features */}
                    <div className="mb-4 pb-4 border-b border-navy-800">
                      <ul className="text-xs text-navy-300 space-y-1">
                        {product.features.map((feature, idx) => (
                          <li key={idx}>✓ {feature}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-lime-500">
                          ${product.price}
                        </span>
                        <span className="text-xs text-navy-400">/month</span>
                      </div>
                      <button className="inline-flex items-center justify-center rounded-lg bg-teal-500 text-white p-2 hover:bg-teal-400 transition-colors">
                        <ShoppingCart size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-navy-300 mb-4">No products found</p>
              <p className="text-navy-400">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 border-t border-navy-800 bg-navy-900/50">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="mb-4">Need a Custom Solution?</h2>
          <p className="text-navy-300 mb-8">
            Can't find what you're looking for? Our team can build a custom SaaS
            product tailored to your unique requirements.
          </p>
          <button className="btn-primary">
            Request Custom Build
          </button>
        </div>
      </section>
    </div>
  );
}
