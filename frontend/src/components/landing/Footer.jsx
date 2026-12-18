import { ShieldCheck, Code2, ArrowUp } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Features", href: "#features" },
  { name: "Contact", href: "#contact" },
];

const platformFeatures = [
  "Establishment Management",
  "Complaint Management",
  "AI Risk Assessment",
  "Inspection Management",
  "Compliance Tracking",
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-14 pb-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <a href="#home" className="flex items-center gap-3">

              <div className="bg-white/10 p-3 rounded-xl">
                <ShieldCheck size={28} />
              </div>

              <div className="text-xl font-bold">
                FDA-<span className="text-green-400">SafeTrack</span>
              </div>

            </a>

            <p className="mt-5 text-blue-100 text-sm leading-relaxed">
              A digital food safety compliance and risk monitoring
              platform designed to support smarter inspections,
              improved compliance and safer communities.
            </p>

            <a
              href="https://github.com/Pratiksha06CS/-FDA-SafeTrack"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FDA-SafeTrack GitHub repository"
              className="inline-flex mt-5 bg-white/10 p-3 rounded-lg hover:bg-secondary transition-colors"
            >
              <Code2 size={21} />
            </a>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-blue-100 text-sm hover:text-green-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Platform Features */}
          <div>

            <h3 className="text-lg font-semibold mb-5">
              Platform Features
            </h3>

            <ul className="space-y-3">

              {platformFeatures.map((feature) => (
                <li key={feature} className="text-blue-100 text-sm">
                  {feature}
                </li>
              ))}

            </ul>

          </div>

          {/* Project Information */}
          <div>

            <h3 className="text-lg font-semibold mb-5">
              About the Project
            </h3>

            <p className="text-blue-100 text-sm leading-relaxed">
              FDA-SafeTrack is an academic project focused on
              applying modern technology to food safety monitoring
              and regulatory compliance.
            </p>

            <p className="mt-4 text-sm text-green-400 font-medium">
              Monitor. Assess. Inspect. Improve.
            </p>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-sm text-blue-100 text-center">
            © {new Date().getFullYear()} FDA-SafeTrack.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-sm text-blue-100 hover:text-green-400 transition-colors"
          >
            Back to Top
            <ArrowUp size={18} />
          </a>

        </div>

        <p className="mt-4 text-xs text-blue-200 text-center">
          Academic project — Not an official government portal.
        </p>

      </div>

    </footer>
  );
}