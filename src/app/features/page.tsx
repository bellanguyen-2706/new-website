import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  Shield,
  Zap,
  TrendingUp,
  Lock,
  LineChart,
  PieChart,
  FileText,
  Users,
  Globe,
  Database,
  Layers,
  RefreshCw,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features | CQ - Intelligent Asset Management Platform",
  description:
    "Explore CQ's comprehensive suite of asset management tools including portfolio analytics, compliance monitoring, intelligent automation, and more.",
};

const heroFeatures = [
  "Real-time Analytics",
  "Regulatory Compliance",
  "Enterprise Security",
  "24/7 Support",
];

const mainFeatures = [
  {
    icon: BarChart3,
    title: "Portfolio Analytics",
    subtitle: "Comprehensive Insights",
    description:
      "Gain deep visibility into your portfolio with real-time performance tracking, risk analytics, and attribution analysis across all asset classes.",
    capabilities: [
      "Multi-asset class support (equities, fixed income, alternatives)",
      "Real-time P&L and NAV calculations",
      "Risk metrics (VaR, Sharpe, Beta, Alpha)",
      "Performance attribution and benchmarking",
      "Custom dashboard builder",
    ],
    visual: "analytics",
  },
  {
    icon: Shield,
    title: "Regulatory Compliance",
    subtitle: "Stay Ahead of Regulations",
    description:
      "Automated compliance monitoring that keeps you ahead of SEC, FINRA, and global regulatory requirements with proactive alerts and audit trails.",
    capabilities: [
      "Pre-trade and post-trade compliance checks",
      "Automated regulatory reporting (Form PF, Form ADV)",
      "Real-time breach notifications",
      "Audit trail and documentation",
      "Customizable rule engine",
    ],
    visual: "compliance",
  },
  {
    icon: Zap,
    title: "Intelligent Automation",
    subtitle: "Eliminate Manual Work",
    description:
      "AI-powered workflow automation that reduces operational overhead by 80% while maintaining complete audit trails and exception handling.",
    capabilities: [
      "Trade reconciliation automation",
      "Corporate actions processing",
      "Fee calculation and billing",
      "Exception management workflows",
      "API integrations with 200+ providers",
    ],
    visual: "automation",
  },
  {
    icon: TrendingUp,
    title: "Market Intelligence",
    subtitle: "Data-Driven Decisions",
    description:
      "Access proprietary market data feeds, predictive analytics, and AI-driven insights to inform investment decisions in real-time.",
    capabilities: [
      "Real-time market data integration",
      "News sentiment analysis",
      "Earnings estimates and revisions",
      "Sector rotation signals",
      "Custom alert configurations",
    ],
    visual: "market",
  },
];

const additionalFeatures = [
  {
    icon: FileText,
    title: "Client Reporting",
    description:
      "Generate professional, client-ready reports with customizable templates and white-label options.",
  },
  {
    icon: Users,
    title: "Investor Portal",
    description:
      "Secure, branded portal for investors to access statements, documents, and performance data.",
  },
  {
    icon: Globe,
    title: "Multi-Currency",
    description:
      "Full support for global portfolios with real-time FX rates and currency hedging analytics.",
  },
  {
    icon: Database,
    title: "Data Management",
    description:
      "Centralized data warehouse with reconciliation, cleansing, and validation workflows.",
  },
  {
    icon: Layers,
    title: "Order Management",
    description:
      "End-to-end order management with execution optimization and trade allocation.",
  },
  {
    icon: RefreshCw,
    title: "Rebalancing",
    description:
      "Automated portfolio rebalancing with drift monitoring and tax-loss harvesting.",
  },
];

const integrations = [
  "Bloomberg",
  "Reuters",
  "Factset",
  "Morningstar",
  "S&P Capital IQ",
  "Custodians",
  "Prime Brokers",
  "Fund Admins",
];

