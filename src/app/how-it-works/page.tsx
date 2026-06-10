import { Bot, CheckCircle, Eye, Rocket, ShieldCheck } from "lucide-react";

export default function HowItWorks() {
  const phases = [
    {
      number: 1,
      title: "AI Opportunity Mapping",
      duration: "1 week",
      icon: CheckCircle,
      description:
        "We map your workflows, data sources, camera feeds, documents, and success metrics to find the highest-value AI use cases.",
      activities: [
        "Workflow and data audit",
        "Agent and vision use-case scoring",
        "Risk and integration review",
        "Pilot scope definition",
      ],
    },
    {
      number: 2,
      title: "Prototype and Evaluation",
      duration: "2-4 weeks",
      icon: Bot,
      description:
        "We build a focused pilot with measurable evaluations so the AI is judged on business outcomes, not demo excitement.",
      activities: [
        "Agent workflow or vision model prototype",
        "Evaluation dataset creation",
        "Accuracy and cost benchmarking",
        "Human review loop design",
      ],
    },
    {
      number: 3,
      title: "SaaS Product Build",
      duration: "4-8 weeks",
      icon: Eye,
      description:
        "We wrap the AI system in a complete SaaS product: dashboards, APIs, roles, queues, integrations, and deployment pipelines.",
      activities: [
        "Product UI and admin console",
        "API and worker orchestration",
        "Data pipelines and storage",
        "Integrations with your existing tools",
      ],
    },
    {
      number: 4,
      title: "Launch, Monitor, Improve",
      duration: "Ongoing",
      icon: ShieldCheck,
      description:
        "We deploy with observability, guardrails, and feedback loops so the system improves safely after launch.",
      activities: [
        "Production deployment",
        "Quality monitoring",
        "Guardrails and audit logs",
        "Iteration roadmap",
      ],
    },
  ];

  return (
    <div className="w-full">
      <section className="border-b border-navy-800 bg-gradient-to-b from-navy-900 to-navy-950 py-16 sm:py-24">
        <div className="section-container mx-auto max-w-3xl text-center">
          <h1 className="mb-4">How We Build AI SaaS</h1>
          <p className="text-lg text-navy-300">
            A practical delivery model for agentic AI, computer vision, and
            automation products that need to work in production.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="section-container">
          {phases.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <div key={phase.title} className="mb-16 last:mb-0">
                <div className="grid gap-8 md:grid-cols-3 md:items-start">
                  <div className="flex flex-col items-center md:items-start">
                    <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-lime-500 text-navy-900">
                      <Icon size={40} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        Phase {phase.number}
                      </h3>
                      <p className="font-semibold text-teal-400">
                        {phase.duration}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <h2 className="mb-3 text-3xl font-bold text-white">
                      {phase.title}
                    </h2>
                    <p className="mb-6 text-navy-300">{phase.description}</p>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {phase.activities.map((activity) => (
                        <div key={activity} className="flex items-start gap-3">
                          <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-500/20">
                            <CheckCircle size={16} className="text-lime-400" />
                          </div>
                          <span className="text-navy-200">{activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {index < phases.length - 1 && (
                  <div className="mt-16 border-t border-navy-700 pt-16" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-navy-800 bg-navy-900/30 py-20 sm:py-32">
        <div className="section-container text-center">
          <Rocket className="mx-auto mb-4 text-teal-400" size={38} />
          <h2 className="mb-4">Built for production, not just presentation.</h2>
          <p className="mx-auto max-w-2xl text-lg text-navy-300">
            Every project includes clear success metrics, deployment planning,
            observability, and a roadmap for improving model quality over time.
          </p>
        </div>
      </section>
    </div>
  );
}
