import Link from "next/link";
import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Building2,
  MessageSquare,
  Users,
  Calendar,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | CQ - Get in Touch",
  description:
    "Contact the CQ team to schedule a demo, request more information, or discuss how we can help transform your asset management operations.",
};

const contactMethods = [
  {
    icon: MessageSquare,
    title: "Request a Demo",
    description: "See CQ in action with a personalized walkthrough",
    action: "Schedule Now",
    primary: true,
  },
  {
    icon: Users,
    title: "Talk to Sales",
    description: "Discuss pricing and enterprise solutions",
    action: "Contact Sales",
    primary: false,
  },
  {
    icon: Building2,
    title: "Partner With Us",
    description: "Explore integration and partnership opportunities",
    action: "Learn More",
    primary: false,
  },
];

const offices = [
  {
    city: "New York",
    address: "One World Trade Center, Floor 85",
    addressLine2: "New York, NY 10007",
    phone: "+1 (212) 555-0100",
    email: "ny@capq.ai",
    timezone: "EST",
  },
  {
    city: "San Francisco",
    address: "555 California Street, Suite 4100",
    addressLine2: "San Francisco, CA 94104",
    phone: "+1 (415) 555-0100",
    email: "sf@capq.ai",
    timezone: "PST",
  },
  {
    city: "London",
    address: "22 Bishopsgate, Level 40",
    addressLine2: "London EC2N 4BQ, UK",
    phone: "+44 20 7946 0958",
    email: "london@capq.ai",
    timezone: "GMT",
  },
];

