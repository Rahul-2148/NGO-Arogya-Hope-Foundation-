"use client"

import { useEffect, useRef } from "react"

interface AnimatedCounterProps {
  value: number
  durationMs?: number
  prefix?: string
  suffix?: string
}

export function AnimatedCounter({
  value,
  durationMs = 1500,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const animatedRef = useRef(false)

  useEffect(() => {
    const el = spanRef.current
    if (!el || animatedRef.current) return

    let animationFrameId = 0
    let startTime = 0

    const updateCounter = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / durationMs, 1)

      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3)
      const currentVal = Math.round(value * eased)

      if (el) {
        el.textContent = `${prefix}${currentVal.toLocaleString("en-IN")}${suffix}`
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCounter)
      } else {
        animatedRef.current = true
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting && !animatedRef.current) {
          animationFrameId = requestAnimationFrame(updateCounter)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
      observer.disconnect()
    }
  }, [durationMs, prefix, suffix, value])

  return (
    <span ref={spanRef}>
      {prefix}0{suffix}
    </span>
  )
}
