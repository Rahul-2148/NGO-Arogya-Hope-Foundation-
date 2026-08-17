"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationId = 0
    let isVisible = true
    let isTabActive = !document.hidden

    // Scene setup
    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      70,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      1000
    )
    camera.position.z = 45

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    })

    // Cap pixel ratio to 1.75 for maximum sharpness while slashing GPU fillrate cost on 4K/retina
    const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 1.75)
    renderer.setPixelRatio(dpr)
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Create particle system
    const particleCount = 180
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)

    // Pre-calculate natural 3D distribution
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 160
      positions[i + 1] = (Math.random() - 0.5) * 120
      positions[i + 2] = (Math.random() - 0.5) * 80

      // Golden to Emerald green gradient
      const ratio = (i / 3) / particleCount
      if (ratio < 0.5) {
        // Warm Gold
        colors[i] = 0.82 + ratio * 0.2
        colors[i + 1] = 0.65 + ratio * 0.15
        colors[i + 2] = 0.35
      } else {
        // Emerald Green
        colors[i] = 0.25 + (1 - ratio) * 0.15
        colors[i + 1] = 0.82 - (ratio - 0.5) * 0.15
        colors[i + 2] = 0.45
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 2.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Smooth mouse parallax using lerp (zero GSAP overhead or memory garbage)
    let mouseX = 0
    let mouseY = 0
    let targetRotationX = 0
    let targetRotationY = 0

    const handleMouseMove = (e: MouseEvent) => {
      const halfW = window.innerWidth * 0.5
      const halfH = window.innerHeight * 0.5
      mouseX = (e.clientX - halfW) / halfW
      mouseY = (e.clientY - halfH) / halfH
    }
    window.addEventListener("mousemove", handleMouseMove, { passive: true })

    // Animation Loop with 0 CPU array mutations
    const animate = (timestamp: number) => {
      if (!isVisible || !isTabActive) {
        animationId = 0
        return
      }

      const time = timestamp * 0.001

      // Smooth lerp rotation towards mouse
      targetRotationX += (mouseY * 0.35 - targetRotationX) * 0.05
      targetRotationY += (mouseX * 0.35 - targetRotationY) * 0.05

      // Constant gentle orbital rotation + mouse parallax
      particles.rotation.x = time * 0.02 + targetRotationX
      particles.rotation.y = time * 0.035 + targetRotationY
      particles.rotation.z = Math.sin(time * 0.1) * 0.05

      renderer.render(scene, camera)
      animationId = requestAnimationFrame(animate)
    }

    const startLoop = () => {
      if (!animationId && isVisible && isTabActive) {
        animationId = requestAnimationFrame(animate)
      }
    }

    const stopLoop = () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
        animationId = 0
      }
    }

    // Start rendering
    startLoop()

    // Pause rendering when hero is scrolled out of viewport (0% GPU usage on rest of page)
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        isVisible = entry.isIntersecting
        if (isVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(container)

    // Pause when browser tab is inactive
    const handleVisibilityChange = () => {
      isTabActive = !document.hidden
      if (isTabActive) {
        startLoop()
      } else {
        stopLoop()
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange)

    // Throttled Resize handling
    let resizeTimeout: ReturnType<typeof setTimeout>
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        if (!containerRef.current) return
        const width = containerRef.current.clientWidth
        const height = containerRef.current.clientHeight
        camera.aspect = width / Math.max(height, 1)
        camera.updateProjectionMatrix()
        renderer.setSize(width, height)
      }, 100)
    }
    window.addEventListener("resize", handleResize, { passive: true })

    return () => {
      stopLoop()
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      clearTimeout(resizeTimeout)
      observer.disconnect()

      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-70 mix-blend-normal dark:opacity-50 dark:mix-blend-screen"
      style={{ willChange: "transform", transform: "translateZ(0)" }}
    />
  )
}
