"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Lock, Network, Brain, ChevronRight, Activity, Database, Eye, Cpu, Globe, Sparkles, Github, Mail, Menu, X, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Detection Layers", value: "4" },
  { label: "Focus", value: "Hybrid Work" },
  { label: "Core Goal", value: "Real-Time Alerts" },
  { label: "Design", value: "Privacy First" },
];

const components = [
  {
    id: "HEADS",
    title: "HEADS",
    subtitle: "Authentication anomaly detection",
    description:
      "Detects suspicious logins, account takeover patterns, impossible travel, and privilege abuse using temporal and relational learning.",
    icon: Lock,
    bullets: ["Transformer Autoencoder", "Graph Neural Network", "XGBoost Fusion", "IAM log intelligence"],
  },
  {
    id: "DEMF",
    title: "DEMF",
    subtitle: "Data exfiltration monitoring",
    description:
      "Monitors risky GitHub and Microsoft 365 activity such as external sharing, suspicious pushes, unusual uploads, and exfiltration signals.",
    icon: Github,
    bullets: ["GitHub monitoring", "M365 activity analysis", "Canary-based confirmation", "Metadata-driven detection"],
  },
  {
    id: "BCAAS",
    title: "BCAAS",
    subtitle: "Behavioral communication analytics",
    description:
      "Analyzes behavioral metadata over time and provides confidence-ranked alerts with integrity verification for trustworthy investigations.",
    icon: Brain,
    bullets: ["Transformer-based modeling", "Uncertainty-aware alerts", "Blockchain integrity", "Analyst-ready evidence"],
  },
  {
    id: "NSADM",
    title: "NSADM",
    subtitle: "Network & system anomaly detection",
    description:
      "Detects abnormal traffic, device anomalies, unauthorized tools, and suspicious network behavior in hybrid work environments.",
    icon: Network,
    bullets: ["LOF outlier detection", "Random Forest classification", "BYOD-aware monitoring", "Real-time feedback loop"],
  },
];

const tech = [
  "Transformer Models",
  "Graph Neural Networks",
  "XGBoost",
  "LOF + Random Forest",
  "Blockchain Integrity",
  "Explainable AI",
  "React Dashboard",
  "Cloud Deployment",
];

const timeline = [
  "Log ingestion from IAM, GitHub, M365, and network streams",
  "Privacy-preserving preprocessing and feature engineering",
  "Multi-model anomaly scoring across four research components",
  "Confidence-ranked alerts with dashboard visibility and response support",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08 },
  }),
};

function Glow() {
  return (
    <>
      <div className="absolute left-[-8rem] top-[-8rem] h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute right-[-6rem] top-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="absolute bottom-[-8rem] left-1/3 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
    </>
  );
}

