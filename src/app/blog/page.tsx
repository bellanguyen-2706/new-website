import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock, Calendar, Tag, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | CQ - Industry Insights & Thought Leadership",
  description:
    "Stay informed with the latest insights on asset management, regulatory compliance, fintech innovation, and industry trends from the CQ team.",
};

const categories = [
  { name: "All", slug: "all", count: 24 },
  { name: "Industry Insights", slug: "industry-insights", count: 8 },
  { name: "Product Updates", slug: "product-updates", count: 6 },
  { name: "Compliance", slug: "compliance", count: 5 },
  { name: "Technology", slug: "technology", count: 5 },
];

const featuredPost = {
  slug: "future-of-asset-management-2025",
  title: "The Future of Asset Management: Trends Shaping 2025 and Beyond",
  excerpt:
    "Explore the transformative forces reshaping the asset management industry, from AI-driven analytics to regulatory evolution and the rise of alternative investments.",
  author: {
    name: "Alexandra Reid",
    role: "Chief Strategy Officer",
    avatar: "AR",
  },
  category: "Industry Insights",
  readTime: "12 min read",
  date: "December 10, 2024",
  image: "/blog/featured.jpg",
};

const posts = [
  {
    slug: "sec-rule-changes-2024",
    title: "Navigating SEC Rule Changes: What Asset Managers Need to Know",
    excerpt:
      "A comprehensive guide to recent SEC regulatory updates and their implications for investment advisers and fund managers.",
    author: { name: "Michael Chen", role: "Head of Compliance", avatar: "MC" },
    category: "Compliance",
    readTime: "8 min read",
    date: "December 5, 2024",
  },
  {
    slug: "ai-portfolio-optimization",
    title: "How AI is Revolutionizing Portfolio Optimization",
    excerpt:
      "Discover how machine learning algorithms are enhancing risk-adjusted returns and transforming investment decision-making.",
    author: { name: "Sarah Johnson", role: "VP of Engineering", avatar: "SJ" },
    category: "Technology",
    readTime: "10 min read",
    date: "November 28, 2024",
  },
  {
    slug: "esg-integration-best-practices",
    title: "ESG Integration: Best Practices for Institutional Investors",
    excerpt:
      "Learn how leading asset managers are incorporating ESG factors into their investment processes and reporting frameworks.",
    author: { name: "David Park", role: "ESG Analyst", avatar: "DP" },
    category: "Industry Insights",
    readTime: "9 min read",
    date: "November 20, 2024",
  },
  {
    slug: "automating-trade-reconciliation",
    title: "Automating Trade Reconciliation: A Step-by-Step Guide",
    excerpt:
      "Reduce manual errors and save thousands of hours annually with automated reconciliation workflows.",
    author: { name: "Jennifer Wu", role: "Product Manager", avatar: "JW" },
    category: "Product Updates",
    readTime: "7 min read",
    date: "November 15, 2024",
  },
  {
    slug: "private-credit-market-outlook",
    title: "Private Credit Market Outlook: Opportunities and Risks",
    excerpt:
      "An in-depth analysis of the private credit landscape and what it means for alternative investment strategies.",
    author: { name: "Robert Taylor", role: "Senior Analyst", avatar: "RT" },
    category: "Industry Insights",
    readTime: "11 min read",
    date: "November 8, 2024",
  },
  {
    slug: "cybersecurity-financial-services",
    title: "Cybersecurity Best Practices for Financial Services",
    excerpt:
      "Essential security measures every asset manager should implement to protect client data and maintain regulatory compliance.",
    author: { name: "Amanda Foster", role: "Security Lead", avatar: "AF" },
    category: "Technology",
    readTime: "8 min read",
    date: "November 1, 2024",
  },
];

export default function BlogPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="absolute inset-0 gradient-radial-navy" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-6 opacity-0 animate-fade-in-up">
              <div className="accent-dot" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
                Blog & Insights
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F8FAFC] leading-[1.15] mb-6 opacity-0 animate-fade-in-up delay-100">
              Industry Insights &
              <span className="text-gradient-gold block mt-2">
                Thought Leadership
              </span>
            </h1>

            <p className="text-lg text-[#94A3B8] leading-relaxed opacity-0 animate-fade-in-up delay-200">
              Stay ahead of the curve with expert analysis, product updates, and
              the latest trends in asset management and fintech.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-4 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-hide">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium whitespace-nowrap transition-all ${
                  index === 0
                    ? "bg-[#C9A962] text-[#030712]"
                    : "bg-white/5 text-[#94A3B8] hover:bg-white/10 hover:text-[#F8FAFC]"
                }`}
              >
                {category.name}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded ${
                    index === 0
                      ? "bg-[#030712]/20 text-[#030712]"
                      : "bg-white/10 text-[#64748B]"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="relative py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link href={`/blog/${featuredPost.slug}`} className="group block">
            <div className="relative glass-card rounded-lg overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-64 lg:h-auto bg-gradient-to-br from-[#0F2340] to-[#1A3358]">
                  <div className="absolute inset-0 bg-grid-pattern-fine" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto mb-4 bg-[#C9A962]/20 rounded-lg flex items-center justify-center">
                        <Tag className="w-10 h-10 text-[#C9A962]" />
                      </div>
                      <span className="text-xs text-[#64748B] uppercase tracking-wider">
                        Featured Article
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A962]">
                      {featuredPost.category}
                    </span>
                    <span className="text-[#64748B]">•</span>
                    <span className="text-xs text-[#64748B]">
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl lg:text-3xl text-[#F8FAFC] mb-4 group-hover:text-[#C9A962] transition-colors leading-tight">
                    {featuredPost.title}
                  </h2>

                  <p className="text-[#94A3B8] leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A962] to-[#B08D3E] flex items-center justify-center">
                        <span className="text-sm font-semibold text-[#030712]">
                          {featuredPost.author.avatar}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#F8FAFC]">
                          {featuredPost.author.name}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {featuredPost.date}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 text-sm text-[#C9A962] group-hover:gap-3 transition-all">
                      Read Article
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="relative py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((post, index) => (
              <Link
                key={index}
                href={`/blog/${post.slug}`}
                className="group card-gradient-border p-6 hover-lift"
              >
                {/* Category & Read Time */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A962]">
                    {post.category}
                  </span>
                  <span className="text-[#3D6494]">•</span>
                  <span className="flex items-center gap-1 text-xs text-[#64748B]">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl text-[#F8FAFC] mb-3 group-hover:text-[#C9A962] transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Author & Date */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-8 h-8 rounded-full bg-[#1A3358] flex items-center justify-center">
                    <span className="text-xs font-semibold text-[#C9A962]">
                      {post.author.avatar}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#CBD5E1]">
                      {post.author.name}
                    </p>
                  </div>
                  <span className="text-xs text-[#64748B]">{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Load More */}
      <section className="relative py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <button className="btn-secondary">
            Load More Articles
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative py-20 lg:py-28 bg-[#030712]">
        <div className="absolute inset-0 bg-grid-pattern-fine" />
        <div className="absolute inset-0 gradient-radial-gold opacity-30" />

        <div className="relative max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="accent-line" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A962]">
              Stay Updated
            </span>
            <div className="accent-line" />
          </div>

          <h2 className="font-serif text-3xl lg:text-4xl font-light text-[#F8FAFC] mb-4">
            Subscribe to Our Newsletter
          </h2>

          <p className="text-[#94A3B8] mb-8">
            Get the latest insights, product updates, and industry news delivered
            directly to your inbox.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="input-field flex-1"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>

          <p className="mt-4 text-xs text-[#64748B]">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
