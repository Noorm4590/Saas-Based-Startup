import { Award, CheckCircle2, Globe, ShieldCheck, Users, Zap } from "lucide-react";

export default function About() {
  const team = [
    ["AC", "Alex Chen", "Founder & CTO", "15+ years in full-stack development and SaaS architecture."],
    ["SW", "Sarah Williams", "Product Director", "Product strategy expert with 10+ years building successful SaaS products."],
    ["MJ", "Marcus Johnson", "Lead Backend Engineer", "Specializes in scalable systems and production infrastructure."],
    ["ER", "Emma Rodriguez", "Lead Designer", "User-centered designer focused on clear, usable product experiences."],
    ["JK", "James Kim", "DevOps & Infrastructure", "Cloud infrastructure expert across AWS, Docker, and Kubernetes."],
    ["LZ", "Lisa Zhang", "Frontend Engineer", "React specialist building performant, accessible web applications."],
  ];

  const stats = [
    { icon: Globe, label: "Global Reach", description: "Serving clients across 15+ countries" },
    { icon: Users, label: "Team Size", description: "25+ product, design, and engineering specialists" },
    { icon: Award, label: "Industry Awards", description: "Recognized for excellence in SaaS delivery" },
    { icon: Zap, label: "Fast Deployment", description: "Average 3.5 month time-to-market" },
  ];

  const values = [
    ["Excellence", "High-quality code, thoughtful design, and product decisions that hold up after launch."],
    ["Integrity", "Transparent communication, fair pricing, and honest partnership from start to finish."],
    ["Innovation", "Modern technology and creative problem-solving guided by practical business goals."],
    ["Partnership", "We treat your success as our success and stay close to the product outcomes."],
  ];

  return (
    <div className="w-full">
      <section className="page-hero">
        <div className="section-container mx-auto max-w-3xl text-center">
          <div className="eyebrow">About</div>
          <h1 className="mb-4">About Stackora Labs</h1>
          <p className="text-lg text-navy-600 dark:text-navy-300">
            We are a team of product-minded engineers and designers building reliable SaaS products for ambitious companies.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container mx-auto max-w-3xl">
          <h2 className="mb-8">Our Story</h2>
          <div className="space-y-6 text-lg text-navy-600 dark:text-navy-300">
            <p>Stackora Labs was founded in 2019 by engineers and product experts who wanted SaaS development to feel more focused, transparent, and outcome-driven.</p>
            <p>We help founders and teams turn rough product ideas into shipped platforms, balancing speed with the technical decisions needed for long-term growth.</p>
            <p>Since then, we have helped 120+ companies bring new products to market, modernize existing platforms, and build systems their customers can rely on.</p>
          </div>
        </div>
      </section>

      <section className="muted-section section-padding">
        <div className="section-container">
          <div className="grid gap-8 md:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-teal-100 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                    <Icon size={28} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-navy-950 dark:text-white">{stat.label}</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">{stat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Our Values</h2>
            <p className="mx-auto max-w-2xl text-lg text-navy-600 dark:text-navy-300">These principles guide every project we take on.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {values.map(([title, description]) => (
              <div key={title} className="card">
                <h3 className="mb-3 text-xl font-bold text-navy-950 dark:text-white">{title}</h3>
                <p className="text-navy-600 dark:text-navy-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="muted-section section-padding">
        <div className="section-container">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Meet the Team</h2>
            <p className="mx-auto max-w-2xl text-lg text-navy-600 dark:text-navy-300">Experienced professionals dedicated to your product success.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {team.map(([initials, name, role, bio]) => (
              <div key={name} className="card text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-navy-950 text-lg font-bold text-white dark:bg-white dark:text-navy-950">
                  {initials}
                </div>
                <h3 className="mb-1 text-lg font-bold text-navy-950 dark:text-white">{name}</h3>
                <p className="mb-3 text-sm font-semibold text-teal-700 dark:text-teal-300">{role}</p>
                <p className="text-sm text-navy-600 dark:text-navy-300">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="mb-12 text-center">
            <h2>Why Trust Us</h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
            {[
              { icon: Award, title: "Industry Recognition", details: ["Featured by startup communities", "Top SaaS agency award", "5-star client rating"] },
              { icon: Globe, title: "Proven Track Record", details: ["120+ successful projects", "98% client satisfaction", "$50M+ client revenue generated"] },
              { icon: ShieldCheck, title: "Quality Assurance", details: ["Security-first workflows", "GDPR-aware implementation", "Production monitoring"] },
            ].map((signal) => {
              const Icon = signal.icon;
              return (
                <div key={signal.title} className="card">
                  <Icon className="mb-4 text-teal-700 dark:text-teal-300" size={30} />
                  <h3 className="mb-4 text-lg font-bold text-navy-950 dark:text-white">{signal.title}</h3>
                  <ul className="space-y-2">
                    {signal.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-navy-600 dark:text-navy-300">
                        <CheckCircle2 size={15} className="text-teal-600 dark:text-teal-300" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
