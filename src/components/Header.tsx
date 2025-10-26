import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { Menu, X, Globe, Send, ChevronDown } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Staking", href: "#staking" },
    { label: "About", href: "/about" },
    { label: "How To Buy", href: "#how-to-buy" },
    { label: "Tokenomics", href: "#tokenomics" },
    { label: "FAQs", href: "#faqs" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-yellow-900">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* left: avatar/title */}
          <div className="flex items-center gap-3">
            <img
              src={"https://btcbulltoken.com/assets/images/svg-icons/logo.png"}
              alt="BTC Bull Token"
              className="h-12 w-12 rounded-full border-2 border-yellow-400 p-0.5 bg-black/60 ml-3"
            />
          </div>

          {/* center: nav pills (centered via flex) */}
          <div className="flex-1 flex justify-center">
            <nav className="hidden sm:flex items-center gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-5 py-2 rounded-full text-sm font-semibold text-yellow-100 border-2 border-yellow-500 bg-black/30 hover:bg-yellow-500/10 transition"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* right: actions */}
          <div className="flex items-center gap-3">
            <a
              href="#whitepaper"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold text-yellow-200 border-2 border-yellow-500 bg-transparent hover:bg-yellow-500/10 transition"
            >
              Whitepaper
            </a>

            <a
              href="#buy"
              className="inline-flex items-center px-5 py-2 rounded-full text-sm font-bold text-black bg-yellow-400 border-2 border-yellow-400 hover:brightness-95 transition shadow-sm"
            >
              Buy Now
            </a>

            <button className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm border border-yellow-700 text-yellow-100 bg-black/30">
              <Globe size={16} />
              <span className="text-xs">EN</span>
              <ChevronDown size={12} />
            </button>

            <a
              href="#telegram"
              className="hidden sm:inline-flex items-center justify-center h-9 w-9 rounded-full bg-yellow-500/10 border border-yellow-700 text-yellow-200"
              aria-label="telegram"
            >
              <Send size={16} />
            </a>

            <a
              href="#x"
              className="hidden sm:inline-flex items-center justify-center h-9 w-9 rounded-full bg-yellow-500/10 border border-yellow-700 text-yellow-200"
              aria-label="x"
            >
              <X size={16} />
            </a>

            {/* Mobile Menu Button */}
            <button
              className="sm:hidden text-yellow-100"
              aria-label="Toggle mobile menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="sm:hidden mt-4 pb-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-md text-sm font-semibold text-yellow-100 bg-black/40 border border-yellow-700"
              >
                {link.label}
              </a>
            ))}
            <a href="#whitepaper" className="px-4 py-2 rounded-md text-sm font-semibold text-yellow-100 border border-yellow-700">
              Whitepaper
            </a>
            <a href="#buy" className="px-4 py-2 mt-2 rounded-md text-sm font-bold text-black bg-yellow-400 text-center">
              Buy Now
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
