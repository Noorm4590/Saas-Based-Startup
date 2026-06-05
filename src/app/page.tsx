import Link from "next/link";
import { ArrowRight, Zap, Shield, Rocket, Code2, Users, TrendingUp } from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Projects Delivered", value: "120+" },
    { label: "Team Members", value: "25+" },
    { label: "Client Satisfaction", value: "98%" },
    { label: "Years in Business", value: "5+" },
  ];

  const services = [
    {
      icon: Code2,
      title: "Custom SaaS Development",
      description:
        "From MVP to scale-ready applications using modern tech stacks.",
    },
    {
      icon: Zap,
      title: "Rapid Prototyping",
      description:
        "Validate your ideas quickly with our agile development process.",
    },
    {
      icon: Shield,
      title: "Enterprise Solutions",
      description:
        "Secure, scalable systems built for growing businesses.",
    },
    {
      icon: TrendingUp,
      title: "Product Growth",
      description:
        "Optimize and scale existing products with performance improvements.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Founder, TechFlow",
      content:
        "Stackora Labs transformed our vision into a production-ready SaaS product in 4 months. Their expertise and dedication were exceptional.",
      image: "SM",
    },
    {
      name: "James Chen",
      role: "CTO, DataSync",
      content:
        "Working with Stackora Labs was a game-changer. They delivered a scalable platform that handles 10K+ users seamlessly.",
      image: "JC",
    },
    {
      name: "Emma Rodriguez",
      role: "CEO, CloudNine",
      content:
        "The team's technical depth and business understanding made them invaluable partners. I highly recommend them to any startup.",
      image: "ER",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32">
        <div className="section-container">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/5 px-4 py-2 mb-6">
              <Rocket size={16} className="text-teal-400" />
              <span className="text-sm font-medium text-teal-300">
                Ship Your SaaS Faster
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="gradient-text">Your idea.</span>{" "}
              <span className="text-white">Our Stack.</span>{" "}
              <span className="gradient-text">Shipped.</span>
            </h1>

            <p className="text-lg sm:text-xl text-navy-300 mb-8 max-w-2xl mx-auto">
              Transform your SaaS vision into production-ready products. We combine
              cutting-edge technology with startup mentality to deliver results that
              matter.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/start-project" className="btn-primary">
                Start Your Project
                <ArrowRight className="ml-2" size={18} />
              </Link>
              <Link href="/how-it-works" className="btn-secondary">
                See Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-navy-800 bg-navy-900/50 py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <p className="text-sm text-navy-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="mb-4">What We Do</h2>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              Complete SaaS development services tailored to your unique needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="rounded-lg border border-navy-700 bg-navy-900/50 p-6 hover:border-teal-500/50 transition-colors"
                >
                  <div className="inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-teal-500/20 to-lime-500/20 p-3 mb-4">
                    <Icon className="text-teal-400" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white">
                    {service.title}
                  </h3>
                  <p className="text-navy-300">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="py-20 sm:py-32 border-y border-navy-800 bg-navy-900/30">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="mb-4">Simple, Proven Process</h2>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              Four steps to transform your idea into a shipped product
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: 1,
                title: "Discovery",
                description: "Understand your vision and business goals",
              },
              {
                step: 2,
                title: "Strategy",
                description: "Plan architecture and tech stack",
              },
              {
                step: 3,
                title: "Build",
                description: "Agile development with transparency",
              },
              {
                step: 4,
                title: "Launch",
                description: "Deploy and support your product",
              },
            ].map((phase, index) => (
              <div key={index} className="relative">
                <div className="rounded-lg border border-navy-700 bg-navy-900/50 p-6 text-center">
                  <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-lime-500 to-teal-500 w-12 h-12 text-navy-900 font-bold mb-4 mx-auto">
                    {phase.step}
                  </div>
                  <h3 className="font-semibold text-white mb-2">{phase.title}</h3>
                  <p className="text-sm text-navy-300">{phase.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                    <ArrowRight size={24} className="text-navy-700" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/how-it-works" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="mb-4">What Clients Say</h2>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              Don't take our word for it. Hear from our satisfied partners.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-lg border border-navy-700 bg-navy-900/50 p-8"
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-lime-500">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-navy-200 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-lime-500 w-12 h-12 text-navy-900 font-bold text-sm">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-navy-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 border-t border-navy-800 bg-gradient-to-r from-navy-900 via-teal-900/20 to-navy-900">
        <div className="section-container text-center max-w-3xl mx-auto">
          <h2 className="mb-6">Ready to Ship?</h2>
          <p className="text-lg text-navy-300 mb-8">
            Let's talk about your project. We're excited to hear your ideas and
            help bring them to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/start-project" className="btn-primary">
              Start Your Project
              <ArrowRight className="ml-2" size={18} />
            </Link>
            <Link href="/contact" className="btn-ghost">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
