import {
  AlertCircle,
  Lightbulb,
  Target,
} from "lucide-react";

const aboutCards = [
  {
    title: "Problem Statement",
    icon: AlertCircle,
    color: "bg-red-50 text-red-600",
    description:
      "Traditional food safety monitoring can involve manual inspections, fragmented records, delayed complaint resolution and difficulties in identifying high-risk food establishments.",
  },
  {
    title: "Proposed Solution",
    icon: Lightbulb,
    color: "bg-blue-50 text-blue-600",
    description:
      "FDA-SafeTrack aims to provide a centralized digital platform integrating establishment management, complaint tracking, AI-assisted risk assessment and inspection management.",
  },
  {
    title: "Project Objectives",
    icon: Target,
    color: "bg-green-50 text-green-600",
    description:
      "Improve food safety monitoring, support risk-based inspections, streamline regulatory processes and enable data-driven decision-making.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="text-secondary font-semibold text-sm uppercase tracking-widest">
            About Our Platform
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">
            What is FDA-SafeTrack?
          </h2>

          <p className="mt-5 text-gray-600 leading-relaxed text-lg">
            FDA-SafeTrack is a digital food safety compliance
            and risk monitoring platform designed to support
            regulatory authorities in protecting public health
            through efficient monitoring, intelligent risk
            assessment and improved inspection management.
          </p>

        </div>

        {/* About Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">

          {aboutCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-background border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >

                <div className={`inline-flex p-4 rounded-xl ${card.color}`}>
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-primary mt-6">
                  {card.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mt-4">
                  {card.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}