export default function InsiderThreatModernWebsite() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % components.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const activeComponent = useMemo(() => components[active], [active]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <Glow />

        <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                <Shield className="h-5 w-5 text-cyan-300" />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-cyan-300">25-26J-057</p>
                <h1 className="text-sm font-medium text-slate-200">AI-Driven Insider Threat Platform</h1>
              </div>
            </div>

            <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <a href="#about" className="transition hover:text-white">About</a>
              <a href="#components" className="transition hover:text-white">Components</a>
              <a href="#architecture" className="transition hover:text-white">Architecture</a>
              <a href="#technology" className="transition hover:text-white">Technology</a>
              <a href="#impact" className="transition hover:text-white">Impact</a>
            </nav>

            <div className="hidden md:block">
              <Button className="rounded-2xl bg-cyan-400 text-slate-950 hover:bg-cyan-300">View Demo</Button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMenuOpen((s) => !s)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-white/10 md:hidden"
              >
                <div className="mx-auto grid max-w-7xl gap-3 px-5 py-4 text-sm text-slate-300">
                  <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                  <a href="#components" onClick={() => setMenuOpen(false)}>Components</a>
                  <a href="#architecture" onClick={() => setMenuOpen(false)}>Architecture</a>
                  <a href="#technology" onClick={() => setMenuOpen(false)}>Technology</a>
                  <a href="#impact" onClick={() => setMenuOpen(false)}>Impact</a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <section className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-24 lg:pt-24">
          <div className="relative z-10">
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
                <Sparkles className="h-4 w-4" /> Hybrid Work Cybersecurity Research
              </span>
            </motion.div>

            <motion.h2
              className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl"
              initial="hidden"
              animate="show"
              custom={1}
              variants={fadeUp}
            >
              Modern AI-driven insider threat detection for dynamic hybrid work environments.
            </motion.h2>

            <motion.p
              className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg"
              initial="hidden"
              animate="show"
              custom={2}
              variants={fadeUp}
            >
              A unified research platform combining authentication analytics, behavioral intelligence,
              data exfiltration monitoring, and network anomaly detection into one modern security solution.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-4"
              initial="hidden"
              animate="show"
              custom={3}
              variants={fadeUp}
            >
              <Button className="rounded-2xl bg-white text-slate-950 hover:bg-slate-200">
                Explore Solution <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10">
                Commercial View <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>

            <motion.div
              className="mt-10 grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4"
              initial="hidden"
              animate="show"
              custom={4}
              variants={fadeUp}
            >
              {stats.map((item, i) => (
                <Card key={item.label} className="rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl">
                  <CardContent className="p-5">
                    <p className="text-2xl font-semibold text-white">{item.value}</p>
                    <p className="mt-1 text-sm text-slate-400">{item.label}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative z-10"
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Live Platform Preview</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">Research Intelligence Stack</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                    <span className="text-sm text-slate-400">Active</span>
                  </div>
                </div>

                <div className="mt-5 grid gap-3">
                  {components.map((item, index) => {
                    const Icon = item.icon;
                    const selected = index === active;
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => setActive(index)}
                        className={`group rounded-3xl border px-4 py-4 text-left transition ${
                          selected
                            ? "border-cyan-400/40 bg-cyan-400/10"
                            : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                        }`}
                        animate={{ scale: selected ? 1.02 : 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`mt-1 flex h-12 w-12 items-center justify-center rounded-2xl ${selected ? "bg-cyan-400/20 text-cyan-300" : "bg-white/10 text-slate-300"}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-3">
                              <h4 className="font-semibold text-white">{item.title}</h4>
                              {selected && <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">Live</span>}
                            </div>
                            <p className="mt-1 text-sm text-slate-400">{item.subtitle}</p>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeComponent.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35 }}
                    className="mt-5 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-5"
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Now Highlighting</p>
                    <h4 className="mt-2 text-2xl font-semibold text-white">{activeComponent.title}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{activeComponent.description}</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {activeComponent.bullets.map((bullet) => (
                        <div key={bullet} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-200">
                          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                          {bullet}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      <main className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <section id="about" className="grid gap-6 py-10 lg:grid-cols-[0.8fr_1.2fr] lg:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">About the Research</p>
            <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Built for the new reality of distributed work.</h3>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: "The Challenge",
                text: "Hybrid work increases risk through remote access, personal devices, cloud collaboration, and less predictable user behavior.",
                icon: Globe,
              },
              {
                title: "The Research Vision",
                text: "Create one integrated platform that can detect suspicious authentication, behavior changes, exfiltration attempts, and network anomalies in real time.",
                icon: Eye,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="rounded-[2rem] border-white/10 bg-white/[0.04]">
                  <CardContent className="flex h-full flex-col p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-5 text-xl font-semibold text-white">{item.title}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </motion.div>
        </section>

        <section id="components" className="py-10 lg:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Core Components</p>
            <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Four specialized modules. One unified security platform.</h3>
          </motion.div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {components.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                >
                  <Card className="h-full rounded-[2rem] border-white/10 bg-white/[0.04] transition hover:-translate-y-1 hover:bg-white/[0.06]">
                    <CardContent className="p-7">
                      <div className="flex items-center justify-between">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-fuchsia-400/20 text-cyan-300">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">{item.id}</span>
                      </div>
                      <h4 className="mt-6 text-2xl font-semibold text-white">{item.subtitle}</h4>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {item.bullets.map((bullet) => (
                          <div key={bullet} className="rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-3 text-sm text-slate-200">
                            {bullet}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="architecture" className="py-10 lg:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Architecture</p>
            <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Data moves through a layered intelligent pipeline.</h3>
          </motion.div>

          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-4">
              {[
                { icon: Database, title: "Sources", text: "IAM logs, GitHub, M365, device and network telemetry" },
                { icon: Cpu, title: "Processing", text: "Preprocessing, feature engineering, privacy-preserving transformations" },
                { icon: Activity, title: "AI Analysis", text: "Hybrid anomaly detection across authentication, behavior, exfiltration, and traffic" },
                { icon: Shield, title: "Response", text: "Dashboard alerts, confidence ranking, verification, and mitigation" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} variants={fadeUp} className="relative rounded-[1.5rem] border border-white/10 bg-slate-900/50 p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-5 text-xl font-semibold text-white">{item.title}</h4>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{item.text}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8 grid gap-3">
              {timeline.map((step, i) => (
                <motion.div key={step} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} variants={fadeUp} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/10 px-4 py-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-semibold text-cyan-300">{i + 1}</div>
                  <p className="text-sm leading-7 text-slate-200">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="technology" className="py-10 lg:py-16">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Technology Stack</p>
              <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Research-grade AI, packaged into a commercial vision.</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                The platform combines advanced machine learning, deep learning, privacy-aware preprocessing,
                explainable outputs, and modern dashboard design for operational usability.
              </p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {tech.map((item, i) => (
                <motion.div key={item} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} variants={fadeUp}>
                  <Card className="rounded-[1.75rem] border-white/10 bg-white/[0.04]">
                    <CardContent className="flex items-center gap-4 p-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <p className="font-medium text-slate-100">{item}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-10 lg:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Pricing Plans</p>
            <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Flexible plans for organizations that want to deploy insider threat protection.</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              These plans are positioned for commercialization of the research product, with monthly and annual billing options for different organization sizes.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                name: "Starter",
                monthly: "LKR 20,000",
                annual: "LKR 200,000",
                badge: "For small teams",
                desc: "Suitable for startups and small businesses beginning hybrid work security monitoring.",
                features: [
                  "HEADS core authentication monitoring",
                  "Basic anomaly alert dashboard",
                  "Monthly reporting",
                  "Email support",
                ],
                featured: false,
              },
              {
                name: "Professional",
                monthly: "LKR 35,000",
                annual: "LKR 350,000",
                badge: "Most suitable",
                desc: "Designed for growing organizations that need stronger visibility across authentication, exfiltration, behavior, and network activity.",
                features: [
                  "All 4 core detection modules",
                  "Real-time alerts and analytics",
                  "Behavior and exfiltration monitoring",
                  "Priority support",
                  "Quarterly model tuning",
                ],
                featured: true,
              },
              {
                name: "Enterprise",
                monthly: "Custom",
                annual: "Custom",
                badge: "For large organizations",
                desc: "Best for enterprises, finance, healthcare, and government sectors requiring custom integration and advanced compliance support.",
                features: [
                  "Custom deployment and scaling",
                  "Advanced policy configuration",
                  "Dedicated onboarding",
                  "Integration with enterprise systems",
                  "Custom support and maintenance",
                ],
                featured: false,
              },
            ].map((plan, i) => (
              <motion.div key={plan.name} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Card className={`h-full rounded-[2rem] border transition-all duration-300 ${plan.featured ? "border-cyan-400/30 bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10 shadow-[0_0_40px_rgba(34,211,238,0.16)]" : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]"}`}>
                  <CardContent className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between">
                      <h4 className="text-2xl font-semibold text-white">{plan.name}</h4>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${plan.featured ? "bg-cyan-400/15 text-cyan-300" : "bg-white/10 text-slate-300"}`}>{plan.badge}</span>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{plan.desc}</p>

                    <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Monthly</p>
                      <p className="mt-2 text-3xl font-bold text-white">{plan.monthly}</p>
                      <p className="mt-5 text-xs uppercase tracking-[0.24em] text-slate-400">Annual</p>
                      <p className="mt-2 text-2xl font-semibold text-cyan-300">{plan.annual}</p>
                    </div>

                    <div className="mt-6 grid gap-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-200">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button className={`mt-7 rounded-2xl ${plan.featured ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300" : "bg-white text-slate-950 hover:bg-slate-200"}`}>
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="impact" className="py-10 lg:py-16">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/10 via-white/[0.03] to-fuchsia-500/10 p-7 md:p-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Commercialization</p>
                <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Designed to become a scalable cybersecurity product.</h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                  Targeted for businesses operating with distributed teams, cloud tools, bring-your-own-device policies,
                  and increasing insider risk exposure. The value lies in early detection, lower false positives, privacy-focused monitoring,
                  and unified visibility across multiple insider threat vectors.
                </p>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Small and medium businesses",
                  "Finance and regulated sectors",
                  "Government and enterprise IT",
                  "South Asian market readiness",
                ].map((item, i) => (
                  <motion.div key={item} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} variants={fadeUp} className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 px-5 py-4 text-sm text-slate-200">
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
              <section id="team" className="py-10 lg:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Research Team</p>
            <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Developed by a final year cybersecurity research team.</h3>
          </motion.div>

          <div className="mt-10 grid gap-6 xl:grid-cols-4 md:grid-cols-2">
            {[
              {
                name: "Athapaththu A.M.M.I.P",
                short: "M",
                role: "Network and system anomaly detection",
                desc: "Focuses on abnormal traffic, BYOD risks, unauthorized tools, and suspicious system behavior using LOF and Random Forest models.",
              },
              {
                name: "Rathnayake R.M.C.A",
                short: "H",
                role: "Authentication anomaly detection",
                desc: "Detects suspicious logins, account takeover, privilege abuse, and impossible-travel patterns through Transformer, GNN, and XGBoost fusion.",
              },
              {
                name: "Wanasingha W.M.K.R",
                short: "K",
                role: "Behavioral communication analytics",
                desc: "Analyzes behavioral metadata from communication activity with Transformer-based intelligence, uncertainty-aware alerts, and blockchain-backed integrity.",
              },
              {
                name: "Jayawardhana S.I.B",
                short: "S",
                role: "Data exfiltration monitoring",
                desc: "Monitors GitHub and Microsoft 365 activity to identify risky pushes, external sharing, unusual uploads, and exfiltration-related anomalies.",
              },
            ].map((member, i) => (
              <motion.div key={member.name} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Card className="h-full min-h-[420px] rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/95 to-slate-950/95 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400/25 hover:shadow-[0_0_40px_rgba(16,185,129,0.22)]">
                  <CardContent className="p-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-[1.7rem] bg-gradient-to-b from-emerald-400 to-emerald-500 text-2xl font-extrabold text-white shadow-[0_18px_45px_rgba(34,197,94,0.28)]">
                      {member.short}
                    </div>
                    <p className="mt-7 max-w-[220px] text-[2rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-white">{member.name}</p>
                    <p className="mt-6 max-w-[230px] text-[1.05rem] leading-9 font-medium text-slate-300">{member.role}</p>
                    <p className="mt-7 max-w-[245px] text-[1.02rem] leading-9 text-slate-400">{member.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>Developed as a Final Year Research Project at SLIIT.</p>
          <p>© 2026 AI-Driven Insider Threat Platform</p>
        </div>
      </footer>
    </div>
  );
}
