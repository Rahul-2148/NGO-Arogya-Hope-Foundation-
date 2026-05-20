"use client"

import { motion } from "framer-motion"
import { TrendingUp, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Campaign {
  id: string
  title: string
  description: string
  raised: number
  goal: number
  daysLeft: number
  beneficiaries: number
  image?: string
}

const campaigns: Campaign[] = [
  {
    id: "1",
    title: "Daily Meals for 10,000 Children",
    description: "Provide nutritious meals to underprivileged children in 5 states",
    raised: 2245627,
    goal: 5000000,
    daysLeft: 45,
    beneficiaries: 10000,
  },
  {
    id: "2",
    title: "Medical Aid for Tribal Villages",
    description: "Set up health camps and provide free medical treatment",
    raised: 1800150,
    goal: 5000000,
    daysLeft: 30,
    beneficiaries: 5000,
  },
  {
    id: "3",
    title: "Education Support Program",
    description: "Scholarships and learning materials for 5,000 students",
    raised: 4315350,
    goal: 5000000,
    daysLeft: 7,
    beneficiaries: 5000,
  },
]

export function ActiveCampaigns() {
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
        className="mb-12"
      >
        <div className="mb-4 flex items-center gap-3">
          <TrendingUp className="text-[color:var(--brand-warm)] size-6" />
          <h2 className="text-3xl font-bold tracking-tight">Active Fundraising Campaigns</h2>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Support our ongoing initiatives and make a direct impact on the lives of communities in need.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {campaigns.map((campaign, idx) => {
          const percentage = Math.round((campaign.raised / campaign.goal) * 100)
          return (
            <motion.div
              key={campaign.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="surface-card group h-full transition-all hover:golden-glow">
                <CardHeader className="space-y-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg font-bold">{campaign.title}</CardTitle>
                    <span className="rounded-full bg-[color:var(--brand-warm)]/20 px-2 py-1 text-xs font-semibold text-[color:var(--brand-warm)]">
                      {campaign.daysLeft} Days
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">{campaign.description}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold">
                        {percentage}% Raised
                      </span>
                      <span className="text-muted-foreground">
                        ₹{(campaign.goal - campaign.raised) / 100000}L left
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-[color:var(--brand)] via-[color:var(--brand-warm)] to-[color:var(--brand-strong)]"
                      />
                    </div>
                  </div>

                  {/* Amount raised */}
                  <div className="rounded-2xl border border-emerald-200/70 bg-secondary/30 p-3 dark:border-emerald-900/30">
                    <p className="text-muted-foreground text-xs uppercase tracking-wide">Amount Raised</p>
                    <p className="text-2xl font-bold">
                      ₹{(campaign.raised / 100000).toFixed(2)}L
                    </p>
                    <p className="text-muted-foreground text-xs">of ₹{(campaign.goal / 100000).toFixed(1)}L goal</p>
                  </div>

                  {/* Beneficiaries */}
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="text-brand size-4" />
                    <span className="text-muted-foreground">
                      <span className="font-semibold text-foreground">{campaign.beneficiaries.toLocaleString()}</span> beneficiaries
                    </span>
                  </div>

                  <Button asChild className="w-full bg-brand text-primary-foreground hover:bg-brand-strong">
                    <Link href="/donate">Contribute Now</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-8 text-center">
        <Button asChild variant="outline" className="border-brand text-brand hover:bg-brand/10">
          <Link href="/campaigns">View All Campaigns</Link>
        </Button>
      </div>
    </section>
  )
}
