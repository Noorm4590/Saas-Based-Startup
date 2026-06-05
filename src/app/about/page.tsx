import { Award, Users, Globe, Zap } from "lucide-react";

export default function About() {
  const team = [
    {
      name: "Alex Chen",
      role: "Founder & CTO",
      bio: "15+ years in full-stack development. Previously led engineering at scale-up SaaS company.",
      initials: "AC",
    },
    {
      name: "Sarah Williams",
      role: "Product Director",
      bio: "Product strategy expert with 10+ years building successful SaaS products.",
      initials: "SW",
    },
    {
      name: "Marcus Johnson",
      role: "Lead Backend Engineer",
      bio: "Specializes in scalable architectures and has shipped 20+ production systems.",
      initials: "MJ",
    },
    {
      name: "Emma Rodriguez",
      role: "Lead Designer",
      bio: "Award-winning designer focused on user-centered design and delightful experiences.",
      initials: "ER",
    },
    {
      name: "James Kim",
      role: "DevOps & Infrastructure",
      bio: "Cloud infrastructure expert with expertise in AWS, Docker, and Kubernetes.",
      initials: "JK",
    },
    {
      name: "Lisa Zhang",
      role: "Frontend Engineer",
      bio: "React specialist building performant, accessible web applications.",
      initials: "LZ",
    },
  ];

  const stats = [
    {
      icon: Globe,
      label: "Global Reach",
      description: "Serving clients across 15+ countries",
    },
    {
      icon: Users,
      label: "Team Size",
      description: "25+ talented professionals",
    },
    {
      icon: Award,
      label: "Industry Awards",
      description: "Recognized for excellence in SaaS development",
    },
    {
      icon: Zap,
      label: "Fast Deployment",
      description: "Average 3.5 month time-to-market",
    },
  ];

  const values = [
    {
      title: "Excellence",
      description:
        "We deliver high-quality code, thoughtful design, and exceptional products.",
    },
    {
      title: "Integrity",
      description:
        "Transparent communication, fair pricing, and honest partnerships.",
    },
    {
      title: "Innovation",
      description:
        "Cutting-edge technology and creative problem-solving for better solutions.",
    },
    {
      title: "Partnership",
      description:
        "We treat your success as our success and invest deeply in relationships.",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-16 sm:py-24 border-b border-navy-800 bg-gradient-to-b from-navy-900 to-navy-950">
        <div className="section-container text-center max-w-3xl mx-auto">
          <h1 className="mb-4">About Stackora Labs</h1>
          <p className="text-lg text-navy-300">
            We're a team of experienced engineers and designers passionate about
            building exceptional SaaS products that solve real problems.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <h2 className="mb-8">Our Story</h2>
            <div className="space-y-6 text-navy-300 text-lg">
              <p>
                Stackora Labs was founded in 2019 by a group of engineers and
                product experts who were frustrated with traditional software
                development agencies. We saw founders and entrepreneurs struggling
                to find partners who truly understood both technology and business.
              </p>
              <p>
                We started with a simple mission: help ambitious founders ship their
                SaaS products faster, without sacrificing quality. Our first client was
                a bootstrapped startup with a great idea but no technical team. Six
                months later, they had a fully functional SaaS product generating
                revenue.
              </p>
              <p>
                Since then, we've helped 120+ companies from pre-seed startups to
                Series B funded ventures bring their ideas to market. We've learned
                what works, what doesn't, and how to build products that users love.
              </p>
              <p>
                Today, we're proud to be one of the most trusted SaaS development
                partners in the industry. But we never forget our roots: we build
                products like we're building our own company.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-24 border-y border-navy-800 bg-navy-900/50">
        <div className="section-container">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500/20 to-lime-500/20 w-16 h-16 mb-4">
                    <Icon className="text-teal-400" size={28} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-navy-300">{stat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-32">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Values</h2>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              These principles guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="rounded-lg border border-navy-700 bg-navy-900/50 p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-navy-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 sm:py-32 border-t border-navy-800 bg-navy-900/30">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="mb-4">Meet the Team</h2>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              Experienced professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="rounded-lg border border-navy-700 bg-navy-900/50 p-8 text-center hover:border-teal-500/50 transition-colors"
              >
                <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-lime-500 w-20 h-20 text-navy-900 font-bold text-xl mb-4">
                  {member.initials}
                </div>
                <h3 className="font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-teal-400 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-navy-300">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-20 sm:py-32 border-t border-navy-800">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="mb-4">Why Trust Us</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: "🏆",
                title: "Industry Recognition",
                details: [
                  "Featured in TechCrunch",
                  "2023 Top SaaS Agency Award",
                  "Clutch 5-Star Rating (50+ reviews)",
                ],
              },
              {
                icon: "📊",
                title: "Proven Track Record",
                details: [
                  "120+ successful projects",
                  "98% client satisfaction",
                  "$50M+ in client revenue generated",
                ],
              },
              {
                icon: "🔒",
                title: "Quality Assurance",
                details: [
                  "ISO 27001 certified",
                  "GDPR compliant",
                  "100% uptime SLA",
                ],
              },
            ].map((signal, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-navy-700 bg-navy-900/50 p-8 text-center"
              >
                <div className="text-4xl mb-4">{signal.icon}</div>
                <h3 className="font-semibold text-white mb-4">
                  {signal.title}
                </h3>
                <ul className="space-y-2 text-sm text-navy-300">
                  {signal.details.map((detail, i) => (
                    <li key={i}>✓ {detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 border-t border-navy-800 bg-navy-900/50">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="mb-4">Let's Build Together</h2>
          <p className="text-navy-300 mb-8">
            Join 120+ companies who trust us with their SaaS ventures.
          </p>
          <button className="btn-primary">
            Start Your Project Today
          </button>
        </div>
      </section>
    </div>
  );
}
