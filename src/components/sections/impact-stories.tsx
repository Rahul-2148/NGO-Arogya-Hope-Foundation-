"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Image as ImageIcon, Play, ArrowRight } from "lucide-react"

interface ImpactStory {
  id: string
  title: string
  description: string
  impact: string
  image?: string
  video?: string
  category: "education" | "health" | "livelihood" | "relief"
}

const stories: ImpactStory[] = [
  {
    id: "1",
    title: "From Zero to Scholar",
    description: "Aarav went from living in streets to topping his class with our education program",
    impact: "1 child's life transformed",
    category: "education",
  },
  {
    id: "2",
    title: "Mobile Clinic Saves Lives",
    description: "Our health camps reached 5,000 villagers in remote Chhattisgarh",
    impact: "500+ free medical checkups",
    category: "health",
  },
  {
    id: "3",
    title: "From Homeless to Employed",
    description: "Skill training program placed 50 individuals in dignified jobs",
    impact: "50 people employed",
    category: "livelihood",
  },
  {
    id: "4",
    title: "Disaster Relief in Action",
    description: "Emergency aid reached flood-affected families within 24 hours",
    impact: "2,000+ families supported",
    category: "relief",
  },
  {
    id: "5",
    title: "Girl Power - Education",
    description: "Breaking barriers: 200 girls now study freely with our scholarship",
    impact: "200 girls in school",
    category: "education",
  },
  {
    id: "6",
    title: "Healthcare Access Achieved",
    description: "Free vaccination drive covered all children in 10 villages",
    impact: "1,500+ children vaccinated",
    category: "health",
  },
]

const categoryColors: Record<string, { bg: string; text: string }> = {
  education: {
    bg: "bg-blue-500/20 dark:bg-blue-900/20",
    text: "text-blue-600 dark:text-blue-400",
  },
  health: {
    bg: "bg-red-500/20 dark:bg-red-900/20",
    text: "text-red-600 dark:text-red-400",
  },
  livelihood: {
    bg: "bg-green-500/20 dark:bg-green-900/20",
    text: "text-green-600 dark:text-green-400",
  },
  relief: {
    bg: "bg-orange-500/20 dark:bg-orange-900/20",
    text: "text-orange-600 dark:text-orange-400",
  },
}

export function ImpactStories() {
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
          <ImageIcon className="text-[color:var(--brand)] size-6" />
          <h2 className="text-3xl font-bold tracking-tight">Impact Stories & Gallery</h2>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Real stories of transformation. See how your donations create lasting change in communities.
        </p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {stories.map((story, idx) => {
          const color = categoryColors[story.category]
          return (
            <motion.div
              key={story.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Card className="surface-card group relative h-full overflow-hidden transition-all hover:golden-glow cursor-pointer">
                {/* Background placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--brand)]/10 to-[color:var(--brand-warm)]/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Play button overlay for video stories */}
                {story.video && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="rounded-full bg-white/90 p-4">
                      <Play className="size-6 text-brand fill-brand" />
                    </div>
                  </div>
                )}

                <CardContent className="relative z-20 p-6 space-y-4">
                  {/* Category badge */}
                  <div className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${color.bg} ${color.text}`}>
                    {story.category}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold leading-tight">{story.title}</h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {story.description}
                  </p>

                  {/* Impact highlight */}
                  <div className="rounded-2xl border border-[color:var(--brand)]/30 bg-[color:var(--brand)]/5 p-3">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Impact</p>
                    <p className="text-sm font-bold text-brand">{story.impact}</p>
                  </div>

                  {/* Read more link */}
                  <Button
                    asChild
                    variant="ghost"
                    className="group/btn w-full justify-start pl-0 text-brand hover:text-brand-warm hover:bg-transparent"
                  >
                    <Link href={`/stories/${story.id}`}>
                      Read Full Story{" "}
                      <ArrowRight className="ml-2 size-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-10 text-center">
        <Button asChild variant="outline" className="border-brand text-brand hover:bg-brand/10">
          <Link href="/gallery">View Gallery & Videos</Link>
        </Button>
      </div>
    </section>
  )
}