const faqItems = [
  {
    question: "What types of firms does CQ serve?",
    answer:
      "CQ serves institutional asset managers, hedge funds, family offices, and wealth managers with $100M+ in AUM. Our platform is designed for firms that require enterprise-grade security, compliance, and scalability.",
  },
  {
    question: "How long does implementation typically take?",
    answer:
      "Most implementations are completed within 4-8 weeks, depending on the complexity of your existing systems and data migration requirements. Our dedicated implementation team guides you through every step.",
  },
  {
    question: "Is CQ compliant with SEC and FINRA regulations?",
    answer:
      "Yes, CQ is designed with compliance at its core. We maintain SOC 2 Type II certification, support Form PF and Form ADV reporting, and provide comprehensive audit trails for regulatory examinations.",
  },
  {
    question: "Can CQ integrate with my existing systems?",
    answer:
      "Absolutely. CQ offers pre-built integrations with 200+ data providers, custodians, and third-party systems. Our open API allows for custom integrations with your proprietary tools.",
  },
];

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 gradient-radial-navy" />
        <div className="absolute inset-0 gradient-radial-gold" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 mb-6 opacity-0 animate-fade-in-up">
                <div className="accent-dot" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                  Get in Touch
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F8FAFC] leading-[1.15] mb-6 opacity-0 animate-fade-in-up delay-100">
                Let&apos;s Transform Your
                <span className="text-gradient-gold block mt-2">
                  Asset Management
                </span>
              </h1>

              <p className="text-lg text-[#94A3B8] leading-relaxed mb-10 opacity-0 animate-fade-in-up delay-200">
                Whether you&apos;re looking to streamline operations, enhance compliance,
                or gain deeper portfolio insights, our team is here to help you
                achieve your goals.
              </p>

              {/* Contact Methods */}
              <div className="space-y-4 opacity-0 animate-fade-in-up delay-300">
                {contactMethods.map((method, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-4 p-4 rounded-lg transition-all hover-lift ${
                      method.primary
                        ? "bg-[#C9A962]/10 border border-[#C9A962]/20"
                        : "bg-white/5 border border-white/5"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded flex items-center justify-center ${
                        method.primary
                          ? "bg-[#C9A962]/20"
                          : "bg-white/5"
                      }`}
                    >
                      <method.icon
                        className={`w-6 h-6 ${
                          method.primary ? "text-[#C9A962]" : "text-[#94A3B8]"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-[#F8FAFC]">{method.title}</p>
                      <p className="text-sm text-[#64748B]">
                        {method.description}
                      </p>
                    </div>
                    <button
                      className={`text-sm font-medium ${
                        method.primary
                          ? "text-[#C9A962]"
                          : "text-[#94A3B8] hover:text-[#F8FAFC]"
                      } transition-colors`}
                    >
                      {method.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="opacity-0 animate-fade-in delay-400">
              <div className="glass-card rounded-lg p-8 lg:p-10">
                <h2 className="font-serif text-2xl text-[#F8FAFC] mb-2">
                  Request a Demo
                </h2>
                <p className="text-sm text-[#64748B] mb-8">
                  Fill out the form below and we&apos;ll be in touch within 24 hours.
                </p>

                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#94A3B8] uppercase tracking-wider mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="John"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#94A3B8] uppercase tracking-wider mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="Smith"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#94A3B8] uppercase tracking-wider mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      className="input-field"
                      placeholder="john@company.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#94A3B8] uppercase tracking-wider mb-2">
                      Company *
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Acme Capital"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#94A3B8] uppercase tracking-wider mb-2">
                      Job Title
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Chief Investment Officer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#94A3B8] uppercase tracking-wider mb-2">
                      Assets Under Management
                    </label>
                    <select className="input-field appearance-none cursor-pointer">
                      <option value="">Select range</option>
                      <option value="100m-500m">$100M - $500M</option>
                      <option value="500m-1b">$500M - $1B</option>
                      <option value="1b-5b">$1B - $5B</option>
                      <option value="5b-10b">$5B - $10B</option>
                      <option value="10b+">$10B+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#94A3B8] uppercase tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      className="input-field min-h-[120px] resize-none"
                      placeholder="Tell us about your needs..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    Submit Request
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>

                  <p className="text-xs text-[#64748B] text-center">
                    By submitting this form, you agree to our{" "}
                    <Link href="#" className="text-[#C9A962] hover:underline">
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="text-[#C9A962] hover:underline">
                      Terms of Service
                    </Link>
                    .
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="relative py-12 border-y border-white/5 bg-[#030712]/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" />
              <span className="text-sm text-[#94A3B8]">Response within 24 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" />
              <span className="text-sm text-[#94A3B8]">No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" />
              <span className="text-sm text-[#94A3B8]">Personalized demo</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" />
              <span className="text-sm text-[#94A3B8]">Enterprise-grade security</span>
            </div>
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-grid-pattern-fine" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="accent-line" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                Global Presence
              </span>
              <div className="accent-line" />
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-[#F8FAFC] mb-4">
              Our Offices
            </h2>
            <p className="text-[#94A3B8] max-w-xl mx-auto">
              With teams across three continents, we provide localized support for
              financial institutions worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {offices.map((office, index) => (
              <div
                key={index}
                className="card-gradient-border p-6 lg:p-8 hover-lift"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded bg-[#C9A962]/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#C9A962]" />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-[#F8FAFC]">
                      {office.city}
                    </p>
                    <p className="text-xs text-[#64748B] uppercase tracking-wider">
                      {office.timezone}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-[#64748B] mt-1 shrink-0" />
                    <div className="text-sm text-[#94A3B8]">
                      <p>{office.address}</p>
                      <p>{office.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#64748B]" />
                    <a
                      href={`tel:${office.phone}`}
                      className="text-sm text-[#94A3B8] hover:text-[#C9A962] transition-colors"
                    >
                      {office.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#64748B]" />
                    <a
                      href={`mailto:${office.email}`}
                      className="text-sm text-[#94A3B8] hover:text-[#C9A962] transition-colors"
                    >
                      {office.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-20 lg:py-28 bg-[#030712]">
        <div className="absolute inset-0 bg-grid-pattern-fine" />

        <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="accent-dot" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                FAQ
              </span>
              <div className="accent-dot" />
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-[#F8FAFC]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <details
                key={index}
                className="group glass-card rounded-lg overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="font-medium text-[#F8FAFC] pr-4">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded bg-white/5 flex items-center justify-center shrink-0 group-open:bg-[#C9A962]/20 transition-colors">
                    <ArrowRight className="w-4 h-4 text-[#64748B] group-open:text-[#C9A962] group-open:rotate-90 transition-all" />
                  </span>
                </summary>
                <div className="px-6 pb-6">
                  <p className="text-[#94A3B8] leading-relaxed">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-[#64748B] mb-4">Still have questions?</p>
            <a
              href="mailto:support@capq.ai"
              className="inline-flex items-center gap-2 text-[#C9A962] hover:text-[#D4BC7E] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">support@capq.ai</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F2340] via-[#0A1628] to-[#030712]" />
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A962]/10 rounded-full blur-3xl" />

        <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <Calendar className="w-6 h-6 text-[#C9A962]" />
            <span className="text-sm font-medium text-[#94A3B8]">
              Average demo scheduled within 24 hours
            </span>
          </div>

          <h2 className="font-serif text-3xl lg:text-5xl font-light text-[#F8FAFC] mb-6">
            Ready to See CQ in Action?
          </h2>

          <p className="text-lg text-[#94A3B8] mb-10 max-w-xl mx-auto">
            Join 500+ institutional clients who trust CQ to power their asset
            management operations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="btn-primary">
              Schedule Your Demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
            <Link href="/features" className="btn-secondary">
              Explore Features
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
