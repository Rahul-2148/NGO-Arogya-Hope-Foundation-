"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Heart } from "lucide-react"
import { useEffect, useState } from "react"

interface Donor {
  id: string
  name: string
  amount: number
  campaign: string
  time: string
  initials: string
  color: string
}

const initialDonors: Donor[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    amount: 5000,
    campaign: "Education Fund",
    time: "2 min ago",
    initials: "RK",
    color: "bg-emerald-500",
  },
  {
    id: "2",
    name: "Priya Singh",
    amount: 10000,
    campaign: "Health Camp",
    time: "5 min ago",
    initials: "PS",
    color: "bg-blue-500",
  },
  {
    id: "3",
    name: "Amit Patel",
    amount: 2500,
    campaign: "Relief Fund",
    time: "8 min ago",
    initials: "AP",
    color: "bg-orange-500",
  },
  {
    id: "4",
    name: "Neha Gupta",
    amount: 15000,
    campaign: "Livelihood",
    time: "12 min ago",
    initials: "NG",
    color: "bg-pink-500",
  },
  {
    id: "5",
    name: "Vikram Sharma",
    amount: 7500,
    campaign: "Education Fund",
    time: "15 min ago",
    initials: "VS",
    color: "bg-purple-500",
  },
  {
    id: "6",
    name: "Ananya Verma",
    amount: 3500,
    campaign: "Health Camp",
    time: "18 min ago",
    initials: "AV",
    color: "bg-cyan-500",
  },
]

export function RecentDonors() {
  const [donors, setDonors] = useState(initialDonors)

  useEffect(() => {
    // Simulate new donors coming in
    const interval = setInterval(() => {
      if (document.hidden) return

      const names = ["Rohan", "Divya", "Anil", "Maya", "Suresh", "Meera", "Karan", "Sneha"]
      const campaigns = ["Education Fund", "Health Camp", "Relief Fund", "Livelihood", "Disaster Aid"]
      const randomName = names[Math.floor(Math.random() * names.length)]
      const randomAmount = [2500, 5000, 7500, 10000, 15000][Math.floor(Math.random() * 5)]

      const newDonor: Donor = {
        id: Date.now().toString(),
        name: randomName,
        amount: randomAmount,
        campaign: campaigns[Math.floor(Math.random() * campaigns.length)],
        time: "now",
        initials: randomName.slice(0, 2).toUpperCase(),
        color: [
          "bg-emerald-500",
          "bg-blue-500",
          "bg-orange-500",
          "bg-pink-500",
          "bg-purple-500",
        ][Math.floor(Math.random() * 5)],
      }

      setDonors((prev) => [newDonor, ...prev.slice(0, 5)])
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const fadeInRight = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-6 pb-16 md:px-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInRight}
        transition={{ duration: 0.6 }}
      >
        <Card className="surface-card overflow-hidden">
          <CardHeader className="border-b border-border pb-6">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[color:var(--brand-warm)]/20 p-3">
                <Users className="text-[color:var(--brand-warm)] size-5" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">Live Donor Feed</CardTitle>
                <p className="text-muted-foreground text-sm mt-1">
                  Generosity in action - see donations pouring in real-time
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="divide-y divide-border max-h-96 overflow-y-auto">
              {donors.map((donor, idx) => (
                <motion.div
                  key={donor.id}
                  initial={idx === 0 ? { opacity: 0, y: -10 } : {}}
                  animate={idx === 0 ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors group"
                >
                  {/* Avatar */}
                  <div className={`${donor.color} flex-shrink-0 rounded-full w-10 h-10 flex items-center justify-center text-white font-semibold text-sm`}>
                    {donor.initials}
                  </div>

                  {/* Donor info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{donor.name}</p>
                    <p className="text-muted-foreground text-xs">{donor.campaign}</p>
                  </div>

                  {/* Amount and time */}
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <div className="flex items-center gap-1 font-bold text-[color:var(--brand-warm)]">
                      <Heart className="size-3 fill-current" />
                      <span>₹{donor.amount.toLocaleString()}</span>
                    </div>
                    <p className="text-muted-foreground text-xs">{donor.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInRight}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-6 text-center text-sm text-muted-foreground"
      >
        <p>
          Join thousands of donors making a difference.{" "}
          <span className="font-semibold text-foreground">Your donation appears here!</span>
        </p>
      </motion.div>
    </section>
  )
}