export default function FeaturesPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 gradient-radial-navy" />
        <div className="absolute inset-0 gradient-radial-gold" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6 opacity-0 animate-fade-in-up">
              <div className="accent-dot" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                Platform Features
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F8FAFC] leading-[1.15] mb-6 opacity-0 animate-fade-in-up delay-100">
              Built for the
              <span className="text-gradient-gold block mt-2">
                Modern Asset Manager
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-[#94A3B8] leading-relaxed mb-8 opacity-0 animate-fade-in-up delay-200">
              A comprehensive platform that combines powerful analytics,
              regulatory compliance, and intelligent automation to transform how
              you manage assets.
            </p>

            <div className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up delay-300">
              {heroFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded border border-white/10"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
                  <span className="text-sm text-[#CBD5E1]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="relative py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24 lg:space-y-32">
            {mainFeatures.map((feature, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded bg-[#C9A962]/10 flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-[#C9A962]" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A962]">
                      {feature.subtitle}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl lg:text-4xl font-light text-[#F8FAFC] mb-4">
                    {feature.title}
                  </h2>

                  <p className="text-[#94A3B8] text-lg leading-relaxed mb-8">
                    {feature.description}
                  </p>

                  <ul className="space-y-3">
                    {feature.capabilities.map((capability, capIndex) => (
                      <li key={capIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#14B8A6] shrink-0 mt-0.5" />
                        <span className="text-[#CBD5E1]">{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-br from-[#C9A962]/10 via-transparent to-[#2A4A72]/10 rounded-lg blur-2xl" />

                    <div className="relative glass-card rounded-lg p-6 lg:p-8">
                      {feature.visual === "analytics" && (
                        <AnalyticsVisual />
                      )}
                      {feature.visual === "compliance" && (
                        <ComplianceVisual />
                      )}
                      {feature.visual === "automation" && (
                        <AutomationVisual />
                      )}
                      {feature.visual === "market" && (
                        <MarketVisual />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="relative py-24 lg:py-32 bg-[#030712]">
        <div className="absolute inset-0 bg-grid-pattern-fine" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="accent-line" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                And Much More
              </span>
              <div className="accent-line" />
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-[#F8FAFC]">
              Complete Feature Suite
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div
                key={index}
                className="group card-gradient-border p-6 hover-lift"
              >
                <div className="w-12 h-12 rounded bg-[#C9A962]/10 flex items-center justify-center mb-4 group-hover:bg-[#C9A962]/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-[#C9A962]" />
                </div>
                <h3 className="font-serif text-xl text-[#F8FAFC] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="relative py-24 lg:py-32">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 gradient-radial-gold opacity-30" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="accent-dot" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                Seamless Connectivity
              </span>
              <div className="accent-dot" />
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-[#F8FAFC] mb-4">
              200+ Integrations
            </h2>
            <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
              Connect with your existing infrastructure through our extensive
              library of pre-built integrations and open APIs.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded text-[#CBD5E1] hover:border-[#C9A962]/30 hover:bg-[#C9A962]/5 transition-all"
              >
                {integration}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-[#0F2340] via-[#0A1628] to-[#030712]">
        <div className="absolute inset-0 bg-grid-pattern" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-5xl font-light text-[#F8FAFC] mb-6">
            See CQ in Action
          </h2>
          <p className="text-lg text-[#94A3B8] mb-10 max-w-2xl mx-auto">
            Schedule a personalized demo to see how CQ can transform your asset
            management operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Request Demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link href="/blog" className="btn-secondary">
              Read Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// Visual Components
function AnalyticsVisual() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-[#64748B] uppercase tracking-wider">
            Total AUM
          </p>
          <p className="font-serif text-2xl text-[#F8FAFC]">$1.2B</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#14B8A6]/10 rounded">
          <TrendingUp className="w-4 h-4 text-[#14B8A6]" />
          <span className="text-sm font-medium text-[#14B8A6]">+8.3%</span>
        </div>
      </div>

      <div className="h-32 relative">
        <svg viewBox="0 0 300 80" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="analyticsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C9A962" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#C9A962" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,60 Q30,50 60,55 T120,40 T180,35 T240,25 T300,15 L300,80 L0,80 Z"
            fill="url(#analyticsGrad)"
          />
          <path
            d="M0,60 Q30,50 60,55 T120,40 T180,35 T240,25 T300,15"
            fill="none"
            stroke="#C9A962"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Alpha", value: "2.4%" },
          { label: "Beta", value: "0.92" },
          { label: "Sharpe", value: "1.8" },
          { label: "VaR", value: "3.2%" },
        ].map((metric, i) => (
          <div key={i} className="text-center p-2 bg-white/5 rounded">
            <p className="text-lg font-semibold text-[#F8FAFC]">{metric.value}</p>
            <p className="text-xs text-[#64748B]">{metric.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComplianceVisual() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-4 bg-white/5 rounded">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#14B8A6]/20 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#F8FAFC]">SEC Rule 206(4)-7</p>
            <p className="text-xs text-[#64748B]">Last checked: Just now</p>
          </div>
        </div>
        <span className="text-xs font-medium text-[#14B8A6] bg-[#14B8A6]/10 px-2 py-1 rounded">
          Compliant
        </span>
      </div>

      <div className="flex items-center justify-between p-4 bg-white/5 rounded">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#14B8A6]/20 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#F8FAFC]">FINRA Rule 4512</p>
            <p className="text-xs text-[#64748B]">Last checked: 2 min ago</p>
          </div>
        </div>
        <span className="text-xs font-medium text-[#14B8A6] bg-[#14B8A6]/10 px-2 py-1 rounded">
          Compliant
        </span>
      </div>

      <div className="flex items-center justify-between p-4 bg-white/5 rounded">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#C9A962]/20 flex items-center justify-center">
            <RefreshCw className="w-5 h-5 text-[#C9A962]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#F8FAFC]">Form ADV Review</p>
            <p className="text-xs text-[#64748B]">Due in 14 days</p>
          </div>
        </div>
        <span className="text-xs font-medium text-[#C9A962] bg-[#C9A962]/10 px-2 py-1 rounded">
          Pending
        </span>
      </div>

      <div className="pt-4 border-t border-white/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#64748B]">Overall Compliance Score</span>
          <span className="font-semibold text-[#14B8A6]">98.5%</span>
        </div>
      </div>
    </div>
  );
}

function AutomationVisual() {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <p className="text-xs text-[#64748B] uppercase tracking-wider mb-2">
          Today&apos;s Automation
        </p>
        <p className="font-serif text-3xl text-[#F8FAFC]">2,847</p>
        <p className="text-sm text-[#94A3B8]">Tasks Completed</p>
      </div>

      <div className="space-y-3">
        {[
          { task: "Trade Reconciliation", count: "1,204", status: "completed" },
          { task: "Corporate Actions", count: "312", status: "completed" },
          { task: "Fee Calculations", count: "891", status: "completed" },
          { task: "Data Validation", count: "440", status: "running" },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded">
            <div className="flex items-center gap-3">
              {item.status === "completed" ? (
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6]" />
              ) : (
                <RefreshCw className="w-4 h-4 text-[#C9A962] animate-spin" />
              )}
              <span className="text-sm text-[#CBD5E1]">{item.task}</span>
            </div>
            <span className="text-sm font-medium text-[#94A3B8]">{item.count}</span>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-white/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#64748B]">Time Saved Today</span>
          <span className="font-semibold text-[#C9A962]">47 hours</span>
        </div>
      </div>
    </div>
  );
}

function MarketVisual() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {[
          { symbol: "SPY", change: "+0.82%", positive: true },
          { symbol: "QQQ", change: "+1.24%", positive: true },
          { symbol: "IWM", change: "-0.31%", positive: false },
          { symbol: "VIX", change: "-2.14%", positive: false },
        ].map((item, i) => (
          <div key={i} className="p-3 bg-white/5 rounded">
            <p className="text-sm font-medium text-[#F8FAFC]">{item.symbol}</p>
            <p
              className={`text-lg font-semibold ${
                item.positive ? "text-[#14B8A6]" : "text-red-400"
              }`}
            >
              {item.change}
            </p>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white/5 rounded">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
          <span className="text-xs text-[#64748B] uppercase tracking-wider">
            Live Alert
          </span>
        </div>
        <p className="text-sm text-[#CBD5E1]">
          AAPL approaching 52-week high. Current: $198.42 (+2.1%)
        </p>
      </div>

      <div className="p-4 bg-[#C9A962]/10 border border-[#C9A962]/20 rounded">
        <p className="text-xs text-[#C9A962] uppercase tracking-wider mb-1">
          Sector Signal
        </p>
        <p className="text-sm text-[#F8FAFC]">
          Technology sector showing bullish momentum. Consider overweight position.
        </p>
      </div>
    </div>
  );
}
