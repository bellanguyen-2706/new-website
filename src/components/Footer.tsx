import Link from "next/link";
import { Linkedin, Twitter, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

const footerLinks = {
  product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "#" },
    { label: "Security", href: "#" },
    { label: "Integrations", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Status", href: "#" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Compliance", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-[#030712] border-t border-white/5">
      {/* Decorative gradient */}
      <div className="absolute inset-0 gradient-radial-gold pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-3 lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-[#C9A962] to-[#B08D3E] rounded flex items-center justify-center">
                  <span className="font-serif text-xl font-bold text-[#030712]">
                    CQ
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-semibold text-[#F8FAFC] tracking-tight">
                    CapQ
                  </span>
                  <span className="text-[#C9A962] font-serif text-2xl">.ai</span>
                </div>
              </Link>
              <p className="text-[#94A3B8] text-sm leading-relaxed max-w-xs mb-8">
                Transforming asset management with intelligent automation. Trusted by leading financial institutions across the United States.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a
                  href="mailto:contact@capq.ai"
                  className="flex items-center gap-3 text-sm text-[#94A3B8] hover:text-[#C9A962] transition-colors group"
                >
                  <Mail className="w-4 h-4" />
                  <span>contact@capq.ai</span>
                </a>
                <div className="flex items-center gap-3 text-sm text-[#94A3B8]">
                  <MapPin className="w-4 h-4" />
                  <span>New York, NY</span>
                </div>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
                Product
              </h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
                Resources
              </h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
                Legal
              </h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#64748B]">
              © {new Date().getFullYear()} CapQ Technologies Inc. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="p-2 text-[#64748B] hover:text-[#C9A962] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 text-[#64748B] hover:text-[#C9A962] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Compliance badges */}
        <div className="py-6 border-t border-white/5">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                <span className="text-[10px] font-bold">SOC</span>
              </div>
              <span>SOC 2 Type II</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                <span className="text-[10px] font-bold">ISO</span>
              </div>
              <span>ISO 27001</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                <span className="text-[10px] font-bold">SEC</span>
              </div>
              <span>SEC Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                <span className="text-[10px] font-bold">FINRA</span>
              </div>
              <span>FINRA Registered</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
