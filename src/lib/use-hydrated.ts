"use client"

import { useEffect, useSyncExternalStore } from "react"

let hydrated = false
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return hydrated
}

function getServerSnapshot() {
  return false
}

export function useHydrated() {
  const isHydrated = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    if (hydrated) {
      return
    }

    hydrated = true
    listeners.forEach((listener) => listener())
  }, [])

  return isHydrated
}