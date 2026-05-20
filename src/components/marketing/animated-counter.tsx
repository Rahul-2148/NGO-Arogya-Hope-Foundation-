"use client"

import { useEffect, useMemo, useState } from "react"

interface AnimatedCounterProps {
  value: number
  durationMs?: number
  prefix?: string
  suffix?: string
}

export function AnimatedCounter({
  value,
  durationMs = 1800,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let frame = 0
    const totalFrames = Math.max(24, Math.floor(durationMs / 16))

    const tick = () => {
      frame += 1
      const progress = frame / totalFrames
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (frame < totalFrames) {
        requestAnimationFrame(tick)
      }
    }

    const raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [durationMs, value])

  const formatted = useMemo(() => display.toLocaleString("en-IN"), [display])

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
