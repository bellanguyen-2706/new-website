import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  Linkedin,
  Twitter,
  Link2,
  ChevronRight,
  Tag,
} from "lucide-react";

export const metadata: Metadata = {
  title: "The Future of Asset Management | CQ Blog",
  description:
    "Explore the transformative forces reshaping the asset management industry, from AI-driven analytics to regulatory evolution.",
};

// Sample blog post data (would be fetched from CMS in production)
const post = {
  title: "The Future of Asset Management: Trends Shaping 2025 and Beyond",
  excerpt:
    "Explore the transformative forces reshaping the asset management industry, from AI-driven analytics to regulatory evolution and the rise of alternative investments.",
  author: {
    name: "Alexandra Reid",
    role: "Chief Strategy Officer",
    avatar: "AR",
    bio: "Alexandra leads strategic initiatives at CQ, bringing 15+ years of experience in asset management and fintech innovation.",
  },
  category: "Industry Insights",
  readTime: "12 min read",
  publishedDate: "December 10, 2024",
  updatedDate: "December 12, 2024",
};

const relatedPosts = [
  {
    slug: "ai-portfolio-optimization",
    title: "How AI is Revolutionizing Portfolio Optimization",
    category: "Technology",
    readTime: "10 min read",
  },
  {
    slug: "sec-rule-changes-2024",
    title: "Navigating SEC Rule Changes: What Asset Managers Need to Know",
    category: "Compliance",
    readTime: "8 min read",
  },
  {
    slug: "esg-integration-best-practices",
    title: "ESG Integration: Best Practices for Institutional Investors",
    category: "Industry Insights",
    readTime: "9 min read",
  },
];

const tableOfContents = [
  { id: "introduction", title: "Introduction" },
  { id: "ai-analytics", title: "AI-Driven Analytics" },
  { id: "regulatory-evolution", title: "Regulatory Evolution" },
  { id: "alternatives", title: "Rise of Alternatives" },
  { id: "technology-stack", title: "Modern Technology Stack" },
  { id: "conclusion", title: "Conclusion" },
];

