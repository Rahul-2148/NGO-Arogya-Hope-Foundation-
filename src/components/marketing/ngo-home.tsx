"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  ArrowRight,
  BadgeIndianRupee,
  CheckCircle2,
  CircleDashed,
  CreditCard,
  FileCheck2,
  Globe,
  Heart,
  MapPinned,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedCounter } from "@/components/marketing/animated-counter"
import { ThemeToggle } from "@/components/theme-toggle"
import { HeroCanvas } from "@/components/three/hero-canvas"
import { ActiveCampaigns } from "@/components/sections/active-campaigns"
import { DonationTypes } from "@/components/sections/donation-types"
import { ImpactStories } from "@/components/sections/impact-stories"
import { RecentDonors } from "@/components/sections/recent-donors"
import { GetInvolved } from "@/components/sections/get-involved"

gsap.registerPlugin(ScrollTrigger)

const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

const programs = [
  {
    title: "Nutrition for Every Child",
    body: "Community kitchens and school meal support with transparent impact tracking.",
    icon: Heart,
  },
  {
    title: "Education Access Labs",
    body: "Digital-first learning spaces for underserved regions with mentor networks.",
    icon: Sparkles,
  },
  {
    title: "Disaster Response Grid",
    body: "Rapid-response volunteer and fund routing with verified field coordination.",
    icon: ShieldCheck,
  },
]

const journeys = [
  {
    title: "Donor Pledge",
    body: "One-time or recurring giving in under 45 seconds.",
    icon: CreditCard,
  },
  {
    title: "Verified Allocation",
    body: "Funds are mapped to milestones with utilization ledger updates.",
    icon: FileCheck2,
  },
  {
    title: "Impact Broadcast",
    body: "Story cards, receipts, and state-level reports delivered instantly.",
    icon: TrendingUp,
  },
]

const trustSignals = [
  "80G compliant donation receipts",
  "Razorpay + Stripe secure rails",
  "Role-based admin oversight",
  "Real-time campaign audit trail",
]

const highlights = [
  {
    label: "Families Supported",
    value: 184200,
    suffix: "+",
  },
  {
    label: "Active Volunteers",
    value: 9200,
    suffix: "+",
  },
  {
    label: "States Reached",
    value: 22,
    suffix: "",
  },
  {
    label: "Donations Deployed",
    value: 125,
    prefix: "Rs ",
    suffix: " Cr",
  },
]

