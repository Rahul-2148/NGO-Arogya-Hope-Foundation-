"use client"

import { usePathname } from "next/navigation"
import { NgoHome } from "@/components/marketing/ngo-home"

export default function Home() {
  const pathname = usePathname()

  return <NgoHome key={pathname} />
}
