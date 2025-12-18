import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Shield,
  Zap,
  TrendingUp,
  Lock,
  LineChart,
  PieChart,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const stats = [
  { value: "$2.4T", label: "Assets Under Management", suffix: "+" },
  { value: "500", label: "Institutional Clients", suffix: "+" },
  { value: "99.99", label: "Uptime Guarantee", suffix: "%" },
  { value: "45", label: "Faster Processing", suffix: "%" },
];

const features = [
  {
    icon: BarChart3,
    title: "Portfolio Analytics",
    description:
      "Real-time portfolio monitoring with advanced risk analytics and performance attribution across all asset classes.",
  },
  {
    icon: Shield,
    title: "Regulatory Compliance",
    description:
      "Automated compliance monitoring for SEC, FINRA, and global regulatory requirements with real-time alerts.",
  },
  {
    icon: Zap,
    title: "Intelligent Automation",
    description:
      "AI-powered workflow automation that reduces manual processes by 80% while maintaining audit trails.",
  },
  {
    icon: TrendingUp,
    title: "Market Intelligence",
    description:
      "Proprietary market data feeds and predictive analytics to inform investment decisions in real-time.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "Bank-grade encryption, SOC 2 Type II certified, with multi-factor authentication and role-based access.",
  },
  {
    icon: LineChart,
    title: "Custom Reporting",
    description:
      "Generate client-ready reports with customizable templates, automated scheduling, and white-label options.",
  },
];

const trustedBy = [
  "Goldman Sachs",
  "Morgan Stanley",
  "BlackRock",
  "Fidelity",
  "Vanguard",
  "State Street",
];

