import { Calendar, CheckCircle, LineChart, Rocket, Users, Zap } from "lucide-react";

export default function HowItWorks() {
  const phases = [
    { number: 1, title: "Discovery & Planning", duration: "1-2 weeks", icon: CheckCircle, description: "We clarify your vision, business goals, users, and technical requirements before any build decisions are made.", activities: ["Initial consultation call", "Market and competitor analysis", "User research and personas", "Technical requirements", "Scope and timeline"] },
    { number: 2, title: "Strategy & Architecture", duration: "2-3 weeks", icon: Users, description: "We create the product roadmap, technical architecture, and design direction so the build starts with confidence.", activities: ["Product roadmap", "Technology stack selection", "Architecture design", "UI/UX wireframing", "Budget planning"] },
    { number: 3, title: "Development Sprint", duration: "Agile sprints", icon: Zap, description: "Your product is built in focused sprint cycles with frequent reviews, testing, and transparent progress updates.", activities: ["Sprint planning", "Feature development", "API integration", "Continuous testing", "Weekly reviews"] },
    { number: 4, title: "Launch & Growth", duration: "Ongoing", icon: Rocket, description: "We help launch, monitor, optimize, and evolve the product based on performance and user feedback.", activities: ["Production deployment", "Launch support", "Performance monitoring", "Scaling", "Continuous improvements"] },
  ];

  const timeline = [
    ["Month 1", "Discovery", "Architecture", "Design System", "Backend Setup"],
    ["Month 2", "Frontend Development", "API Integration", "Database Design"],
    ["Month 3", "Feature Completion", "Testing", "Optimization"],
    ["Month 4+", "Launch", "Support", "Scaling", "New Features"],
  ];

  return (
    <div className="w-full">
      <section className="page-hero">
        <div className="section-container mx-auto max-w-3xl text-center">
          <div className="eyebrow">Process</div>
          <h1 className="mb-4">How We Build Your SaaS</h1>
          <p className="text-lg text-navy-600 dark:text-navy-300">
            A proven, transparent process that turns an idea into a shipped product in a focused 3-4 month cycle.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="space-y-10">
            {phases.map((phase) => {
              const Icon = phase.icon;
              return (
                <div key={phase.number} className="card">
                  <div className="grid gap-8 md:grid-cols-3">
                    <div>
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-teal-100 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                        <Icon size={30} />
                      </div>
                      <p className="mb-2 text-sm font-bold uppercase text-navy-500 dark:text-navy-400">Phase {phase.number}</p>
                      <h2 className="text-2xl">{phase.title}</h2>
                      <p className="mt-2 font-semibold text-teal-700 dark:text-teal-300">{phase.duration}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="mb-6 text-navy-600 dark:text-navy-300">{phase.description}</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {phase.activities.map((activity) => (
                          <div key={activity} className="flex items-start gap-3">
                            <CheckCircle size={18} className="mt-0.5 text-teal-600 dark:text-teal-300" />
                            <span className="text-sm font-medium text-navy-700 dark:text-navy-300">{activity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="muted-section section-padding">
        <div className="section-container">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Typical Project Timeline</h2>
            <p className="mx-auto max-w-2xl text-lg text-navy-600 dark:text-navy-300">What a standard SaaS development cycle usually looks like.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {timeline.map(([month, ...tasks]) => (
              <div key={month} className="card">
                <Calendar className="mb-4 text-teal-700 dark:text-teal-300" size={24} />
                <h3 className="mb-4 text-lg font-bold text-navy-950 dark:text-white">{month}</h3>
                <ul className="space-y-2">
                  {tasks.map((task) => (
                    <li key={task} className="flex items-start gap-2 text-sm text-navy-600 dark:text-navy-300">
                      <LineChart size={14} className="mt-0.5 text-lime-700 dark:text-lime-300" />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Our Key Principles</h2>
            <p className="mx-auto max-w-2xl text-lg text-navy-600 dark:text-navy-300">The working rules we follow on every project.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Agile & Flexible", "We adapt to changing requirements and market conditions with focused sprint cycles."],
              ["Transparent Communication", "Weekly updates and clear visibility into progress, risks, and decisions."],
              ["Quality First", "Testing, code reviews, and accessibility checks are part of the delivery flow."],
              ["Tech Excellence", "Modern stack choices and scalable architecture for long-term growth."],
              ["User-Centric", "Features are designed around user needs and validated early."],
              ["Post-Launch Support", "Monitoring, optimization, and feature improvements continue after launch."],
            ].map(([title, description]) => (
              <div key={title} className="card">
                <h3 className="mb-2 text-lg font-bold text-navy-950 dark:text-white">{title}</h3>
                <p className="text-sm text-navy-600 dark:text-navy-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
