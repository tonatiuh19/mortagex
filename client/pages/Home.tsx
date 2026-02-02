import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Zap,
  Shield,
  Workflow,
  Clock,
  Users,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: BarChart3,
      title: "Smart Pipelines",
      description:
        "Visual, configurable loan pipelines with drag & drop stages, real-time tracking, and SLA indicators",
    },
    {
      icon: Clock,
      title: "End-to-End Tracking",
      description:
        "Complete lifecycle visibility for every loan with activity timelines and clear ownership",
    },
    {
      icon: Users,
      title: "Centralized Communication",
      description:
        "Internal notes, comments, and collaboration all in one place with complete audit trails",
    },
    {
      icon: Shield,
      title: "Document Control",
      description:
        "Secure upload, review, approval, and versioning with visual status indicators",
    },
    {
      icon: Zap,
      title: "Automation & Workflows",
      description:
        "Rule-based automations that reduce manual work and operational friction",
    },
    {
      icon: Workflow,
      title: "Admin Command Center",
      description:
        "Role-based access control with pipeline configuration and full operational visibility",
    },
  ];

  const stats = [
    {
      number: "10x",
      label: "Faster operations",
      description: "vs manual spreadsheets",
    },
    {
      number: "100%",
      label: "Audit trail",
      description: "Every action tracked",
    },
    {
      number: "Zero",
      label: "Fragmented tools",
      description: "One unified platform",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-24 sm:pb-32 lg:pb-40">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {/* Main gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />

          {/* Animated floating orbs */}
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />

          {/* Grid overlay */}
          <div
            className="absolute inset-0 bg-[linear-gradient(rgba(221,50,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(221,50,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"
            style={{
              backgroundPosition: "0 0, 0 0",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 lg:space-y-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 backdrop-blur-sm">
                <div className="relative w-2 h-2">
                  <div className="absolute inset-0 bg-primary rounded-full animate-pulse" />
                </div>
                <span className="text-sm font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  The Future of Mortgage Operations
                </span>
              </div>

              {/* Heading */}
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
                  <span className="block text-foreground">One Platform.</span>
                  <span className="block">
                    <span className="inline-block bg-gradient-to-r from-primary via-secondary to-primary bg-size-200 bg-clip-text text-transparent animate-gradient">
                      Complete Control.
                    </span>
                  </span>
                  <span className="block text-muted-foreground">
                    No Friction.
                  </span>
                </h1>
              </div>

              {/* Subheading */}
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                Mortagex is the intelligent operating system for modern mortgage
                brokers. Eliminate spreadsheets, unify your team, and close more
                loans faster with full visibility and automation.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/dashboard" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-semibold h-12 text-base shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-200"
                  >
                    Launch Dashboard
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 text-base font-semibold border-primary/30 hover:border-primary/60 hover:bg-primary/5"
                >
                  Watch Demo
                </Button>
              </div>

              {/* Social proof / Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
                {stats.map((stat, idx) => (
                  <div key={idx} className="group">
                    <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1 group-hover:scale-110 transition-transform">
                      {stat.number}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-foreground">
                      {stat.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Dashboard Preview */}
            <div className="hidden lg:block relative">
              {/* Outer glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition duration-500" />

              {/* Main card */}
              <div className="relative bg-card border border-primary/20 rounded-2xl overflow-hidden shadow-2xl">
                {/* Top bar */}
                <div className="h-12 bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-primary/20 flex items-center px-6 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>

                {/* Content */}
                <div className="p-8 space-y-6">
                  {/* Header */}
                  <div className="space-y-2">
                    <div className="h-3 bg-gradient-to-r from-primary/40 to-primary/20 rounded-full w-48" />
                    <div className="h-2 bg-primary/20 rounded-full w-96" />
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/30 rounded-lg p-4 space-y-2">
                      <div className="text-xs text-muted-foreground font-medium">
                        Pipeline Value
                      </div>
                      <div className="h-6 bg-gradient-to-r from-primary/60 to-primary/30 rounded w-24" />
                    </div>
                    <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/30 rounded-lg p-4 space-y-2">
                      <div className="text-xs text-muted-foreground font-medium">
                        Active Loans
                      </div>
                      <div className="h-6 bg-gradient-to-r from-secondary/60 to-secondary/30 rounded w-24" />
                    </div>
                  </div>

                  {/* Pipeline stages visualization */}
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-foreground">
                      Pipeline Status
                    </div>
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <div className="h-2 flex-1 bg-gradient-to-r from-slate-500 to-slate-500 rounded-full" />
                        <div className="h-2 flex-1 bg-gradient-to-r from-primary to-primary rounded-full" />
                        <div className="h-2 flex-1 bg-gradient-to-r from-purple-500 to-purple-500 rounded-full" />
                        <div className="h-2 flex-1 bg-gradient-to-r from-amber-500 to-amber-500 rounded-full" />
                        <div className="h-2 flex-1 bg-gradient-to-r from-green-500 to-green-500 rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Activity items */}
                  <div className="space-y-2 pt-4 border-t border-primary/20">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary/60" />
                        <div className="flex-1 space-y-1">
                          <div className="h-2 bg-primary/20 rounded w-32" />
                          <div className="h-2 bg-primary/10 rounded w-24" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating accent cards */}
              <div className="absolute -bottom-6 -left-6 bg-card border border-secondary/30 rounded-xl p-4 w-40 shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  <span className="text-xs font-semibold text-foreground">
                    Real-time Updates
                  </span>
                </div>
                <div className="text-2xl font-bold text-secondary">100%</div>
              </div>

              <div className="absolute -top-6 -right-6 bg-card border border-primary/30 rounded-xl p-4 w-40 shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-xs font-semibold text-foreground">
                    Uptime SLA
                  </span>
                </div>
                <div className="text-2xl font-bold text-primary">99.9%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to Run Modern Operations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mortagex gives brokers and admin teams complete control over every
              aspect of their mortgage operation, from lead intake to funding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="group p-6 rounded-xl border border-border hover:border-primary/50 bg-background/50 hover:bg-card transition-all duration-300"
                >
                  <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Mortagex Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Why Mortagex?
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Enterprise Security
                    </h3>
                    <p className="text-muted-foreground">
                      Bank-level security with role-based access control and
                      complete audit trails for compliance.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Zap className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Lightning Fast
                    </h3>
                    <p className="text-muted-foreground">
                      Built for speed. Real-time updates, instant notifications,
                      and seamless workflows.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Team Collaboration
                    </h3>
                    <p className="text-muted-foreground">
                      Transparent communication with visibility across brokers,
                      admins, and managers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl border border-secondary/20" />
              <div className="absolute inset-4 bg-gradient-to-t from-secondary/5 to-transparent rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary/10 to-secondary/10 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform Your Mortgage Operations?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join forward-thinking mortgage brokers who have eliminated
            spreadsheets and embraced the future of operations.
          </p>

          <Link to="/dashboard">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>

          <p className="text-sm text-muted-foreground mt-6">
            No credit card required • Full feature access • Cancel anytime
          </p>
        </div>
      </section>
    </>
  );
}
