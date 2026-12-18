import {
  Building2,
  MessageSquareWarning,
  BrainCircuit,
  ClipboardCheck,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Establishment Management",
    description:
      "Maintain centralized records of food establishments, registration details, licenses and inspection history.",
    icon: Building2,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Complaint Management",
    description:
      "Enable citizens to report food safety concerns and help officers manage and track complaint resolution.",
    icon: MessageSquareWarning,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "AI-Based Risk Assessment",
    description:
      "Analyze available complaint and inspection data to identify potential risks and support inspection prioritization.",
    icon: BrainCircuit,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Inspection Management",
    description:
      "Schedule inspections, record findings, maintain inspection history and monitor inspection progress.",
    icon: ClipboardCheck,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Compliance Tracking",
    description:
      "Monitor food safety violations, compliance status and corrective actions through centralized records.",
    icon: ShieldCheck,
    color: "bg-teal-50 text-teal-600",
  },
  {
    title: "Analytics & Reports",
    description:
      "Visualize food safety trends, risk levels and inspection outcomes through interactive dashboards and reports.",
    icon: BarChart3,
    color: "bg-indigo-50 text-indigo-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-background py-20">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="text-secondary font-semibold text-sm uppercase tracking-widest">
            Platform Capabilities
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">
            Key Features of FDA-SafeTrack
          </h2>

          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            An integrated approach to food safety monitoring,
            risk assessment and regulatory compliance management.
          </p>

        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-secondary/30 transition-all duration-300"
              >

                {/* Feature Icon */}
                <div
                  className={`inline-flex p-4 rounded-xl ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={30} />
                </div>

                {/* Feature Title */}
                <h3 className="mt-6 text-xl font-bold text-primary">
                  {feature.title}
                </h3>

                {/* Feature Description */}
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}