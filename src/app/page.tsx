import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Shield,
  Rocket,
  Code2,
  Users,
  TrendingUp,
  Brain,
  Cpu,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import StatCard from "@/components/StatCard";
import TestimonialCard from "@/components/TestimonialCard";

export default function Home() {
  const stats = [
    { label: "AI-Powered Projects", value: "120", suffix: "+" },
    { label: "Expert Team Members", value: "25", suffix: "+" },
    { label: "Client Satisfaction", value: "98", suffix: "%" },
    { label: "Years Excellence", value: "5", suffix: "+" },
  ];

  const aiServices = [
    {
      icon: Brain,
      title: "AI-Driven SaaS Development",
      description:
        "Leverage cutting-edge AI technology to build intelligent, scalable applications that adapt to user needs.",
      badge: "AI First",
    },
    {
      icon: Cpu,
      title: "ML Integration & Automation",
      description:
        "Integrate machine learning models seamlessly into your platform for smarter decision-making.",
      badge: "Smart Tech",
    },
    {
      icon: Zap,
      title: "Rapid AI Prototyping",
      description:
        "From concept to proof-of-concept in weeks. Test your AI ideas with our agile methodology.",
      badge: "Fast Deploy",
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description:
        "Enterprise-grade security with built-in compliance for AI-powered systems and data.",
      badge: "Enterprise",
    },
    {
      icon: TrendingUp,
      title: "Performance Optimization",
      description:
        "Optimize your AI models and infrastructure for speed, efficiency, and cost-effectiveness.",
      badge: "Optimized",
    },
    {
      icon: Users,
      title: "24/7 Expert Support",
      description:
        "Dedicated support team to keep your AI systems running smoothly and evolving.",
      badge: "Managed",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Founder, TechFlow",
      content:
        "Stackora Labs transformed our vision into a production-ready AI SaaS product in 4 months. Their AI expertise and dedication were exceptional.",
      avatar: "SM",
      rating: 5,
    },
    {
      name: "James Chen",
      role: "CTO, DataSync",
      content:
        "Working with Stackora Labs was a game-changer. They built intelligent systems that handle 10K+ users seamlessly with advanced ML.",
      avatar: "JC",
      rating: 5,
    },
    {
      name: "Emma Rodriguez",
      role: "CEO, CloudNine",
      content:
        "The team's technical depth in AI/ML and business understanding made them invaluable. Highly recommend for AI products.",
      avatar: "ER",
      rating: 5,
    },
  ];

  const processSteps = [
    {
      step: 1,
      title: "Discovery",
      description: "Understand your AI vision and business objectives",
      icon: Brain,
    },
    {
      step: 2,
      title: "Strategy",
      description: "Design architecture and select optimal AI/ML stack",
      icon: Cpu,
    },
    {
      step: 3,
      title: "Build",
      description: "Agile development with transparent AI integration",
      icon: Code2,
    },
    {
      step: 4,
      title: "Scale",
      description: "Deploy, monitor, and optimize your AI systems",
      icon: Rocket,
    },
  ];

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative section-padding overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-teal-200/20 dark:from-teal-600/10 via-transparent to-transparent opacity-50" />
        
        <div className="section-container relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-lime-300 dark:border-lime-500/30 bg-lime-100 dark:bg-lime-500/10 px-4 py-2 mb-6 sm:mb-8 animate-slide-in-up">
              <Sparkles size={16} className="text-lime-600 dark:text-lime-400" />
              <span className="text-xs sm:text-sm font-medium text-lime-700 dark:text-lime-300">
                AI-Powered SaaS Solutions
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="gradient-text">Transform Ideas into</span>
              <br />
              <span className="gradient-text-secondary">Intelligent Products</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg lg:text-xl text-navy-700 dark:text-navy-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Build cutting-edge AI-powered SaaS applications that scale. We combine
              advanced AI/ML technology with world-class development to deliver products
              that users love and businesses thrive on.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/start-project" className="btn-primary gap-2">
                Start Your AI Project
                <ArrowRight size={18} />
              </Link>
              <Link href="/how-it-works" className="btn-secondary">
                See Our Process
              </Link>
            </div>

            {/* Features list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-12 border-t border-navy-300 dark:border-navy-800/50">
              {[
                "End-to-End AI Development",
                "ML Model Integration",
                "Scalable Infrastructure",
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 justify-center sm:justify-start">
                  <CheckCircle2 size={18} className="text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span className="text-sm text-navy-700 dark:text-navy-200">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-navy-200 dark:border-navy-800/50 bg-navy-100/30 dark:bg-navy-900/50 section-padding">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                label={stat.label}
                value={stat.value}
                suffix={stat.suffix}
              />
            ))}
          </div>
        </div>
      </section>

      {/* AI Services Section */}
      <section className="section-padding">
        <div className="section-container">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="mb-4 text-navy-900 dark:text-white">Our AI-Powered Services</h2>
            <p className="text-base sm:text-lg text-navy-700 dark:text-navy-300 max-w-2xl mx-auto">
              Complete suite of AI/ML solutions for modern SaaS applications
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiServices.map((service, index) => (
              <FeatureCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding border-y border-navy-200 dark:border-navy-800/50 bg-navy-100/20 dark:bg-navy-900/30">
        <div className="section-container">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="mb-4 text-navy-900 dark:text-white">Our AI Development Process</h2>
            <p className="text-base sm:text-lg text-navy-700 dark:text-navy-300 max-w-2xl mx-auto">
              Four proven steps to transform your AI vision into reality
            </p>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((phase, index) => {
              const Icon = phase.icon;
              return (
                <div key={index} className="relative group">
                  {/* Card */}
                  <div className="card !p-0 overflow-hidden">
                    <div className="p-6">
                      <div className="inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-lime-200/50 dark:from-lime-500/30 to-teal-200/50 dark:to-teal-500/30 border border-lime-300/50 dark:border-lime-500/50 w-12 h-12 mb-4 group-hover:scale-110 transition-transform">
                        <Icon size={24} className="text-lime-600 dark:text-lime-400" />
                      </div>
                      <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-lime-500 to-teal-500 w-10 h-10 text-navy-950 font-bold text-sm absolute top-4 right-4">
                        {phase.step}
                      </div>
                      <h3 className="font-semibold text-navy-900 dark:text-white mb-2 mt-6">
                        {phase.title}
                      </h3>
                      <p className="text-sm text-navy-600 dark:text-navy-400">{phase.description}</p>
                    </div>
                  </div>

                  {/* Arrow */}
                  {index < 3 && (
                    <div className="hidden md:flex absolute right-0 top-1/2 transform translate-x-8 -translate-y-1/2 text-navy-300 dark:text-navy-700">
                      <ArrowRight size={24} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12">
            <Link href="/how-it-works" className="btn-secondary">
              Learn More About Our Process
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding">
        <div className="section-container">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="mb-4 text-navy-900 dark:text-white">What Our Clients Say</h2>
            <p className="text-base sm:text-lg text-navy-700 dark:text-navy-300 max-w-2xl mx-auto">
              Trusted by innovative companies building the future with AI
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding border-t border-navy-200 dark:border-navy-800/50 bg-gradient-to-r from-white dark:from-navy-900 via-teal-50/50 dark:via-teal-900/10 to-white dark:to-navy-900">
        <div className="section-container text-center max-w-3xl mx-auto">
          <h2 className="mb-6 text-navy-900 dark:text-white">Ready to Build Your AI Product?</h2>
          <p className="text-base sm:text-lg text-navy-700 dark:text-navy-300 mb-8 leading-relaxed">
            Let's collaborate to create intelligent, scalable solutions that
            transform your business. From concept to deployment, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/start-project" className="btn-primary gap-2">
              Start Your Project
              <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
