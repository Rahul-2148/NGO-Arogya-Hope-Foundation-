"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { HeartHandshake, Code, Briefcase, BookOpen } from "lucide-react"

interface GetInvolvedOption {
  title: string
  description: string
  icon: React.ReactNode
  action: string
  href: string
}

const getInvolvedOptions: GetInvolvedOption[] = [
  {
    title: "Become a Volunteer",
    description:
      "Join our on-ground teams. Conduct awareness drives, help in events, support communities directly.",
    icon: <HeartHandshake className="size-6" />,
    action: "Explore Opportunities",
    href: "/volunteer",
  },
  {
    title: "Corporate Partnerships",
    description:
      "Collaborate with your company's CSR initiatives. Build customized programs for social impact.",
    icon: <Briefcase className="size-6" />,
    action: "Partner With Us",
    href: "/corporate-partners",
  },
  {
    title: "Tech & Skills",
    description:
      "Developers, designers, marketers - contribute your expertise to amplify our reach digitally.",
    icon: <Code className="size-6" />,
    action: "Get Involved",
    href: "/tech-volunteers",
  },
  {
    title: "Internships & Careers",
    description:
      "Build a career while creating impact. Join our growing team of passionate changemakers.",
    icon: <BookOpen className="size-6" />,
    action: "Apply Now",
    href: "/careers",
  },
]

export function GetInvolved() {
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
        <h2 className="text-3xl font-bold tracking-tight mb-4">Get Involved</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          There are many ways to contribute beyond donations. Share your time, skills, or influence.
        </p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {getInvolvedOptions.map((option, idx) => (
          <motion.div
            key={option.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <Card className="surface-card group h-full flex flex-col transition-all hover:golden-glow">
              <CardHeader className="space-y-3">
                <div className="rounded-full bg-[color:var(--brand-warm)]/20 w-fit p-3 text-[color:var(--brand-warm)]">
                  {option.icon}
                </div>
                <CardTitle className="text-lg font-bold">{option.title}</CardTitle>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col gap-4">
                <p className="text-muted-foreground text-sm flex-1">{option.description}</p>
                <Button
                  asChild
                  className="w-full bg-brand text-primary-foreground hover:bg-brand-strong"
                >
                  <Link href={option.href}>{option.action}</Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* CTA Banner */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 rounded-3xl border border-emerald-200/60 bg-gradient-to-r from-[color:var(--brand)]/10 to-[color:var(--brand-warm)]/10 p-8 md:p-12 text-center dark:border-emerald-900/30"
      >
        <h3 className="text-2xl font-bold mb-3">Ready to Make a Difference?</h3>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          {`Your contribution—whether time, money, or skills—helps us serve communities better. Let's build change together.`}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button asChild size="lg" className="bg-brand text-primary-foreground hover:bg-brand-strong">
            <Link href="/donate">Donate Now</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-brand text-brand hover:bg-brand/10">
            <Link href="/volunteer">Volunteer Today</Link>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