export function NgoHome() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const restoreHomeView = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" })
      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    }

    window.history.scrollRestoration = "manual"
    restoreHomeView()

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        restoreHomeView()
      }
    }

    window.addEventListener("pageshow", handlePageShow)

    const ctx = gsap.context(() => {
      // Scroll trigger for program cards stagger
      gsap.to(".program-card", {
        scrollTrigger: {
          trigger: ".programs-section",
          start: "top 80%",
          end: "top 30%",
          scrub: 1,
          markers: false,
        },
        y: -30,
        opacity: 1,
      })

      // Parallax effect on journey section
      gsap.to(".journey-item", {
        scrollTrigger: {
          trigger: ".journey-section",
          start: "top center",
          end: "bottom center",
          scrub: 2,
          markers: false,
        },
        y: (index) => (index % 2 === 0 ? 60 : -60),
      })

      // Enhanced glow pulse animation
      gsap.to(".surface-card-glow", {
        duration: 3,
        // cast to any to satisfy GSAP's keyframe-like array usage in TS
        boxShadow: ([
          "0 0 20px rgba(193, 154, 95, 0.2), 0 8px 32px rgba(193, 154, 95, 0.1)",
          "0 0 40px rgba(193, 154, 95, 0.4), 0 8px 32px rgba(193, 154, 95, 0.2)",
          "0 0 20px rgba(193, 154, 95, 0.2), 0 8px 32px rgba(193, 154, 95, 0.1)",
        ] as unknown) as any,
        repeat: -1,
      })

      // Floating animation for cards
      gsap.to(".floating-card", {
        duration: 4,
        y: -12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }, sectionRef)

    return () => {
      window.removeEventListener("pageshow", handlePageShow)
      ctx.revert()
    }
  }, [])

  return (
    <main ref={sectionRef} className="hero-shell relative overflow-hidden text-foreground">
      <div className="hero-glow-enhanced pointer-events-none absolute inset-0 opacity-75" />
      <HeroCanvas />

      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl"
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <div className="flex items-center gap-3">
            <div className="bg-brand grid size-10 place-content-center rounded-2xl text-sm font-bold text-primary-foreground shadow-lg shadow-emerald-950/10">
              AH
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">Aarogya Hope Foundation</p>
              <p className="text-muted-foreground text-xs">Transparent. Fast. Measurable.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline" className="rounded-full border-emerald-200 bg-card/80 backdrop-blur dark:border-emerald-900/40">
              <Link href="/dashboard/user">Impact Dashboard</Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </motion.header>

      <section className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 pb-20 pt-32 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:pt-36">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.65 }}
          className="space-y-8"
        >
          <div className="surface-card inline-flex items-center gap-2 rounded-full border-emerald-200/80 px-4 py-2 text-sm dark:border-emerald-900/40">
            <ShieldCheck className="text-brand size-4" />
            <span className="text-brand font-semibold">Trusted Giving</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-[color:var(--brand-warm)] font-semibold">Verified Impact</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-[color:var(--brand-warm)]/90 font-medium">Real Stories</span>
          </div>

          <div className="space-y-5">
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Build a Better India,
              <span className="text-brand block">One Verified Donation at a Time.</span>
            </h1>
            <p className="text-muted-foreground max-w-xl text-base leading-7 sm:text-lg">
              A new-age NGO platform with transparent projects, real-time impact updates, and beautiful
              donor experiences built for trust, speed, and scale.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="bg-brand text-primary-foreground shadow-lg shadow-emerald-950/10 hover:bg-brand-strong">
              <Link href="/donate">
                Donate Now <ArrowRight className="ml-1 size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-[color:var(--brand-warm)]/55 bg-card/70 text-foreground backdrop-blur hover:bg-[color:var(--brand-warm)]/12 dark:border-[color:var(--brand-warm)]/40">
              <Link href="/campaigns">Explore Campaigns</Link>
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <Card key={item.label} className="surface-card py-3">
                <CardHeader className="px-4 pb-1">
                  <CardTitle className="text-2xl font-extrabold">
                    <AnimatedCounter
                      value={item.value}
                      prefix={item.prefix}
                      suffix={item.suffix}
                    />
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground px-4 text-sm">{item.label}</CardContent>
              </Card>
            ))}
          </div>

          <ul className="grid gap-2 sm:grid-cols-2">
            {trustSignals.map((signal) => (
              <li key={signal} className="text-muted-foreground flex items-center gap-2 text-sm">
                <CheckCircle2 className="text-brand size-4" />
                {signal}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3.8 }}
            className="absolute -left-14 -top-8 h-32 w-32 rounded-full bg-[color:color-mix(in_oklab,var(--brand)_28%,transparent)] blur-2xl"
          />
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4.1 }}
            className="absolute left-12 top-24 h-24 w-24 rounded-full bg-[color:color-mix(in_oklab,var(--brand-warm)_30%,transparent)] blur-2xl"
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4.5 }}
            className="absolute -bottom-10 right-0 h-40 w-40 rounded-full bg-[color:color-mix(in_oklab,var(--brand-soft)_50%,transparent)] blur-3xl"
          />

          <div className="surface-card-glow floating-card relative overflow-hidden rounded-3xl p-6 shadow-[0_30px_80px_color-mix(in_oklab,var(--brand)_18%,transparent)]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Live Mission Control</h2>
              <span className="rounded-full bg-[color:var(--success)]/20 px-3 py-1 text-xs font-semibold text-[color:var(--success)]">
                Real-time
              </span>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-200/70 bg-secondary/55 p-4 dark:border-emerald-900/30">
                <p className="text-muted-foreground text-sm">Today&apos;s Meals Sponsored</p>
                <p className="text-brand mt-1 text-3xl font-extrabold">48,220</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-emerald-200/70 p-4 dark:border-emerald-900/30">
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">Global Donors</p>
                  <p className="mt-1 text-lg font-bold">34 Countries</p>
                </div>
                <div className="rounded-2xl border border-[color:var(--brand-warm)]/55 p-4 dark:border-[color:var(--brand-warm)]/24">
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">Fraud Detection</p>
                  <p className="mt-1 text-lg font-bold">99.98% Safe</p>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200/70 p-4 dark:border-emerald-900/30">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>Campaign Goal Progress</span>
                  <span className="font-semibold">82%</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "82%" }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    className="h-2 rounded-full bg-gradient-to-r from-[color:var(--brand)] via-[color:var(--brand-warm)] to-[color:var(--brand-strong)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="programs-section mx-auto w-full max-w-7xl px-6 pb-16 md:px-10">
        <div className="mb-8 flex items-center gap-3">
          <Users className="text-brand size-5" />
          <h3 className="text-2xl font-bold tracking-tight">Flagship Programs</h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              className="program-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeInUp}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Card className="surface-card h-full py-6 transition hover:-translate-y-1 hover:shadow-lg hover:golden-glow">
                <CardHeader className="space-y-3">
                  <program.icon className="text-brand size-6" />
                  <CardTitle className="text-xl font-bold">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">{program.body}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="journey-section mx-auto w-full max-w-7xl px-6 pb-16 md:px-10">
        <div className="mb-8 flex items-center gap-3">
          <CircleDashed className="text-[color:var(--brand-warm)] size-5" />
          <h3 className="text-2xl font-bold tracking-tight">How Trust Flows</h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {journeys.map((step, idx) => (
            <motion.div
              key={step.title}
              className="journey-item"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeInUp}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
            >
              <Card className="surface-card h-full py-6 transition hover:golden-glow">
                <CardHeader className="space-y-3">
                  <step.icon className="text-[color:var(--brand-warm)] size-6" />
                  <CardTitle className="text-xl font-bold">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">{step.body}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-20 md:px-10">
        <div className="surface-card rounded-3xl p-8 sm:p-10">
          <div className="mb-6 flex items-center gap-2 text-sm font-semibold">
            <MapPinned className="text-[color:var(--brand-warm)] size-4" />
            Multi-state deployment map snapshot
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["Maharashtra", "12 active programs"],
              ["Uttar Pradesh", "9 active programs"],
              ["Karnataka", "7 active programs"],
              ["Bihar", "6 active programs"],
            ].map(([state, value]) => (
              <div key={state} className="rounded-2xl border border-emerald-200/70 bg-card/65 p-4 dark:border-emerald-900/30">
                <p className="font-semibold">{state}</p>
                <p className="text-muted-foreground mt-1 text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mb-20 w-full max-w-7xl px-6 md:px-10">
        <div className="rounded-3xl border border-emerald-200/60 bg-gradient-to-r from-[color:var(--brand-strong)] via-[color:var(--brand)] to-[color:var(--brand-warm)] p-8 text-primary-foreground shadow-[0_30px_80px_color-mix(in_oklab,var(--brand)_16%,transparent)] sm:p-10 dark:border-emerald-900/30">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                <Globe className="size-3.5" />
                India + Global Giving
              </p>
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Donate via Razorpay in India or Stripe worldwide.
              </h3>
              <p className="mt-3 text-white/90">
                Get instant receipts, transparent usage updates, and measurable social outcomes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-background text-foreground hover:opacity-95">
                <Link href="/donate">
                  <BadgeIndianRupee className="mr-1 size-4" /> Start Donating
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/60 bg-transparent text-white hover:bg-white/10"
              >
                <Link href="/dashboard/user">View Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Active Campaigns Section */}
      <ActiveCampaigns />

      {/* Donation Types Section */}
      <DonationTypes />

      {/* Impact Stories Section */}
      <ImpactStories />

      {/* Recent Donors Feed */}
      <RecentDonors />

      {/* Get Involved Section */}
      <GetInvolved />
    </main>
  )
}
