import { CheckCircle, Users, Zap, Rocket, Calendar, LineChart } from "lucide-react";

export default function HowItWorks() {
  const phases = [
    {
      number: 1,
      title: "Discovery & Planning",
      duration: "1-2 weeks",
      icon: CheckCircle,
      description:
        "We dive deep into understanding your vision, business goals, and technical requirements. Our team conducts thorough discovery sessions to identify challenges and opportunities.",
      activities: [
        "Initial consultation call",
        "Market and competitor analysis",
        "User research and personas",
        "Technical requirements gathering",
        "Project scope and timeline definition",
      ],
    },
    {
      number: 2,
      title: "Strategy & Architecture",
      duration: "2-3 weeks",
      icon: Users,
      description:
        "We create a comprehensive roadmap and technical architecture for your SaaS product. Design thinking workshops help validate ideas and ensure alignment.",
      activities: [
        "Product roadmap creation",
        "Technology stack selection",
        "Architecture design",
        "UI/UX wireframing",
        "Budget and resource planning",
      ],
    },
    {
      number: 3,
      title: "Development Sprint",
      duration: "Agile Sprints",
      icon: Zap,
      description:
        "Our agile team builds your product in 2-week sprints. You get weekly updates, transparent communication, and the ability to adjust direction as needed.",
      activities: [
        "Agile sprint planning",
        "Daily standups",
        "Feature development",
        "Continuous testing",
        "Weekly sprint reviews",
      ],
    },
    {
      number: 4,
      title: "Launch & Growth",
      duration: "Ongoing",
      icon: Rocket,
      description:
        "We help you launch successfully and provide ongoing support. Post-launch, we focus on optimization, scaling, and adding new features based on user feedback.",
      activities: [
        "Beta testing preparation",
        "Production deployment",
        "Launch marketing support",
        "Performance monitoring",
        "Continuous improvements",
      ],
    },
  ];

  const timeline = [
    {
      month: "Month 1",
      tasks: ["Discovery", "Architecture", "Design System", "Backend Setup"],
    },
    {
      month: "Month 2",
      tasks: ["Frontend Development", "API Integration", "Database Design"],
    },
    {
      month: "Month 3",
      tasks: ["Feature Completion", "Testing", "Optimization", "Launch Prep"],
    },
    {
      month: "Month 4+",
      tasks: ["Launch", "Post-Launch Support", "Scaling", "New Features"],
    },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-16 sm:py-24 border-b border-navy-800 bg-gradient-to-b from-navy-900 to-navy-950">
        <div className="section-container text-center max-w-3xl mx-auto">
          <h1 className="mb-4">How We Build Your SaaS</h1>
          <p className="text-lg text-navy-300">
            A proven, transparent process that delivers exceptional results. From
            idea to shipped product in 3-4 months.
          </p>
        </div>
      </section>

      {/* Phases Section */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          {phases.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <div key={index} className="mb-16 last:mb-0">
                <div className="grid md:grid-cols-3 gap-8 items-start">
                  {/* Left - Number & Icon */}
                  <div className="flex flex-col items-center md:items-start">
                    <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-lime-500 w-20 h-20 text-navy-900 mb-4">
                      <Icon size={40} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        Phase {phase.number}
                      </h3>
                      <p className="text-teal-400 font-semibold">
                        {phase.duration}
                      </p>
                    </div>
                  </div>

                  {/* Middle - Title & Description */}
                  <div className="md:col-span-2">
                    <h2 className="text-3xl font-bold text-white mb-3">
                      {phase.title}
                    </h2>
                    <p className="text-navy-300 mb-6">{phase.description}</p>

                    {/* Activities */}
                    <div className="space-y-3">
                      {phase.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-1">
                            <div className="flex items-center justify-center rounded-full bg-lime-500/20 w-6 h-6">
                              <CheckCircle
                                size={16}
                                className="text-lime-400"
                              />
                            </div>
                          </div>
                          <span className="text-navy-200">{activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Divider */}
                {index < phases.length - 1 && (
                  <div className="mt-16 border-t border-navy-700 pt-16" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 sm:py-32 border-y border-navy-800 bg-navy-900/30">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="mb-4">Typical Project Timeline</h2>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              Here's what a standard 3-4 month SaaS development cycle looks like
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {timeline.map((period, index) => (
              <div key={index} className="relative">
                <div className="rounded-lg border border-navy-700 bg-navy-900/50 p-6">
                  <h3 className="font-bold text-teal-400 mb-4 text-lg">
                    {period.month}
                  </h3>
                  <ul className="space-y-2">
                    {period.tasks.map((task, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-navy-300 flex items-start gap-2"
                      >
                        <span className="text-lime-400 font-bold mt-0.5">
                          •
                        </span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
                {index < timeline.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-1/3 transform translate-x-1/2 -translate-y-1/2">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-navy-700 bg-navy-950">
                      <span className="text-lime-400">→</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Key Principles</h2>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              We follow these core principles in every project
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Agile & Flexible",
                description:
                  "We adapt to changing requirements and market conditions with 2-week sprint cycles.",
                icon: "⚡",
              },
              {
                title: "Transparent Communication",
                description:
                  "Weekly updates, daily standups, and full visibility into progress and challenges.",
                icon: "💬",
              },
              {
                title: "Quality First",
                description:
                  "Comprehensive testing, code reviews, and quality assurance at every step.",
                icon: "✅",
              },
              {
                title: "Tech Excellence",
                description:
                  "Modern stack, best practices, and scalable architecture for long-term growth.",
                icon: "🔧",
              },
              {
                title: "User-Centric",
                description:
                  "Every feature is designed with your users in mind and validated early.",
                icon: "👥",
              },
              {
                title: "Post-Launch Support",
                description:
                  "Ongoing support, monitoring, and optimization after your product launches.",
                icon: "🚀",
              },
            ].map((principle, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-navy-700 bg-navy-900/50 p-6 text-center hover:border-teal-500/50 transition-colors"
              >
                <div className="text-4xl mb-4">{principle.icon}</div>
                <h3 className="font-semibold text-white mb-2">
                  {principle.title}
                </h3>
                <p className="text-sm text-navy-300">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 border-t border-navy-800 bg-navy-900/50">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="mb-4">Ready to Start?</h2>
          <p className="text-navy-300 mb-8">
            Let's discuss your project and create a customized plan for your SaaS
            success.
          </p>
          <button className="btn-primary">
            Schedule a Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