const testimonials = [
  {
    quote:
      "CQ transformed how we manage our institutional portfolios. The automation capabilities alone saved us thousands of hours annually.",
    author: "Sarah Chen",
    role: "CIO, Meridian Capital",
    company: "Meridian Capital",
  },
  {
    quote:
      "The compliance monitoring features give us peace of mind. We've reduced regulatory risk while improving operational efficiency.",
    author: "Michael Torres",
    role: "Head of Operations",
    company: "Apex Investments",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 gradient-radial-navy" />
        <div className="absolute inset-0 gradient-radial-gold" />

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#C9A962]/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#2A4A72]/20 rounded-full blur-3xl animate-float delay-300" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 opacity-0 animate-fade-in-up">
                <div className="accent-dot" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                  Intelligent Asset Management
                </span>
              </div>

              {/* Headline */}
              <h1 className="opacity-0 animate-fade-in-up delay-100">
                <span className="block font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#F8FAFC] leading-[1.1] tracking-tight">
                  The Future of
                </span>
                <span className="block font-serif text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight text-gradient-gold mt-2">
                  Asset Management
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg lg:text-xl text-[#94A3B8] max-w-xl leading-relaxed opacity-0 animate-fade-in-up delay-200">
                Empowering financial institutions with intelligent automation,
                real-time analytics, and enterprise-grade security. Transform
                how you manage assets.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up delay-300">
                <Link href="/contact" className="btn-primary">
                  Request Demo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link href="/features" className="btn-secondary">
                  Explore Features
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-8 border-t border-white/10 opacity-0 animate-fade-in-up delay-400">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
                    <span className="text-sm text-[#94A3B8]">SOC 2 Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
                    <span className="text-sm text-[#94A3B8]">SEC Compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
                    <span className="text-sm text-[#94A3B8]">Bank-Grade Security</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative lg:pl-8 opacity-0 animate-fade-in delay-500">
              {/* Main Card */}
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-[#C9A962]/20 via-transparent to-[#2A4A72]/20 rounded-lg blur-2xl" />

                {/* Dashboard Preview */}
                <div className="relative glass-card rounded-lg p-6 lg:p-8">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-xs text-[#64748B] uppercase tracking-wider mb-1">
                        Portfolio Overview
                      </p>
                      <p className="font-serif text-3xl font-light text-[#F8FAFC]">
                        $847.2M
                      </p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#14B8A6]/10 rounded">
                      <TrendingUp className="w-4 h-4 text-[#14B8A6]" />
                      <span className="text-sm font-medium text-[#14B8A6]">
                        +12.4%
                      </span>
                    </div>
                  </div>

                  {/* Chart Placeholder */}
                  <div className="h-40 mb-6 relative">
                    <svg
                      viewBox="0 0 400 120"
                      className="w-full h-full"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient
                          id="chartGradient"
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#C9A962" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#C9A962" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,100 Q50,80 100,85 T200,60 T300,40 T400,20 L400,120 L0,120 Z"
                        fill="url(#chartGradient)"
                      />
                      <path
                        d="M0,100 Q50,80 100,85 T200,60 T300,40 T400,20"
                        fill="none"
                        stroke="#C9A962"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>

                  {/* Mini Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Equities", value: "62%", color: "bg-[#C9A962]" },
                      { label: "Fixed Income", value: "28%", color: "bg-[#14B8A6]" },
                      { label: "Alternatives", value: "10%", color: "bg-[#3D6494]" },
                    ].map((item, index) => (
                      <div key={index} className="text-center">
                        <div
                          className={`w-full h-1 ${item.color} rounded-full mb-2`}
                        />
                        <p className="text-lg font-semibold text-[#F8FAFC]">
                          {item.value}
                        </p>
                        <p className="text-xs text-[#64748B]">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Cards */}
                <div className="absolute -right-4 -top-4 glass-card-light rounded p-3 animate-float delay-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-[#14B8A6]/20 flex items-center justify-center">
                      <Shield className="w-4 h-4 text-[#14B8A6]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#64748B]">Compliance</p>
                      <p className="text-sm font-semibold text-[#14B8A6]">
                        All Clear
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute -left-4 bottom-12 glass-card-light rounded p-3 animate-float delay-400">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-[#C9A962]/20 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-[#C9A962]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#64748B]">Processing</p>
                      <p className="text-sm font-semibold text-[#F8FAFC]">
                        Real-time
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 border-y border-white/5 bg-[#030712]/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <p className="stat-number text-4xl lg:text-5xl text-[#F8FAFC] mb-2">
                  {stat.value}
                  <span className="text-[#C9A962]">{stat.suffix}</span>
                </p>
                <p className="text-sm text-[#64748B] uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="relative py-16 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-xs text-[#64748B] uppercase tracking-[0.2em] mb-8">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {trustedBy.map((company, index) => (
              <div
                key={index}
                className="text-[#3D6494] font-serif text-xl lg:text-2xl font-light tracking-wide opacity-60 hover:opacity-100 transition-opacity"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 lg:py-32 bg-grid-pattern">
        <div className="absolute inset-0 gradient-radial-gold opacity-50" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-2xl mx-auto text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="accent-line" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                Platform Capabilities
              </span>
              <div className="accent-line" />
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-[#F8FAFC] mb-6">
              Enterprise-Grade Tools for
              <span className="text-gradient-gold block mt-2">Modern Finance</span>
            </h2>
            <p className="text-[#94A3B8] text-lg leading-relaxed">
              A comprehensive suite of tools designed for institutional asset
              managers who demand precision, security, and scalability.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group card-gradient-border p-6 lg:p-8 hover-lift"
              >
                <div className="w-12 h-12 rounded bg-[#C9A962]/10 flex items-center justify-center mb-6 group-hover:bg-[#C9A962]/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-[#C9A962]" />
                </div>
                <h3 className="font-serif text-xl text-[#F8FAFC] mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-[#C9A962] hover:text-[#D4BC7E] transition-colors group"
            >
              <span className="text-sm font-semibold uppercase tracking-wider">
                View All Features
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-24 lg:py-32 bg-[#030712]">
        <div className="absolute inset-0 bg-grid-pattern-fine" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="relative glass-card rounded-lg p-8 lg:p-10"
              >
                {/* Quote mark */}
                <div className="absolute top-8 left-8 text-6xl font-serif text-[#C9A962]/20">
                  &ldquo;
                </div>

                <blockquote className="relative z-10">
                  <p className="text-lg lg:text-xl text-[#CBD5E1] leading-relaxed mb-8 pl-8">
                    {testimonial.quote}
                  </p>
                  <footer className="flex items-center gap-4 pl-8">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A962] to-[#B08D3E] flex items-center justify-center">
                      <span className="font-serif text-lg font-semibold text-[#030712]">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-[#F8FAFC]">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-[#64748B]">
                        {testimonial.role}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F2340] via-[#0A1628] to-[#030712]" />
        <div className="absolute inset-0 bg-grid-pattern" />

        {/* Decorative gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A962]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#2A4A72]/20 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="accent-dot" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
              Get Started Today
            </span>
            <div className="accent-dot" />
          </div>

          <h2 className="font-serif text-4xl lg:text-6xl font-light text-[#F8FAFC] mb-6 leading-tight">
            Ready to Transform Your
            <span className="text-gradient-gold block mt-2">Asset Management?</span>
          </h2>

          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto mb-10 leading-relaxed">
            Join the leading financial institutions that trust CQ to power their
            operations. Schedule a personalized demo with our team.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Schedule a Demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link href="/features" className="btn-secondary">
              Learn More
            </Link>
          </div>

          {/* Trust note */}
          <p className="mt-8 text-xs text-[#64748B]">
            No credit card required • 14-day free trial • Enterprise-ready
          </p>
        </div>
      </section>
    </div>
  );
}
