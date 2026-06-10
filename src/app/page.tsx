import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Eye,
  Network,
  ScanLine,
  ShieldCheck,
  Workflow,
} from "lucide-react";

export default function Home() {
  const stats = [
    { label: "AI workflows automated", value: "80+" },
    { label: "Vision models shipped", value: "35+" },
    { label: "Avg. manual work reduced", value: "42%" },
    { label: "Pilot to production", value: "6-10 wks" },
  ];

  const services = [
    {
      icon: Bot,
      title: "Agentic AI Systems",
      description:
        "Planning agents, tool-using copilots, RAG workflows, and human-in-the-loop automation for real business operations.",
    },
    {
      icon: Eye,
      title: "Computer Vision SaaS",
      description:
        "Detection, OCR, inspection, tracking, and visual search systems deployed as scalable dashboards and APIs.",
    },
    {
      icon: Workflow,
      title: "AI Workflow Automation",
      description:
        "Connect your CRM, documents, support inboxes, ERPs, and internal tools into reliable AI-powered processes.",
    },
    {
      icon: ShieldCheck,
      title: "Production AI Governance",
      description:
        "Evaluation, observability, permissions, guardrails, and audit trails so your AI product can be trusted at scale.",
    },
  ];

  const useCases = [
    "Document intake agents",
    "Visual quality inspection",
    "Support and sales copilots",
    "Invoice and form extraction",
    "Camera analytics dashboards",
    "Internal knowledge agents",
  ];

  return (
    <div className="w-full">
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(20,199,187,0.18),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(132,214,22,0.13),transparent_24%)]" />
        <div className="section-container">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/5 px-4 py-2">
              <BrainCircuit size={16} className="text-teal-400" />
              <span className="text-sm font-medium text-teal-300">
                AI SaaS for agents, vision, and automation
              </span>
            </div>

            <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              <span className="text-white">Build the AI system your team</span>{" "}
              <span className="gradient-text">actually uses.</span>
            </h1>

            <p className="mx-auto mb-8 max-w-3xl text-lg text-navy-300 sm:text-xl">
              Stackora AI turns messy workflows, camera feeds, documents, and
              internal knowledge into production-grade SaaS products powered by
              agentic AI and computer vision.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/start-project" className="btn-primary">
                Start AI Project
                <ArrowRight className="ml-2" size={18} />
              </Link>
              <Link href="/marketplace" className="btn-secondary">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-800 bg-navy-900/50 py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mb-2 text-4xl font-bold gradient-text sm:text-5xl">
                  {stat.value}
                </div>
                <p className="text-sm text-navy-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="mb-16 max-w-3xl">
            <h2 className="mb-4">Services for AI-First Companies</h2>
            <p className="text-lg text-navy-300">
              We build the SaaS layer around modern AI: interfaces, pipelines,
              integrations, evaluation, deployment, and monitoring.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="rounded-lg border border-navy-700 bg-navy-900/50 p-6 transition-colors hover:border-teal-500/50"
                >
                  <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-teal-500/20 to-lime-500/20 p-3">
                    <Icon className="text-teal-400" size={26} />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="text-navy-300">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-navy-800 bg-navy-900/30 py-20 sm:py-32">
        <div className="section-container">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-teal-400">
                <ScanLine size={20} />
                <span className="text-sm font-semibold uppercase tracking-wide">
                  Agentic + Vision
                </span>
              </div>
              <h2 className="mb-4">From proof of concept to production SaaS.</h2>
              <p className="mb-8 text-lg text-navy-300">
                We do not stop at a model demo. We ship the product around it:
                secure data flows, user roles, billing-ready architecture,
                dashboards, APIs, and continuous model evaluation.
              </p>
              <Link href="/how-it-works" className="btn-secondary">
                See Delivery Model
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {useCases.map((useCase) => (
                <div
                  key={useCase}
                  className="flex items-center gap-3 rounded-lg border border-navy-700 bg-navy-900/50 p-4"
                >
                  <Network size={18} className="shrink-0 text-lime-400" />
                  <span className="text-sm font-medium text-navy-100">
                    {useCase}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="section-container text-center">
          <h2 className="mb-4">Ready to automate with AI?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-navy-300">
            Bring us your workflow, camera feed, document process, or product
            idea. We will map it into a practical AI SaaS build plan.
          </p>
          <Link href="/contact" className="btn-primary">
            Book AI Consultation
            <ArrowRight className="ml-2" size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
