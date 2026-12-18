import { useState } from "react";
import { ShieldCheck, Menu, X, LogIn } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo and Brand */}
          <a href="#home" className="flex items-center gap-3">
            <div className="bg-primary p-2.5 rounded-xl">
              <ShieldCheck size={28} className="text-white" />
            </div>

            <div>
              <div className="text-xl font-bold text-primary leading-tight">
               FDA-<span className="text-secondary">SafeTrack</span>
                </div>

              <p className="text-[10px] text-gray-500 leading-tight mt-1">
                Food Safety Management System
                </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-secondary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Login Button */}
          <a
            href="/login"
            className="hidden lg:flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors"
          >
            <LogIn size={18} />
            Login
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-primary p-2"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col gap-4">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-600 font-medium hover:text-secondary"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/login"
                className="flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-lg"
              >
                <LogIn size={18} />
                Login
              </a>

            </div>
          </div>
        )}
      </nav>
    </header>
  );
}