export default function BlogPostPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 gradient-radial-navy" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-[#C9A962] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {/* Category & Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-[#C9A962]/10 text-[#C9A962] text-xs font-semibold uppercase tracking-wider rounded">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-sm text-[#64748B]">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
            <span className="flex items-center gap-1 text-sm text-[#64748B]">
              <Calendar className="w-4 h-4" />
              {post.publishedDate}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#F8FAFC] leading-[1.2] mb-6">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl text-[#94A3B8] leading-relaxed mb-8">
            {post.excerpt}
          </p>

          {/* Author & Share */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-8 border-t border-white/10">
            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C9A962] to-[#B08D3E] flex items-center justify-center">
                <span className="text-lg font-semibold text-[#030712]">
                  {post.author.avatar}
                </span>
              </div>
              <div>
                <p className="font-medium text-[#F8FAFC]">{post.author.name}</p>
                <p className="text-sm text-[#64748B]">{post.author.role}</p>
              </div>
            </div>

            {/* Share */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#64748B]">Share:</span>
              <button className="p-2 text-[#94A3B8] hover:text-[#C9A962] transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="p-2 text-[#94A3B8] hover:text-[#C9A962] transition-colors">
                <Linkedin className="w-5 h-5" />
              </button>
              <button className="p-2 text-[#94A3B8] hover:text-[#C9A962] transition-colors">
                <Link2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Table of Contents - Sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A962] mb-4">
                  Table of Contents
                </p>
                <nav className="space-y-2">
                  {tableOfContents.map((item, index) => (
                    <a
                      key={index}
                      href={`#${item.id}`}
                      className="block text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors py-1 border-l-2 border-transparent hover:border-[#C9A962] pl-3 -ml-0.5"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Article Content */}
            <article className="lg:col-span-9">
              <div className="prose prose-invert prose-lg max-w-none">
                {/* Introduction */}
                <section id="introduction" className="mb-12">
                  <p className="text-[#CBD5E1] text-lg leading-relaxed mb-6">
                    The asset management industry stands at a pivotal inflection point. As we look toward 2025 and beyond, several transformative forces are converging to reshape how institutional investors manage portfolios, assess risk, and deliver value to their clients.
                  </p>
                  <p className="text-[#94A3B8] leading-relaxed">
                    This comprehensive analysis examines the key trends that forward-thinking asset managers must navigate to remain competitive in an increasingly complex and technology-driven landscape.
                  </p>
                </section>

                {/* AI Analytics */}
                <section id="ai-analytics" className="mb-12">
                  <h2 className="font-serif text-2xl lg:text-3xl text-[#F8FAFC] mb-6">
                    AI-Driven Analytics: Beyond the Hype
                  </h2>
                  <p className="text-[#94A3B8] leading-relaxed mb-6">
                    Artificial intelligence and machine learning are no longer experimental technologies in asset management—they&apos;ve become essential tools for competitive advantage. The most sophisticated firms are deploying AI across multiple dimensions of their operations:
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A962] mt-2.5 shrink-0" />
                      <span className="text-[#CBD5E1]">
                        <strong className="text-[#F8FAFC]">Alpha Generation:</strong> Machine learning models that process alternative data sources, from satellite imagery to social sentiment, to identify investment opportunities before they&apos;re priced into markets.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A962] mt-2.5 shrink-0" />
                      <span className="text-[#CBD5E1]">
                        <strong className="text-[#F8FAFC]">Risk Management:</strong> Real-time portfolio stress testing that can simulate thousands of market scenarios in seconds, enabling dynamic risk adjustment.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A962] mt-2.5 shrink-0" />
                      <span className="text-[#CBD5E1]">
                        <strong className="text-[#F8FAFC]">Operational Efficiency:</strong> Automated workflows for trade reconciliation, compliance monitoring, and client reporting that reduce operational costs by 40-60%.
                      </span>
                    </li>
                  </ul>

                  {/* Callout Box */}
                  <div className="glass-card rounded-lg p-6 my-8 border-l-4 border-[#C9A962]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A962] mb-2">
                      Key Insight
                    </p>
                    <p className="text-[#CBD5E1] italic">
                      &ldquo;By 2026, we estimate that 75% of institutional asset managers will have deployed AI-driven analytics across their investment process, up from approximately 35% today.&rdquo;
                    </p>
                  </div>
                </section>

                {/* Regulatory Evolution */}
                <section id="regulatory-evolution" className="mb-12">
                  <h2 className="font-serif text-2xl lg:text-3xl text-[#F8FAFC] mb-6">
                    Regulatory Evolution: Adapting to New Realities
                  </h2>
                  <p className="text-[#94A3B8] leading-relaxed mb-6">
                    The regulatory landscape continues to evolve at an unprecedented pace. From the SEC&apos;s enhanced private fund disclosure requirements to emerging ESG reporting mandates, compliance has become a strategic imperative rather than a back-office function.
                  </p>
                  <p className="text-[#94A3B8] leading-relaxed mb-6">
                    Key regulatory developments that asset managers must address include:
                  </p>

                  {/* Table */}
                  <div className="overflow-x-auto my-8">
                    <table className="prose-table w-full">
                      <thead>
                        <tr>
                          <th className="text-left">Regulation</th>
                          <th className="text-left">Impact Area</th>
                          <th className="text-left">Timeline</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-[#CBD5E1]">SEC Private Fund Rules</td>
                          <td className="text-[#94A3B8]">Fee Transparency</td>
                          <td className="text-[#94A3B8]">Q1 2025</td>
                        </tr>
                        <tr>
                          <td className="text-[#CBD5E1]">EU SFDR Level 2</td>
                          <td className="text-[#94A3B8]">ESG Disclosure</td>
                          <td className="text-[#94A3B8]">Active</td>
                        </tr>
                        <tr>
                          <td className="text-[#CBD5E1]">T+1 Settlement</td>
                          <td className="text-[#94A3B8]">Operations</td>
                          <td className="text-[#94A3B8]">May 2024</td>
                        </tr>
                        <tr>
                          <td className="text-[#CBD5E1]">SEC Cybersecurity Rules</td>
                          <td className="text-[#94A3B8]">Risk Management</td>
                          <td className="text-[#94A3B8]">Q2 2025</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Alternatives */}
                <section id="alternatives" className="mb-12">
                  <h2 className="font-serif text-2xl lg:text-3xl text-[#F8FAFC] mb-6">
                    The Rise of Alternative Investments
                  </h2>
                  <p className="text-[#94A3B8] leading-relaxed mb-6">
                    Alternative investments continue to capture an increasing share of institutional portfolios. Private equity, private credit, infrastructure, and real assets are no longer &ldquo;alternative&rdquo; in the traditional sense—they&apos;ve become core allocations for sophisticated investors seeking diversification and enhanced returns.
                  </p>
                  <p className="text-[#94A3B8] leading-relaxed mb-6">
                    This shift presents both opportunities and challenges for asset managers. The operational complexity of managing illiquid, multi-asset portfolios requires sophisticated technology infrastructure and specialized expertise.
                  </p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 my-8">
                    <div className="glass-card rounded-lg p-6 text-center">
                      <p className="stat-number text-3xl text-[#F8FAFC] mb-1">$18.3T</p>
                      <p className="text-xs text-[#64748B] uppercase tracking-wider">
                        Global Alternatives AUM
                      </p>
                    </div>
                    <div className="glass-card rounded-lg p-6 text-center">
                      <p className="stat-number text-3xl text-[#C9A962] mb-1">+12%</p>
                      <p className="text-xs text-[#64748B] uppercase tracking-wider">
                        Annual Growth Rate
                      </p>
                    </div>
                  </div>
                </section>

                {/* Technology Stack */}
                <section id="technology-stack" className="mb-12">
                  <h2 className="font-serif text-2xl lg:text-3xl text-[#F8FAFC] mb-6">
                    Building the Modern Technology Stack
                  </h2>
                  <p className="text-[#94A3B8] leading-relaxed mb-6">
                    The days of siloed, legacy systems are numbered. Today&apos;s competitive asset managers are building integrated technology platforms that enable:
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-2.5 shrink-0" />
                      <span className="text-[#CBD5E1]">Real-time data aggregation across multiple custodians and data providers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-2.5 shrink-0" />
                      <span className="text-[#CBD5E1]">Seamless workflows from front-office investment decisions to back-office settlement</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-2.5 shrink-0" />
                      <span className="text-[#CBD5E1]">Client-facing portals that provide transparency and enhance the investor experience</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-2.5 shrink-0" />
                      <span className="text-[#CBD5E1]">API-first architecture that enables rapid integration with emerging technologies</span>
                    </li>
                  </ul>
                </section>

                {/* Conclusion */}
                <section id="conclusion" className="mb-12">
                  <h2 className="font-serif text-2xl lg:text-3xl text-[#F8FAFC] mb-6">
                    Conclusion: Embracing the Transformation
                  </h2>
                  <p className="text-[#94A3B8] leading-relaxed mb-6">
                    The asset management industry of 2025 will look fundamentally different from that of just a few years ago. Firms that embrace AI-driven analytics, proactively address regulatory requirements, and build modern technology infrastructure will be positioned to thrive.
                  </p>
                  <p className="text-[#94A3B8] leading-relaxed">
                    The question is no longer whether to transform, but how quickly and comprehensively you can adapt to these new realities. The future belongs to those who act decisively today.
                  </p>
                </section>

                {/* Author Bio */}
                <div className="glass-card rounded-lg p-6 lg:p-8 mt-12">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C9A962] to-[#B08D3E] flex items-center justify-center shrink-0">
                      <span className="text-xl font-semibold text-[#030712]">
                        {post.author.avatar}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A962] mb-1">
                        About the Author
                      </p>
                      <p className="font-serif text-xl text-[#F8FAFC] mb-2">
                        {post.author.name}
                      </p>
                      <p className="text-sm text-[#94A3B8] leading-relaxed">
                        {post.author.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="relative py-16 lg:py-24 bg-[#030712]">
        <div className="absolute inset-0 bg-grid-pattern-fine" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-serif text-2xl lg:text-3xl text-[#F8FAFC]">
              Related Articles
            </h2>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-2 text-sm text-[#C9A962] hover:text-[#D4BC7E] transition-colors"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost, index) => (
              <Link
                key={index}
                href={`/blog/${relatedPost.slug}`}
                className="group card-gradient-border p-6 hover-lift"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A962]">
                  {relatedPost.category}
                </span>
                <h3 className="font-serif text-lg text-[#F8FAFC] mt-3 mb-4 group-hover:text-[#C9A962] transition-colors leading-snug">
                  {relatedPost.title}
                </h3>
                <span className="text-xs text-[#64748B]">
                  {relatedPost.readTime}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
