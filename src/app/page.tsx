import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative px-6 py-24 md:py-32 lg:py-40 bg-gradient-to-br from-background via-muted/50 to-background overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="container mx-auto max-w-5xl text-center space-y-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Building the Future <br className="hidden sm:inline" />
            of Enterprise
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
            私たちは最新のテクノロジーとデザインで、ビジネスの成長を加速させるソリューションを提供します。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button size="lg" className="h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all" asChild>
              <Link href="/contact">
                お問い合わせ <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base backdrop-blur-sm" asChild>
              <Link href="/about">
                会社概要
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            お客様の課題に応じた最適なソリューションを提供します。
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Global Reach",
              description: "世界中の市場へのアクセスを可能にするグローバルネットワーク。",
              icon: Globe,
            },
            {
              title: "Growth Strategy",
              description: "データに基づいた戦略で持続可能な成長を実現します。",
              icon: TrendingUp,
            },
            {
              title: "Quality Assurance",
              description: "最高品質のサービスとサポートをお約束します。",
              icon: CheckCircle2,
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* News Section (Placeholder) */}
      <section className="container mx-auto px-6 max-w-4xl">
        <div className="flex items-center justify-between mb-8 border-b pb-4">
          <h2 className="text-2xl font-bold">News</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="#">View all</Link>
          </Button>
        </div>
        <div className="space-y-6">
          {[
            { date: "2024.04.01", title: "新しいオフィスに移転しました" },
            { date: "2024.03.15", title: "シリーズBの資金調達を実施しました" },
            { date: "2024.02.28", title: "新サービス「Enterprise Cloud」をリリース" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 group">
              <span className="text-sm text-muted-foreground font-mono">{item.date}</span>
              <Link href="#" className="font-medium hover:underline hover:text-primary transition-colors">
                {item.title}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
