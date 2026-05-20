"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import * as THREE from "three"

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const particlesRef = useRef<THREE.Points | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    camera.position.z = 50

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    })
    rendererRef.current = renderer
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Create particle system
    const particleCount = 200
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)

    // Generate random particles with golden-green gradient
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 200
      positions[i + 1] = (Math.random() - 0.5) * 200
      positions[i + 2] = (Math.random() - 0.5) * 200

      // Golden to green gradient
      const iColor = i / 3
      const ratio = iColor / particleCount
      if (ratio < 0.5) {
        // Golden
        colors[i] = 0.76 + ratio // R
        colors[i + 1] = 0.6 + ratio * 0.2 // G
        colors[i + 2] = 0.37 // B
      } else {
        // Green
        colors[i] = 0.29 + (1 - ratio) * 0.2 // R
        colors[i + 1] = 0.87 - (ratio - 0.5) * 0.2 // G
        colors[i + 2] = 0.47 // B
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)
    particlesRef.current = particles

    // Store initial positions for animation
    const positionAttribute = geometry.getAttribute("position") as THREE.BufferAttribute
    const initialPositions = new Float32Array(positionAttribute.array as ArrayLike<number>)

    // Animation loop
    let animationId: number
    const timer = new THREE.Timer()
    timer.connect(document)

    const animate = (timestamp: number) => {
      animationId = requestAnimationFrame(animate)
      timer.update(timestamp)
      const time = timer.getElapsed()

      // Rotate particles
      particles.rotation.x = time * 0.028
      particles.rotation.y = time * 0.042
      particles.rotation.z = time * 0.014

      // Animate particle positions with sine wave
      const pos = positionAttribute.array as Float32Array
      for (let i = 0; i < particleCount * 3; i += 3) {
        pos[i] = initialPositions[i] + Math.sin(time * 0.3 + i) * 7
        pos[i + 1] = initialPositions[i + 1] + Math.cos(time * 0.4 + i) * 7
        pos[i + 2] = initialPositions[i + 2] + Math.sin(time * 0.25 + i) * 4
      }
      positionAttribute.needsUpdate = true

      // Fade in/out opacity
      const opacityValue = 0.5 + Math.sin(time * 0.5) * 0.2
      material.opacity = opacityValue

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener("resize", handleResize)

    // Handle mouse move for parallax
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = -(e.clientY / window.innerHeight) * 2 + 1

      gsap.to(particles.rotation, {
        x: y * 0.7,
        y: x * 0.7,
        duration: 1,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationId)
      timer.dispose()
      renderer.dispose()
      geometry.dispose()
      material.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 opacity-70 mix-blend-normal dark:opacity-40 dark:mix-blend-screen"
    />
  )
}
