"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationConfig {
  selectors?: string[]
  parallaxElements?: Array<{ selector: string; speed: number }>
  revealElements?: string[]
}

export function useScrollAnimations(config: ScrollAnimationConfig = {}) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Parallax animations
      config.parallaxElements?.forEach(({ selector, speed }) => {
        const elements = containerRef.current?.querySelectorAll(selector)
        elements?.forEach((element) => {
          gsap.to(element, {
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 20%",
              scrub: speed,
              markers: false,
            },
            y: () => {
              return -100 * speed
            },
            opacity: 1,
          })
        })
      })

      // Scroll reveal animations
      config.revealElements?.forEach((selector) => {
        const elements = containerRef.current?.querySelectorAll(selector)
        elements?.forEach((element) => {
          gsap.fromTo(
            element,
            {
              opacity: 0,
              y: 60,
              filter: "blur(10px)",
            },
            {
              scrollTrigger: {
                trigger: element,
                start: "top 85%",
                end: "top 50%",
                scrub: false,
                markers: false,
              },
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.8,
              ease: "power3.out",
            }
          )
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [config])

  return containerRef
}

export function ScrollRevealSection({
  children,
  className = "",
  revealElements = [],
  parallaxElements = [],
}: {
  children: React.ReactNode
  className?: string
  revealElements?: string[]
  parallaxElements?: Array<{ selector: string; speed: number }>
}) {
  const ref = useScrollAnimations({
    revealElements,
    parallaxElements,
  })

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export function ScrollTriggerAnimation({
  children,
  trigger,
  start = "top 80%",
  end = "bottom 20%",
  markers = false,
  scrub = false,
  animation = {},
}: {
  children: React.ReactNode
  trigger?: string
  start?: string
  end?: string
  markers?: boolean
  scrub?: number | boolean
  animation?: Record<string, unknown>
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const animationFrom: Record<string, unknown> = {
      opacity: 0,
      y: 40,
    }
    const animationTo: Record<string, unknown> = {
      opacity: 1,
      y: 0,
    }

    Object.entries(animation).forEach(([k, v]) => {
      const value = v as Record<string, unknown> | unknown
      if (
        typeof value === "object" &&
        value !== null &&
        "from" in value &&
        "to" in value
      ) {
        animationFrom[k] = (value as { from: unknown }).from
        animationTo[k] = (value as { to: unknown }).to
      } else {
        animationFrom[k] = value
        animationTo[k] = value
      }
    })

    gsap.fromTo(
      ref.current,
      animationFrom,
      {
        scrollTrigger: {
          trigger: trigger || ref.current,
          start,
          end,
          markers,
          scrub,
        },
        ...animationTo,
        duration: 0.8,
        ease: "power3.out",
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [trigger, start, end, markers, scrub, animation])

  return <div ref={ref}>{children}</div>
}
