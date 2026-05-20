"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Check, Zap, Calendar, Gift } from "lucide-react"

interface DonationType {
  type: "once" | "monthly" | "annual"
  title: string
  description: string
  icon: React.ReactNode
  benefits: string[]
  highlight?: boolean
}

const donationTypes: DonationType[] = [
  {
    type: "once",
    title: "One-Time Donation",
    description: "Make an immediate impact",
    icon: <Gift className="size-6" />,
    benefits: [
      "Instant fund deployment",
      "Tax deduction (80G)",
      "Instant receipt",
      "Full transparency report",
    ],
  },
  {
    type: "monthly",
    title: "Monthly Giving",
    description: "Sustained impact over time",
    icon: <Calendar className="size-6" />,
    benefits: [
      "Recurring automatic transfers",
      "Priority impact updates",
      "Tax benefits (80G)",
      "Monthly impact reports",
      "Cancel anytime",
    ],
    highlight: true,
  },
  {
    type: "annual",
    title: "Annual Commitment",
    description: "Deep, long-term support",
    icon: <Zap className="size-6" />,
    benefits: [
      "Maximum tax optimization",
      "VIP donor recognition",
      "Annual impact summit invite",
      "Quarterly detailed reports",
      "Direct contact access",
    ],
  },
]

export function DonationTypes() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-6 pb-20 md:px-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          Choose Your Way to Give
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Whether you give once, monthly, or annually, every rupee creates measurable change. Select the option that works best for you.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {donationTypes.map((type, idx) => (
          <motion.div
            key={type.type}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={type.highlight ? "overflow-visible" : ""}
          >
            <Card
              className={`relative h-full transition-all ${
                type.highlight
                  ? "surface-card-glow border-[color:var(--brand-warm)]/60 md:scale-105 overflow-visible"
                  : "surface-card hover:golden-glow"
              }`}
            >
              {type.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-block rounded-full bg-[color:var(--brand-warm)] px-4 py-1 text-xs font-bold text-white">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <CardHeader className="space-y-4 pt-8">
                <div className="flex items-center gap-3 text-[color:var(--brand-warm)]">
                  {type.icon}
                  <CardTitle className="text-xl font-bold">{type.title}</CardTitle>
                </div>
                <p className="text-muted-foreground text-sm">{type.description}</p>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {type.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="text-brand mt-0.5 size-4 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={`w-full ${
                    type.highlight
                      ? "bg-brand-warm text-white hover:bg-[color:var(--brand-warm)]/90"
                      : "bg-brand text-primary-foreground hover:bg-brand-strong"
                  }`}
                >
                  <Link href={`/donate?type=${type.type}`}>
                    Start {type.title}
                  </Link>
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  All donations are{" "}
                  <span className="font-semibold">80G tax-eligible</span>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-16 rounded-3xl border border-emerald-200/60 bg-gradient-to-r from-[color:var(--brand)]/10 to-[color:var(--brand-warm)]/10 p-8 md:p-10 dark:border-emerald-900/30"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="mb-2 text-2xl font-bold">Direct Payment Options</h3>
            <p className="text-muted-foreground">
              Pay via UPI, Cards, Net Banking, or WhatsApp. All secure & 100% verified.
            </p>
          </div>
          <Button asChild size="lg" className="bg-brand text-primary-foreground hover:bg-brand-strong md:w-auto">
            <Link href="/donate">Explore Payment Options</Link>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
