import { Award, Bot, Eye, Globe, ShieldCheck } from "lucide-react";

export default function About() {
  const stats = [
    {
      icon: Bot,
      label: "Agentic AI",
      description: "Workflow agents, copilots, RAG, and tool automation",
    },
    {
      icon: Eye,
      label: "Computer Vision",
      description: "Detection, OCR, inspection, tracking, and visual search",
    },
    {
      icon: ShieldCheck,
      label: "Production Safety",
      description: "Evaluation, monitoring, guardrails, and audit trails",
    },
    {
      icon: Globe,
      label: "SaaS Delivery",
      description: "Dashboards, APIs, integrations, and cloud deployment",
    },
  ];

  const team = [
    {
      name: "AI Product Strategists",
      role: "Discovery and roadmap",
      bio: "Turn business processes into practical AI product scopes.",
    },
    {
      name: "Agent Engineers",
      role: "Automation systems",
      bio: "Build tool-using agents, RAG workflows, and evaluation loops.",
    },
    {
      name: "Vision Engineers",
      role: "Computer vision",
      bio: "Ship OCR, detection, segmentation, and video analytics systems.",
    },
    {
      name: "SaaS Engineers",
      role: "Production platforms",
      bio: "Deliver the web apps, APIs, data pipelines, and deployment stack.",
    },
  ];

  const values = [
    {
      title: "Practical AI",
      description:
        "We focus on measurable workflows, not novelty demos. Every build starts with a business outcome.",
    },
    {
      title: "Human Control",
      description:
        "Approvals, review queues, audit trails, and escalation paths stay part of the product design.",
    },
    {
      title: "Model-Agnostic Architecture",
      description:
        "We design systems that can swap models, providers, and pipelines as your needs change.",
    },
    {
      title: "Production Ownership",
      description:
        "Observability, security, deployment, and iteration planning are included from the start.",
    },
  ];

  return (
    <div className="w-full">
      <section className="border-b border-navy-800 bg-gradient-to-b from-navy-900 to-navy-950 py-16 sm:py-24">
        <div className="section-container mx-auto max-w-3xl text-center">
          <h1 className="mb-4">About Stackora AI</h1>
          <p className="text-lg text-navy-300">
            We are an AI SaaS studio helping teams automate operations and build
            intelligent products with agentic AI and computer vision.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8">What We Believe</h2>
            <div className="space-y-6 text-lg text-navy-300">
              <p>
                AI becomes valuable when it is connected to the systems people
                already use: documents, cameras, CRMs, support inboxes, internal
                tools, and operational dashboards.
              </p>
              <p>
                Our work combines model capability with product engineering. We
                design the interfaces, data flows, evaluations, permissions, and
                deployment patterns that make AI reliable enough for daily work.
              </p>
              <p>
                Whether you need an internal agent, a computer vision dashboard,
                or a full AI SaaS product, we build with a clear path from pilot
                to production.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-800 bg-navy-900/50 py-16 sm:py-24">
        <div className="section-container">
          <div className="grid gap-8 md:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-teal-500/20 to-lime-500/20">
                    <Icon className="text-teal-400" size={28} />
                  </div>
                  <h3 className="mb-2 font-semibold text-white">{stat.label}</h3>
                  <p className="text-sm text-navy-300">{stat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="mb-16 text-center">
            <h2 className="mb-4">Our Values</h2>
            <p className="mx-auto max-w-2xl text-lg text-navy-300">
              Principles that keep AI useful, controlled, and production-ready.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-lg border border-navy-700 bg-navy-900/50 p-8"
              >
                <h3 className="mb-3 text-2xl font-bold text-white">
                  {value.title}
                </h3>
                <p className="text-navy-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-navy-800 bg-navy-900/30 py-20 sm:py-32">
        <div className="section-container">
          <div className="mb-16 text-center">
            <h2 className="mb-4">The Team You Get</h2>
            <p className="mx-auto max-w-2xl text-lg text-navy-300">
              Cross-functional specialists for AI strategy, models, and SaaS
              engineering.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-lg border border-navy-700 bg-navy-900/50 p-6 text-center transition-colors hover:border-teal-500/50"
              >
                <Award className="mx-auto mb-4 text-lime-400" size={28} />
                <h3 className="mb-1 font-semibold text-white">{member.name}</h3>
                <p className="mb-3 text-sm font-medium text-teal-400">
                  {member.role}
                </p>
                <p className="text-sm text-navy-300">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
