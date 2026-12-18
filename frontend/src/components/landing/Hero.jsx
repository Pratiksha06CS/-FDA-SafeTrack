import {
  ShieldCheck,
  ArrowRight,
  ClipboardCheck,
  Building2,
  AlertTriangle,
  Activity,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    title: "Establishment Monitoring",
    description: "Centralized food business records",
    icon: Building2,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Risk Assessment",
    description: "AI-assisted risk identification",
    icon: AlertTriangle,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Inspection Management",
    description: "Smarter inspection prioritization",
    icon: ClipboardCheck,
    color: "bg-green-50 text-green-600",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50"
    >
     <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
        <div className="text-left">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <ShieldCheck size={18} />
              Smart Food Safety Management
            </div>

           <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-primary leading-tight tracking-tight">
              Smarter Food Safety.
              <span className="block text-secondary">
                Safer Communities.
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
              FDA-SafeTrack is a centralized food safety compliance
              and risk monitoring platform designed to streamline
              establishment management, public complaints,
              AI-assisted risk assessment and food safety inspections.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              <a
                href="/login"
                className="inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
              >
                Get Started
                <ArrowRight size={20} />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-2 border border-primary text-primary px-7 py-3.5 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
              >
                Explore Features
              </a>

            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-5 mt-9 text-sm text-gray-600">

              {[
                "AI-Assisted Monitoring",
                "Digital Inspections",
                "Compliance Tracking",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="text-secondary"
                  />
                  {item}
                </div>
              ))}

            </div>
          </div>

          {/* Right Dashboard Preview */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8">

            <div className="flex items-center justify-between mb-6">

              <div>
                <h2 className="text-xl font-bold text-primary">
                  Food Safety Overview
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Platform capabilities
                </p>
              </div>

              <div className="bg-green-100 p-3 rounded-xl">
                <Activity
                  size={24}
                  className="text-secondary"
                />
              </div>

            </div>

            <div className="space-y-4">

              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className={`p-3 rounded-xl ${feature.color}`}>
                      <Icon size={25} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-primary">
                        {feature.title}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            <div className="mt-6 bg-primary rounded-xl p-5 text-white">

              <div className="flex items-center gap-3">
                <ShieldCheck size={30} />

                <div>
                  <h3 className="font-semibold">
                    Building a Safer Food Ecosystem
                  </h3>

                  <p className="text-sm text-blue-100 mt-1">
                    Monitor. Assess. Inspect. Improve.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}