'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Gauge, Orbit, Sparkles, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type Vec3 = {
  x: number
  y: number
  z: number
}

type Cluster = {
  id: string
  title: string
  tagline: string
  description: string
  color: string
  position: Vec3
  algorithms: string[]
  metrics: ClusterMetrics
}

type ClusterMetrics = {
  timeComplexity: number
  spaceComplexity: number
  operations: number
  visitedNodes: number
  swaps: number
}

type Star = {
  offset: Vec3
  size: number
  phase: number
  twinkle: number
}

type Dust = {
  base: Vec3
  point: Vec3
  velocity: Vec3
  size: number
  alpha: number
}

type GalaxyStar = {
  radius: number
  arm: number
  phase: number
  drift: number
  size: number
  alpha: number
  zJitter: number
}

type LanePoint = {
  position: Vec3
  distance: number
}

type Lane = {
  from: number
  to: number
  points: LanePoint[]
  totalDistance: number
}

type LaneParticle = {
  laneIndex: number
  t: number
  direction: 1 | -1
  speed: number
  size: number
  shiftX: number
  shiftY: number
  vx: number
  vy: number
  prevX: number | null
  prevY: number | null
}

type QualityTier = 'high' | 'medium' | 'low'

type QualityPreset = {
  starsPerCluster: number
  dustCount: number
  galaxyStarCount: number
  laneSegments: number
  laneParticlesPerLane: number
  nebulaScale: number
  nebulaUpdateRate: number
  trailFade: number
  bloomStrength: number
  bloomBlur: number
  godRayCount: number
}

const QUALITY_PRESETS: Record<QualityTier, QualityPreset> = {
  high: {
    starsPerCluster: 64,
    dustCount: 360,
    galaxyStarCount: 620,
    laneSegments: 72,
    laneParticlesPerLane: 7,
    nebulaScale: 0.48,
    nebulaUpdateRate: 2,
    trailFade: 0.14,
    bloomStrength: 0.85,
    bloomBlur: 8,
    godRayCount: 24,
  },
  medium: {
    starsPerCluster: 42,
    dustCount: 230,
    galaxyStarCount: 360,
    laneSegments: 52,
    laneParticlesPerLane: 4,
    nebulaScale: 0.38,
    nebulaUpdateRate: 3,
    trailFade: 0.2,
    bloomStrength: 0.65,
    bloomBlur: 6,
    godRayCount: 16,
  },
  low: {
    starsPerCluster: 22,
    dustCount: 120,
    galaxyStarCount: 200,
    laneSegments: 36,
    laneParticlesPerLane: 2,
    nebulaScale: 0.3,
    nebulaUpdateRate: 5,
    trailFade: 0.27,
    bloomStrength: 0.5,
    bloomBlur: 4,
    godRayCount: 10,
  },
}

const clusters: Cluster[] = [
  {
    id: 'sorting',
    title: 'Sorting Nebula',
    tagline: 'Order from chaos',
    description:
      'Visualize comparisons, swaps, and partitioning patterns with algorithm-level granularity.',
    color: '#22d3ee',
    position: { x: -190, y: 32, z: -80 },
    algorithms: ['Bubble', 'Merge', 'Quick', 'Heap'],
    metrics: {
      timeComplexity: 0.73,
      spaceComplexity: 0.31,
      operations: 0.82,
      visitedNodes: 0.56,
      swaps: 0.92,
    },
  },
  {
    id: 'graphs',
    title: 'Graph Cluster',
    tagline: 'Traverse connected worlds',
    description:
      'Follow BFS, DFS, and shortest-path waves as they propagate through weighted connections.',
    color: '#818cf8',
    position: { x: 36, y: -112, z: 50 },
    algorithms: ['BFS', 'DFS', 'Dijkstra', 'A*'],
    metrics: {
      timeComplexity: 0.64,
      spaceComplexity: 0.58,
      operations: 0.61,
      visitedNodes: 0.94,
      swaps: 0.22,
    },
  },
  {
    id: 'dp',
    title: 'DP Core',
    tagline: 'Reuse optimal substructure',
    description:
      'Watch subproblem states converge and memoized paths collapse computation exponentially.',
    color: '#f472b6',
    position: { x: 256, y: -8, z: -42 },
    algorithms: ['Knapsack', 'LCS', 'Edit Distance', 'Coin Change'],
    metrics: {
      timeComplexity: 0.49,
      spaceComplexity: 0.83,
      operations: 0.74,
      visitedNodes: 0.68,
      swaps: 0.14,
    },
  },
  {
    id: 'trees',
    title: 'Tree Frontier',
    tagline: 'Hierarchies in motion',
    description:
      'Explore balancing, traversals, and branching decisions with layered structural views.',
    color: '#4ade80',
    position: { x: -24, y: 172, z: 94 },
    algorithms: ['BST', 'AVL', 'Segment Tree', 'Trie'],
    metrics: {
      timeComplexity: 0.53,
      spaceComplexity: 0.49,
      operations: 0.56,
      visitedNodes: 0.73,
      swaps: 0.34,
    },
  },
]

const universeEdges: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [0, 2],
  [1, 3],
]

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smoothstep = (t: number) => t * t * (3 - 2 * t)

const createRng = (seed: number) => () => {
  let t = (seed += 0x6d2b79f5)
  t = Math.imul(t ^ (t >>> 15), t | 1)
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const colorMemo = new Map<string, { r: number; g: number; b: number }>()
const toRgb = (hex: string) => {
  if (colorMemo.has(hex)) return colorMemo.get(hex)!
  const clean = hex.replace('#', '')
  const rgb = {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  }
  colorMemo.set(hex, rgb)
  return rgb
}

const withRgbAlpha = (color: string, alpha: number) => {
  const safe = clamp(alpha, 0, 1)
  const match = color.match(/^rgba?\(([^)]+)\)$/i)
  if (!match) return color
  const parts = match[1]
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
  if (parts.length < 3) return color
  const [r, g, b] = parts
  return `rgba(${r}, ${g}, ${b}, ${safe})`
}

const withAlpha = (color: string, alpha: number) => {
  if (color.startsWith('rgb')) {
    return withRgbAlpha(color, alpha)
  }
  if (!color.startsWith('#')) {
    return color
  }
  const c = toRgb(color)
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${clamp(alpha, 0, 1)})`
}

const mixHex = (a: string, b: string, t: number) => {
  const ca = toRgb(a)
  const cb = toRgb(b)
  const r = Math.round(lerp(ca.r, cb.r, t))
  const g = Math.round(lerp(ca.g, cb.g, t))
  const bl = Math.round(lerp(ca.b, cb.b, t))
  return `rgb(${r}, ${g}, ${bl})`
}

const rotatePoint = (point: Vec3, rotX: number, rotY: number): Vec3 => {
  const cosY = Math.cos(rotY)
  const sinY = Math.sin(rotY)
  const x1 = point.x * cosY - point.z * sinY
  const z1 = point.x * sinY + point.z * cosY

  const cosX = Math.cos(rotX)
  const sinX = Math.sin(rotX)
  const y2 = point.y * cosX - z1 * sinX
  const z2 = point.y * sinX + z1 * cosX

  return { x: x1, y: y2, z: z2 }
}

const bezier3 = (p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3, t: number): Vec3 => {
  const it = 1 - t
  const it2 = it * it
  const t2 = t * t
  const b0 = it2 * it
  const b1 = 3 * it2 * t
  const b2 = 3 * it * t2
  const b3 = t2 * t
  return {
    x: b0 * p0.x + b1 * p1.x + b2 * p2.x + b3 * p3.x,
    y: b0 * p0.y + b1 * p1.y + b2 * p2.y + b3 * p3.y,
    z: b0 * p0.z + b1 * p1.z + b2 * p2.z + b3 * p3.z,
  }
}

const fract = (value: number) => value - Math.floor(value)

const hash2 = (x: number, y: number, seed: number) => {
  const sinSeed = x * 127.1 + y * 311.7 + seed * 74.7
  return fract(Math.sin(sinSeed) * 43758.5453123)
}

const valueNoise = (x: number, y: number, seed: number) => {
  const x0 = Math.floor(x)
  const y0 = Math.floor(y)
  const x1 = x0 + 1
  const y1 = y0 + 1
  const sx = smoothstep(x - x0)
  const sy = smoothstep(y - y0)
  const n00 = hash2(x0, y0, seed)
  const n10 = hash2(x1, y0, seed)
  const n01 = hash2(x0, y1, seed)
  const n11 = hash2(x1, y1, seed)
  return lerp(lerp(n00, n10, sx), lerp(n01, n11, sx), sy)
}

const fbm = (x: number, y: number, seed: number, octaves = 4) => {
  let value = 0
  let amp = 0.5
  let freq = 1
  let total = 0
  for (let i = 0; i < octaves; i++) {
    value += valueNoise(x * freq, y * freq, seed + i * 17.19) * amp
    total += amp
    amp *= 0.52
    freq *= 2.02
  }
  return total > 0 ? value / total : 0
}

const curlNoise = (x: number, y: number, seed: number) => {
  const eps = 0.012
  const n1 = fbm(x, y + eps, seed, 3)
  const n2 = fbm(x, y - eps, seed, 3)
  const n3 = fbm(x + eps, y, seed, 3)
  const n4 = fbm(x - eps, y, seed, 3)
  return { x: (n1 - n2) / (2 * eps), y: -(n3 - n4) / (2 * eps) }
}

const getSignal = (cluster: Cluster) => {
  const m = cluster.metrics
  return (
    m.timeComplexity * 0.24 +
    m.spaceComplexity * 0.19 +
    m.operations * 0.27 +
    m.visitedNodes * 0.16 +
    m.swaps * 0.14
  )
}

function PortalMiniWorld({ cluster }: { cluster: Cluster }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 1
    let height = 1
    let dpr = 1
    let rafId = 0
    const ringNodes = Array.from({ length: 20 }, (_, i) => ({
      x: Math.cos((i / 20) * Math.PI * 2),
      y: Math.sin((i / 20) * Math.PI * 2),
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      const t = time * 0.001
      const cx = width * 0.5
      const cy = height * 0.52
      ctx.clearRect(0, 0, width, height)
      const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, width * 0.58)
      bg.addColorStop(0, withAlpha(cluster.color, 0.22))
      bg.addColorStop(1, 'rgba(2, 6, 23, 0.92)')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'

      if (cluster.id === 'sorting') {
        for (let i = 0; i < 16; i++) {
          const x = cx - 150 + i * 20
          const h = 28 + ((i * 17) % 74)
          const wave = Math.sin(t * 2.2 + i * 0.42) * 16
          const y = cy + 68 - h - wave
          const g = ctx.createLinearGradient(x, y, x, y + h + wave)
          g.addColorStop(0, withAlpha('#67e8f9', 0.96))
          g.addColorStop(1, withAlpha('#0e7490', 0.4))
          ctx.fillStyle = g
          ctx.fillRect(x, y, 11, h + wave)
        }
      } else if (cluster.id === 'graphs') {
        ctx.strokeStyle = withAlpha(cluster.color, 0.72)
        ctx.lineWidth = 1.2
        for (let i = 0; i < ringNodes.length; i++) {
          const a = ringNodes[i]
          const b = ringNodes[(i * 5 + 3) % ringNodes.length]
          ctx.beginPath()
          ctx.moveTo(cx + a.x * 120, cy + a.y * 72)
          ctx.lineTo(cx + b.x * 120, cy + b.y * 72)
          ctx.stroke()
        }
      } else if (cluster.id === 'dp') {
        const cols = 17
        const rows = 10
        const cellW = width / cols
        const cellH = height / rows
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const v = 0.5 + 0.5 * Math.sin(t * 2 + x * 0.5 + y * 0.62)
            ctx.fillStyle = withAlpha(mixHex('#1e1b4b', cluster.color, v), 0.08 + v * 0.34)
            ctx.fillRect(x * cellW, y * cellH, cellW - 1, cellH - 1)
          }
        }
      } else {
        ctx.strokeStyle = withAlpha(cluster.color, 0.76)
        ctx.lineWidth = 1.4
        const drawBranch = (x: number, y: number, len: number, angle: number, depth: number) => {
          if (depth <= 0 || len < 5) return
          const x2 = x + Math.cos(angle) * len
          const y2 = y - Math.sin(angle) * len
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(x2, y2)
          ctx.stroke()
          const sway = Math.sin(t * 1.8 + depth) * 0.13
          drawBranch(x2, y2, len * 0.74, angle + 0.52 + sway, depth - 1)
          drawBranch(x2, y2, len * 0.74, angle - 0.5 - sway, depth - 1)
        }
        drawBranch(cx, height - 16, 60, Math.PI / 2, 6)
      }

      ctx.globalCompositeOperation = 'source-over'
      rafId = requestAnimationFrame(draw)
    }

    resize()
    rafId = requestAnimationFrame(draw)
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [cluster])

  return (
    <div className="rounded-xl border border-cyan-300/20 bg-slate-900/50 p-2">
      <canvas ref={canvasRef} className="h-[210px] w-full rounded-lg" />
    </div>
  )
}

type UniverseRendererOptions = {
  canvas: HTMLCanvasElement
  host: HTMLDivElement
  shouldReduceMotion: boolean
  displayClusterIndexRef: React.MutableRefObject<number>
  qualityTierRef: React.MutableRefObject<QualityTier>
  portalClusterRef: React.MutableRefObject<number | null>
  setHoveredCluster: React.Dispatch<React.SetStateAction<number | null>>
  setQualityTier: React.Dispatch<React.SetStateAction<QualityTier>>
  setFps: React.Dispatch<React.SetStateAction<number>>
  setIsWarping: React.Dispatch<React.SetStateAction<boolean>>
  setActiveCluster: React.Dispatch<React.SetStateAction<number>>
  setPortalCluster: React.Dispatch<React.SetStateAction<number | null>>
}

function startUniverseRenderer({
  canvas,
  host,
  shouldReduceMotion,
  displayClusterIndexRef,
  qualityTierRef,
  portalClusterRef,
  setHoveredCluster,
  setQualityTier,
  setFps,
  setIsWarping,
  setActiveCluster,
  setPortalCluster,
}: UniverseRendererOptions) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => undefined

  const trailCanvas = document.createElement('canvas')
  const trailCtx = trailCanvas.getContext('2d')
  const nebulaCanvas = document.createElement('canvas')
  const nebulaCtx = nebulaCanvas.getContext('2d')
  if (!trailCtx || !nebulaCtx) return () => undefined

  const prefersLowMotion = !!shouldReduceMotion
  const rails = clusters.map((cluster, index) => {
    const angle = Math.atan2(cluster.position.x, cluster.position.z + 1)
    return {
      rotX: -0.25 + Math.sin(index * 1.2) * 0.08,
      rotY: angle * 0.54 + index * 0.12,
      zoom: 642 + index * 18,
    }
  })

  const rng = createRng(78318995)
  let preset = QUALITY_PRESETS[prefersLowMotion ? 'low' : qualityTierRef.current]
  let clusterStars: Star[][] = []
  let dust: Dust[] = []
  let galaxyStars: GalaxyStar[] = []
  let lanes: Lane[] = []
  let laneParticles: LaneParticle[] = []

  const pointer = {
    x: 0,
    y: 0,
    active: false,
    inside: false,
    lastX: 0,
    lastY: 0,
    gravity: 0,
    dragDistance: 0,
  }

  const camera = {
    rotX: -0.22,
    rotY: 0.34,
    zoom: 660,
    velocityX: 0,
    velocityY: 0,
    velocityZoom: 0,
    railPhase: 0,
    focus: displayClusterIndexRef.current,
    warp: 0,
  }

  const warpingRef = { value: false }
  const hoveredRef = { value: -1 }
  let clickTargets: Array<{ index: number; x: number; y: number; r: number }> = []
  let frame = 0
  let width = 1
  let height = 1
  let dpr = 1
  let bgGradient: CanvasGradient | null = null
  let rafId = 0
  let lastTime = performance.now()
  let fpsSmooth = 60
  let fpsTick = 0
  let qualityTick = 0
  let latestMeasuredFps = 60

  const buildLane = (fromIndex: number, toIndex: number, segments: number): Lane => {
    const p0 = clusters[fromIndex].position
    const p3 = clusters[toIndex].position
    const dx = p3.x - p0.x
    const dy = p3.y - p0.y
    const dz = p3.z - p0.z
    const len = Math.hypot(dx, dy, dz) || 1
    const nx = -dy / len
    const ny = dx / len
    const nz = (fromIndex - toIndex) * 0.52
    const bulge = 44 + ((fromIndex + toIndex) % 3) * 18
    const p1: Vec3 = {
      x: lerp(p0.x, p3.x, 0.28) + nx * bulge,
      y: lerp(p0.y, p3.y, 0.28) + ny * bulge,
      z: lerp(p0.z, p3.z, 0.28) + nz * bulge,
    }
    const p2: Vec3 = {
      x: lerp(p0.x, p3.x, 0.72) - nx * bulge,
      y: lerp(p0.y, p3.y, 0.72) - ny * bulge,
      z: lerp(p0.z, p3.z, 0.72) - nz * bulge,
    }
    const points: LanePoint[] = []
    let distance = 0
    let prev: Vec3 | null = null
    for (let i = 0; i <= segments; i++) {
      const t = i / segments
      const point = bezier3(p0, p1, p2, p3, t)
      if (prev) {
        distance += Math.hypot(point.x - prev.x, point.y - prev.y, point.z - prev.z)
      }
      points.push({ position: point, distance })
      prev = point
    }
    return { from: fromIndex, to: toIndex, points, totalDistance: distance }
  }

  const sampleLane = (lane: Lane, t: number): Vec3 => {
    if (lane.points.length === 0) return clusters[lane.from].position
    if (lane.points.length === 1 || lane.totalDistance <= 0) return lane.points[0].position
    const targetDistance = clamp(t, 0, 1) * lane.totalDistance
    let index = 1
    while (index < lane.points.length && lane.points[index].distance < targetDistance) {
      index += 1
    }
    const b = lane.points[Math.min(index, lane.points.length - 1)]
    const a = lane.points[Math.max(0, index - 1)]
    const span = Math.max(0.0001, b.distance - a.distance)
    const local = clamp((targetDistance - a.distance) / span, 0, 1)
    return {
      x: lerp(a.position.x, b.position.x, local),
      y: lerp(a.position.y, b.position.y, local),
      z: lerp(a.position.z, b.position.z, local),
    }
  }

  const regenerateWorld = () => {
    preset = QUALITY_PRESETS[qualityTierRef.current]
    const clusterRadius =
      qualityTierRef.current === 'high' ? 48 : qualityTierRef.current === 'medium' ? 42 : 34

    clusterStars = clusters.map(() => {
      const stars: Star[] = []
      for (let i = 0; i < preset.starsPerCluster; i++) {
        const theta = rng() * Math.PI * 2
        const phi = Math.acos(2 * rng() - 1)
        const radius = clusterRadius * (0.25 + rng() * 0.95)
        stars.push({
          offset: {
            x: radius * Math.sin(phi) * Math.cos(theta),
            y: radius * Math.sin(phi) * Math.sin(theta),
            z: radius * Math.cos(phi),
          },
          size: 0.8 + rng() * 2.4,
          phase: rng() * Math.PI * 2,
          twinkle: 0.8 + rng() * 2.5,
        })
      }
      return stars
    })

    dust = Array.from({ length: preset.dustCount }, () => {
      const base: Vec3 = {
        x: -540 + rng() * 1080,
        y: -320 + rng() * 640,
        z: -390 + rng() * 780,
      }
      return {
        base,
        point: { ...base },
        velocity: {
          x: (rng() - 0.5) * 0.4,
          y: (rng() - 0.5) * 0.4,
          z: (rng() - 0.5) * 0.24,
        },
        size: 0.4 + rng() * 1.8,
        alpha: 0.14 + rng() * 0.4,
      }
    })

    galaxyStars = Array.from({ length: preset.galaxyStarCount }, () => {
      const radius = Math.pow(rng(), 0.56)
      return {
        radius,
        arm: Math.floor(rng() * 4),
        phase: rng() * Math.PI * 2,
        drift: 0.6 + rng() * 1.8,
        size: 0.35 + rng() * 1.3,
        alpha: 0.08 + (1 - radius) * 0.75 * (0.6 + rng() * 0.4),
        zJitter: (rng() - 0.5) * (0.2 + radius * 0.8),
      }
    })

    lanes = universeEdges.map(([from, to]) => buildLane(from, to, preset.laneSegments))
    laneParticles = lanes.flatMap((_, laneIndex) =>
      Array.from({ length: preset.laneParticlesPerLane }, (_, i) => {
        const direction: 1 | -1 = i % 2 === 0 ? 1 : -1
        return {
          laneIndex,
          t: rng(),
          direction,
          speed: 0.78 + rng() * 1.4,
          size: 1 + rng() * 1.8,
          shiftX: (rng() - 0.5) * 5,
          shiftY: (rng() - 0.5) * 5,
          vx: 0,
          vy: 0,
          prevX: null,
          prevY: null,
        }
      })
    )
  }

  const resize = () => {
    const rect = host.getBoundingClientRect()
    width = Math.max(1, rect.width)
    height = Math.max(1, rect.height)
    const deviceDpr = window.devicePixelRatio || 1
    const targetDpr =
      qualityTierRef.current === 'high'
        ? 1.6
        : qualityTierRef.current === 'medium'
          ? 1.35
          : 1.1
    dpr = Math.min(targetDpr, deviceDpr)

    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    trailCanvas.width = Math.floor(width * dpr)
    trailCanvas.height = Math.floor(height * dpr)
    trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0)

    nebulaCanvas.width = Math.floor(width * dpr)
    nebulaCanvas.height = Math.floor(height * dpr)
    nebulaCtx.setTransform(dpr, 0, 0, dpr, 0, 0)

    bgGradient = ctx.createRadialGradient(
      width * 0.5,
      height * 0.45,
      40,
      width * 0.5,
      height * 0.52,
      Math.max(width, height) * 0.8
    )
    bgGradient.addColorStop(0, 'rgba(15, 23, 42, 0.78)')
    bgGradient.addColorStop(0.5, 'rgba(6, 9, 22, 0.9)')
    bgGradient.addColorStop(1, 'rgba(2, 6, 17, 0.98)')
  }

  const project = (point: Vec3) => {
    const rotated = rotatePoint(point, camera.rotX, camera.rotY)
    const cameraDistance = 780
    const perspective = camera.zoom / Math.max(140, rotated.z + cameraDistance)
    return {
      x: rotated.x * perspective + width / 2,
      y: rotated.y * perspective + height / 2,
      depth: rotated.z,
      scale: perspective,
      visible: rotated.z > -cameraDistance + 40 && rotated.z < 900 && perspective > 0.08,
    }
  }

  const applyPointerField = (x: number, y: number, strength = 1) => {
    if (!pointer.inside) return { x, y }
    const dx = x - pointer.x
    const dy = y - pointer.y
    const dist = Math.hypot(dx, dy)
    const radius = 210
    if (dist >= radius || dist < 0.001) return { x, y }
    const force = (1 - dist / radius) * 26 * strength * (0.38 + pointer.gravity * 0.62)
    return {
      x: x + (dx / dist) * force,
      y: y + (dy / dist) * force,
    }
  }

  const drawGlowingPoint = (
    targetCtx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    color: string,
    alpha: number
  ) => {
    const glow = targetCtx.createRadialGradient(x, y, 0, x, y, size * 3.2)
    glow.addColorStop(0, `rgba(255, 255, 255, ${clamp(alpha, 0, 1)})`)
    const midColor = color.startsWith('#')
      ? withAlpha(color, alpha * 0.7)
      : withRgbAlpha(color, alpha * 0.7)
    glow.addColorStop(0.34, midColor)
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
    targetCtx.fillStyle = glow
    targetCtx.beginPath()
    targetCtx.arc(x, y, size * 3.2, 0, Math.PI * 2)
    targetCtx.fill()
  }

  const drawNebulaPass = (now: number) => {
    const t = now * 0.00012
    nebulaCtx.clearRect(0, 0, width, height)

    const base = nebulaCtx.createRadialGradient(
      width * 0.48,
      height * 0.5,
      10,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.92
    )
    base.addColorStop(0, 'rgba(13, 22, 48, 0.9)')
    base.addColorStop(0.45, 'rgba(7, 14, 31, 0.95)')
    base.addColorStop(1, 'rgba(2, 6, 17, 0.98)')
    nebulaCtx.fillStyle = base
    nebulaCtx.fillRect(0, 0, width, height)

    const cols =
      qualityTierRef.current === 'high'
        ? 22
        : qualityTierRef.current === 'medium'
          ? 16
          : 11
    const rows =
      qualityTierRef.current === 'high'
        ? 15
        : qualityTierRef.current === 'medium'
          ? 11
          : 8
    const cellW = width / cols
    const cellH = height / rows
    const active = displayClusterIndexRef.current

    for (let gy = -1; gy <= rows + 1; gy++) {
      for (let gx = -1; gx <= cols + 1; gx++) {
        const nx = (gx / cols - 0.5) * 2 * preset.nebulaScale
        const ny = (gy / rows - 0.5) * 2 * preset.nebulaScale
        const c = curlNoise(nx * 1.6 + t, ny * 1.6 - t * 0.9, 11.7)
        const density = fbm(nx * 2.4 + c.x * 0.12, ny * 2.4 + c.y * 0.12, 33.9, 4)
        if (density < 0.49) continue

        const colorA = clusters[(active + gx + rows) % clusters.length].color
        const colorB = clusters[(active + gy + cols + 1) % clusters.length].color
        const fogColor = mixHex(colorA, colorB, density)
        const alpha = clamp((density - 0.42) * 0.27, 0, 0.25)
        nebulaCtx.fillStyle = withRgbAlpha(fogColor, alpha)
        nebulaCtx.fillRect(gx * cellW, gy * cellH, cellW * 1.4, cellH * 1.4)
      }
    }

    const activeColor = clusters[displayClusterIndexRef.current].color
    const cx = width * 0.52 + Math.sin(t * 5.2) * 14
    const cy = height * 0.5 + Math.cos(t * 4.1) * 9
    const tilt = -0.35 + Math.sin(t * 2.5) * 0.08
    const galaxyRadius = Math.max(width, height) * 0.58

    nebulaCtx.save()
    nebulaCtx.translate(cx, cy)
    nebulaCtx.rotate(tilt)
    nebulaCtx.globalCompositeOperation = 'screen'

    const core = nebulaCtx.createRadialGradient(
      0,
      0,
      0,
      0,
      0,
      galaxyRadius * 0.43
    )
    core.addColorStop(0, withAlpha('#ffffff', 0.62))
    core.addColorStop(0.16, withAlpha('#f1f5f9', 0.45))
    core.addColorStop(0.34, withAlpha('#c4b5fd', 0.28))
    core.addColorStop(0.56, withAlpha(activeColor, 0.18))
    core.addColorStop(1, 'rgba(0, 0, 0, 0)')
    nebulaCtx.fillStyle = core
    nebulaCtx.fillRect(-galaxyRadius, -galaxyRadius, galaxyRadius * 2, galaxyRadius * 2)

    const bandLength = galaxyRadius * 1.08
    const bandThickness = Math.max(40, galaxyRadius * 0.16)
    const band = nebulaCtx.createLinearGradient(-bandLength, 0, bandLength, 0)
    band.addColorStop(0, withAlpha('#bae6fd', 0))
    band.addColorStop(0.2, withAlpha('#93c5fd', 0.12))
    band.addColorStop(0.5, withAlpha(activeColor, 0.24))
    band.addColorStop(0.8, withAlpha('#a5b4fc', 0.12))
    band.addColorStop(1, withAlpha('#e2e8f0', 0))
    nebulaCtx.fillStyle = band
    nebulaCtx.fillRect(-bandLength, -bandThickness, bandLength * 2, bandThickness * 2)

    nebulaCtx.globalCompositeOperation = 'lighter'
    for (let arm = 0; arm < 4; arm++) {
      const armColor = mixHex(activeColor, '#93c5fd', arm / 5)
      nebulaCtx.beginPath()
      for (let i = 0; i <= 28; i++) {
        const u = i / 28
        const r = u * galaxyRadius * (0.35 + u * 0.95)
        const angle = u * 7.8 + arm * (Math.PI * 0.5) + t * 1.35
        const x = Math.cos(angle) * r
        const y = Math.sin(angle) * r * 0.24
        if (i === 0) {
          nebulaCtx.moveTo(x, y)
        } else {
          nebulaCtx.lineTo(x, y)
        }
      }
      nebulaCtx.strokeStyle = withAlpha(armColor, 0.1)
      nebulaCtx.lineWidth = bandThickness * 0.2
      nebulaCtx.lineCap = 'round'
      nebulaCtx.stroke()

      nebulaCtx.strokeStyle = withAlpha('#e2e8f0', 0.06)
      nebulaCtx.lineWidth = bandThickness * 0.08
      nebulaCtx.stroke()
    }

    nebulaCtx.globalCompositeOperation = 'source-over'
    nebulaCtx.fillStyle = 'rgba(2, 6, 23, 0.22)'
    nebulaCtx.fillRect(
      -bandLength,
      -bandThickness * 0.16,
      bandLength * 2,
      bandThickness * 0.32
    )
    nebulaCtx.restore()
  }

  const drawMilkyWayStars = (now: number) => {
    const t = now * 0.00008
    const activeColor = clusters[displayClusterIndexRef.current].color
    const cx = width * 0.52 + Math.sin(t * 5.6) * 16
    const cy = height * 0.5 + Math.cos(t * 4.2) * 10
    const tilt = -0.34 + Math.sin(t * 2.8) * 0.08
    const cosTilt = Math.cos(tilt)
    const sinTilt = Math.sin(tilt)
    const maxR = Math.max(width, height) * 0.56

    const cinematicBoost = qualityTierRef.current === 'high' ? 1 : 0.84
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(tilt)
    ctx.globalCompositeOperation = 'screen'

    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, maxR * 0.82)
    halo.addColorStop(0, withAlpha('#ffffff', 0.12 * cinematicBoost))
    halo.addColorStop(0.24, withAlpha(activeColor, 0.09 * cinematicBoost))
    halo.addColorStop(0.62, withAlpha('#93c5fd', 0.04 * cinematicBoost))
    halo.addColorStop(1, withAlpha('#0f172a', 0))
    ctx.fillStyle = halo
    ctx.fillRect(-maxR, -maxR, maxR * 2, maxR * 2)

    const bandLength = maxR * 1.08
    const bandThickness = Math.max(36, maxR * 0.15)
    const band = ctx.createLinearGradient(-bandLength, 0, bandLength, 0)
    band.addColorStop(0, withAlpha('#e2e8f0', 0))
    band.addColorStop(0.2, withAlpha('#93c5fd', 0.1 * cinematicBoost))
    band.addColorStop(0.5, withAlpha(activeColor, 0.18 * cinematicBoost))
    band.addColorStop(0.8, withAlpha('#a5b4fc', 0.1 * cinematicBoost))
    band.addColorStop(1, withAlpha('#e2e8f0', 0))
    ctx.fillStyle = band
    ctx.fillRect(-bandLength, -bandThickness, bandLength * 2, bandThickness * 2)

    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = 'rgba(2, 6, 23, 0.18)'
    ctx.fillRect(-bandLength, -bandThickness * 0.15, bandLength * 2, bandThickness * 0.3)
    ctx.restore()

    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    galaxyStars.forEach((star, index) => {
      const spiral =
        star.phase + star.radius * 7.2 + star.arm * (Math.PI * 0.5) + t * star.drift
      const r = star.radius * maxR
      const xLocal = Math.cos(spiral) * r
      const yLocal =
        Math.sin(spiral) * r * 0.24 +
        Math.sin(spiral * 2.3 + star.phase) * 12 * star.zJitter
      const x = cx + xLocal * cosTilt - yLocal * sinTilt
      const y = cy + xLocal * sinTilt + yLocal * cosTilt
      if (x < -40 || y < -40 || x > width + 40 || y > height + 40) return

      const bent = applyPointerField(x, y, 0.16)
      const alpha = clamp(
        star.alpha *
          (prefersLowMotion ? 0.74 : 1) *
          (1 - star.radius * 0.34) *
          (0.84 + 0.16 * Math.sin(t * 100 + index * 1.7)),
        0.03,
        0.7
      )
      const size =
        star.size *
        (1.34 - star.radius * 0.42) *
        (qualityTierRef.current === 'high' ? 1 : 0.9)
      const starColor = mixHex('#f8fafc', activeColor, clamp(star.radius * 0.86, 0, 1))

      if (index % 18 === 0 || star.radius < 0.12) {
        drawGlowingPoint(ctx, bent.x, bent.y, Math.max(0.24, size), starColor, alpha * 0.75)
      } else {
        ctx.globalAlpha = alpha
        ctx.fillStyle = starColor
        const pixel = Math.max(0.6, Math.min(1.5, size))
        ctx.fillRect(bent.x - pixel * 0.5, bent.y - pixel * 0.5, pixel, pixel)
      }
    })
    ctx.globalAlpha = 1
    ctx.restore()
  }

  const draw = (now: number) => {
    frame += 1
    const dt = Math.min(42, Math.max(8, now - lastTime))
    lastTime = now

    const instantFps = 1000 / dt
    fpsSmooth = lerp(fpsSmooth, instantFps, 0.08)
    fpsTick += dt
    qualityTick += dt

    if (fpsTick > 520) {
      latestMeasuredFps = Math.round(fpsSmooth)
      setFps(latestMeasuredFps)
      fpsTick = 0
    }

    if (qualityTick > 1850) {
      let nextTier: QualityTier = qualityTierRef.current
      if (prefersLowMotion) {
        nextTier = 'low'
      } else if (latestMeasuredFps < 45) {
        nextTier = qualityTierRef.current === 'high' ? 'medium' : 'low'
      } else if (latestMeasuredFps > 57) {
        nextTier = qualityTierRef.current === 'low' ? 'medium' : 'high'
      }

      if (nextTier !== qualityTierRef.current) {
        qualityTierRef.current = nextTier
        setQualityTier(nextTier)
        regenerateWorld()
      }
      qualityTick = 0
    }

    const focusIndex = displayClusterIndexRef.current
    if (camera.focus !== focusIndex) {
      camera.focus = focusIndex
      camera.warp = 1
      if (!warpingRef.value) {
        warpingRef.value = true
        setIsWarping(true)
      }
    }

    const rail = rails[camera.focus]
    const focusSignal = getSignal(clusters[camera.focus])
    camera.railPhase += dt * 0.00012 * (0.6 + focusSignal * 1.2)
    const targetRotY = rail.rotY + Math.sin(camera.railPhase) * (prefersLowMotion ? 0.08 : 0.24)
    const targetRotX = rail.rotX + Math.cos(camera.railPhase * 0.75) * (prefersLowMotion ? 0.03 : 0.09)
    const targetZoom = rail.zoom + Math.sin(camera.railPhase * 0.62) * (prefersLowMotion ? 8 : 20)

    camera.velocityY += (targetRotY - camera.rotY) * (0.016 + camera.warp * 0.024)
    camera.velocityX += (targetRotX - camera.rotX) * (0.016 + camera.warp * 0.024)
    camera.velocityZoom += (targetZoom - camera.zoom) * (0.022 + camera.warp * 0.03)

    const damping = pointer.active ? 0.84 : 0.9
    camera.velocityX *= damping
    camera.velocityY *= damping
    camera.velocityZoom *= 0.85
    camera.rotX = clamp(camera.rotX + camera.velocityX, -0.95, 0.95)
    camera.rotY += camera.velocityY
    camera.zoom = clamp(camera.zoom + camera.velocityZoom, 500, 900)

    if (camera.warp > 0) {
      camera.warp = Math.max(0, camera.warp - dt * 0.00135)
    } else if (warpingRef.value) {
      warpingRef.value = false
      setIsWarping(false)
    }

    pointer.gravity = clamp(pointer.gravity + (pointer.inside ? 0.05 : -0.045), 0, 1)

    if (frame % preset.nebulaUpdateRate === 0) {
      drawNebulaPass(now)
    }

    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = bgGradient || '#020617'
    ctx.fillRect(0, 0, width, height)
    ctx.drawImage(nebulaCanvas, 0, 0, width, height)
    drawMilkyWayStars(now)

    trailCtx.globalCompositeOperation = 'source-over'
    trailCtx.fillStyle = `rgba(2, 6, 23, ${preset.trailFade})`
    trailCtx.fillRect(0, 0, width, height)
    trailCtx.globalCompositeOperation = 'lighter'

    ctx.globalCompositeOperation = 'lighter'
    const flowTime = now * 0.00032
    for (const speck of dust) {
      const flow = curlNoise(
        speck.point.x * 0.0024 + flowTime,
        speck.point.y * 0.0024 - flowTime * 0.72,
        59.4
      )
      speck.velocity.x += flow.x * 0.02 + (speck.base.x - speck.point.x) * 0.00085
      speck.velocity.y += flow.y * 0.02 + (speck.base.y - speck.point.y) * 0.00085
      speck.velocity.z +=
        Math.sin(flowTime * 2 + speck.base.z * 0.006) * 0.008 +
        (speck.base.z - speck.point.z) * 0.0007

      speck.velocity.x *= 0.965
      speck.velocity.y *= 0.965
      speck.velocity.z *= 0.97
      speck.point.x += speck.velocity.x * dt * 0.6
      speck.point.y += speck.velocity.y * dt * 0.6
      speck.point.z += speck.velocity.z * dt * 0.6

      const p = project(speck.point)
      if (!p.visible) continue
      const bent = applyPointerField(p.x, p.y, 0.65)
      const size = clamp(speck.size * p.scale * 1.8, 0.15, 3.2)
      ctx.fillStyle = `rgba(173, 216, 255, ${clamp(speck.alpha * p.scale * 1.6, 0.06, 0.6)})`
      ctx.beginPath()
      ctx.arc(bent.x, bent.y, size, 0, Math.PI * 2)
      ctx.fill()
    }

    const centerWorld = clusters.map((cluster, index) => {
      const signal = getSignal(cluster)
      const wobble = prefersLowMotion ? 0.35 : 1
      return {
        x:
          cluster.position.x +
          Math.sin(now * 0.0005 + index * 1.2) * (4 + signal * 6) * wobble,
        y:
          cluster.position.y +
          Math.sin(now * 0.0013 * (0.9 + signal) + index) * (6 + signal * 10) * wobble,
        z:
          cluster.position.z +
          Math.cos(now * 0.00048 + index * 1.4) * (5 + signal * 8) * wobble,
      }
    })
    const centerProjected = centerWorld.map((point) => project(point))

    if (pointer.inside) {
      let nearest = -1
      let minDist = Infinity
      centerProjected.forEach((point, index) => {
        if (!point.visible) return
        const dx = pointer.x - point.x
        const dy = pointer.y - point.y
        const d2 = dx * dx + dy * dy
        if (d2 < minDist) {
          minDist = d2
          nearest = index
        }
      })
      if (minDist > 145 * 145) nearest = -1
      if (nearest !== hoveredRef.value) {
        hoveredRef.value = nearest
        setHoveredCluster(nearest === -1 ? null : nearest)
      }
    } else if (hoveredRef.value !== -1) {
      hoveredRef.value = -1
      setHoveredCluster(null)
    }

    const laneVisual = lanes.map((lane, laneIndex) => {
      const fromDelta = {
        x: centerWorld[lane.from].x - clusters[lane.from].position.x,
        y: centerWorld[lane.from].y - clusters[lane.from].position.y,
        z: centerWorld[lane.from].z - clusters[lane.from].position.z,
      }
      const toDelta = {
        x: centerWorld[lane.to].x - clusters[lane.to].position.x,
        y: centerWorld[lane.to].y - clusters[lane.to].position.y,
        z: centerWorld[lane.to].z - clusters[lane.to].position.z,
      }
      const signal = (getSignal(clusters[lane.from]) + getSignal(clusters[lane.to])) * 0.5
      const active =
        displayClusterIndexRef.current === lane.from || displayClusterIndexRef.current === lane.to
      const projected = lane.points.map((sample) => {
        const t = lane.totalDistance > 0 ? sample.distance / lane.totalDistance : 0
        const world = {
          x: sample.position.x + lerp(fromDelta.x, toDelta.x, t),
          y: sample.position.y + lerp(fromDelta.y, toDelta.y, t),
          z: sample.position.z + lerp(fromDelta.z, toDelta.z, t),
        }
        const p = project(world)
        if (!p.visible) return { x: p.x, y: p.y, visible: false }
        const bent = applyPointerField(p.x, p.y, 1.08)
        return { x: bent.x, y: bent.y, visible: true }
      })

      const first = projected.find((p) => p.visible)
      let last: (typeof projected)[number] | undefined
      for (let i = projected.length - 1; i >= 0; i--) {
        if (projected[i].visible) {
          last = projected[i]
          break
        }
      }

      if (first && last) {
        const gradient = ctx.createLinearGradient(first.x, first.y, last.x, last.y)
        gradient.addColorStop(0, withAlpha(clusters[lane.from].color, active ? 0.42 : 0.2))
        gradient.addColorStop(1, withAlpha(clusters[lane.to].color, active ? 0.42 : 0.2))
        ctx.strokeStyle = gradient
        ctx.lineWidth = (active ? 2.2 : 1.3) * (0.9 + signal * 0.6)
        ctx.beginPath()
        let started = false
        projected.forEach((p) => {
          if (!p.visible) {
            started = false
            return
          }
          if (!started) {
            ctx.moveTo(p.x, p.y)
            started = true
            return
          }
          ctx.lineTo(p.x, p.y)
        })
        ctx.stroke()
      }

      return { lane, signal, active, fromDelta, toDelta, laneIndex }
    })

    laneParticles.forEach((particle) => {
      const laneInfo = laneVisual[particle.laneIndex]
      if (!laneInfo) return
      const speedBoost = prefersLowMotion ? 0.45 : 1
      particle.t +=
        particle.direction *
        particle.speed *
        dt *
        0.00011 *
        (1 + laneInfo.signal * 1.5) *
        speedBoost
      if (particle.t > 1) particle.t -= 1
      if (particle.t < 0) particle.t += 1

      const basePoint = sampleLane(laneInfo.lane, particle.t)
      const world = {
        x:
          basePoint.x +
          lerp(laneInfo.fromDelta.x, laneInfo.toDelta.x, particle.t) +
          particle.shiftX,
        y:
          basePoint.y +
          lerp(laneInfo.fromDelta.y, laneInfo.toDelta.y, particle.t) +
          particle.shiftY,
        z: basePoint.z + lerp(laneInfo.fromDelta.z, laneInfo.toDelta.z, particle.t),
      }
      const p = project(world)
      if (!p.visible) {
        particle.prevX = null
        particle.prevY = null
        return
      }

      const bent = applyPointerField(p.x, p.y, 1.24)
      const color = mixHex(
        clusters[laneInfo.lane.from].color,
        clusters[laneInfo.lane.to].color,
        particle.t
      )

      if (particle.prevX !== null && particle.prevY !== null) {
        trailCtx.strokeStyle = withRgbAlpha(color, 0.22 + laneInfo.signal * 0.42)
        trailCtx.lineWidth = particle.size * (1 + laneInfo.signal * 0.4)
        trailCtx.beginPath()
        trailCtx.moveTo(particle.prevX, particle.prevY)
        trailCtx.lineTo(bent.x, bent.y)
        trailCtx.stroke()
      }
      particle.prevX = bent.x
      particle.prevY = bent.y

      drawGlowingPoint(
        ctx,
        bent.x,
        bent.y,
        particle.size * (laneInfo.active ? 1.35 : 1),
        laneInfo.active ? '#f8fafc' : clusters[laneInfo.lane.from].color,
        0.34 + laneInfo.signal * 0.45
      )
    })

    ctx.globalCompositeOperation = 'screen'
    ctx.drawImage(trailCanvas, 0, 0, width, height)
    ctx.globalCompositeOperation = 'lighter'

    const starQueue: Array<{
      x: number
      y: number
      size: number
      alpha: number
      color: string
      depth: number
    }> = []

    clusters.forEach((cluster, index) => {
      const stars = clusterStars[index]
      const signal = getSignal(cluster)
      const active = displayClusterIndexRef.current === index
      stars.forEach((star, starIndex) => {
        const drift = now * 0.00018
        const worldPoint = {
          x:
            centerWorld[index].x +
            star.offset.x * (1 + Math.sin(drift + star.phase) * 0.05),
          y:
            centerWorld[index].y +
            star.offset.y * (1 + Math.cos(drift * 1.1 + star.phase) * 0.05),
          z:
            centerWorld[index].z +
            star.offset.z * (1 + Math.sin(drift * 0.9 + star.phase) * 0.04),
        }
        const p = project(worldPoint)
        if (!p.visible) return
        const twinkle = 0.62 + 0.38 * Math.sin(now * 0.001 * star.twinkle + star.phase)
        const bent = applyPointerField(p.x, p.y, 0.5)
        starQueue.push({
          x: bent.x,
          y: bent.y,
          size: clamp(star.size * p.scale * (active ? 3 : 2.1), 0.2, 4.8),
          alpha: clamp(
            twinkle * (0.42 + signal * 0.5) * (active ? 1.2 : 1),
            0.06,
            0.95
          ),
          color: cluster.color,
          depth: p.depth + starIndex * 0.001,
        })
      })
    })
    starQueue.sort((a, b) => a.depth - b.depth)
    starQueue.forEach((star) => {
      drawGlowingPoint(ctx, star.x, star.y, star.size, star.color, star.alpha)
    })

    clickTargets = []
    centerProjected.forEach((point, index) => {
      if (!point.visible) return
      const cluster = clusters[index]
      const signal = getSignal(cluster)
      const active = displayClusterIndexRef.current === index
      const bent = applyPointerField(point.x, point.y, 0.5)
      const coreSize = (active ? 9.3 : 6) * clamp(point.scale * 4.8, 0.55, 1.22)
      drawGlowingPoint(ctx, bent.x, bent.y, coreSize, cluster.color, active ? 0.96 : 0.62)
      ctx.strokeStyle = withAlpha(cluster.color, active ? 0.7 : 0.34)
      ctx.lineWidth = active ? 1.8 : 1.1
      ctx.beginPath()
      ctx.arc(bent.x, bent.y, coreSize * (1.75 + signal * 0.5), 0, Math.PI * 2)
      ctx.stroke()
      clickTargets.push({
        index,
        x: bent.x,
        y: bent.y,
        r: coreSize * (2.3 + signal * 0.6),
      })

      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = active ? 'rgba(226, 232, 240, 0.98)' : 'rgba(148, 163, 184, 0.84)'
      ctx.font = active ? '600 12px ui-sans-serif' : '500 11px ui-sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(cluster.title, bent.x, bent.y - (active ? 17 : 13))
      ctx.globalCompositeOperation = 'lighter'
    })

    const focusTarget = clickTargets.find(
      (target) => target.index === displayClusterIndexRef.current
    )
    if (focusTarget) {
      const focusColor = clusters[displayClusterIndexRef.current].color

      ctx.save()
      ctx.globalCompositeOperation = 'screen'
      ctx.filter = preset.bloomBlur > 6 ? `blur(${preset.bloomBlur}px)` : 'none'
      ctx.fillStyle = withAlpha(focusColor, 0.13 * preset.bloomStrength)
      ctx.beginPath()
      ctx.arc(focusTarget.x, focusTarget.y, 54 + camera.warp * 110, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      if (!prefersLowMotion) {
        ctx.save()
        ctx.globalCompositeOperation = 'lighter'
        for (let i = 0; i < preset.godRayCount; i++) {
          const angle = (i / preset.godRayCount) * Math.PI * 2 + now * 0.00012
          const reach = 120 + i * 7 + camera.warp * 150
          const x2 = focusTarget.x + Math.cos(angle) * reach
          const y2 = focusTarget.y + Math.sin(angle) * reach
          ctx.strokeStyle = withAlpha(focusColor, 0.02 + camera.warp * 0.1)
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.moveTo(focusTarget.x, focusTarget.y)
          ctx.lineTo(x2, y2)
          ctx.stroke()
        }
        ctx.restore()
      }
    }

    const dofStrength =
      qualityTierRef.current === 'high' ? 0.06 : qualityTierRef.current === 'medium' ? 0.04 : 0.02
    centerProjected.forEach((point, index) => {
      if (!point.visible || point.depth < 20) return
      ctx.fillStyle = withAlpha(clusters[index].color, dofStrength * (point.depth / 420))
      ctx.beginPath()
      ctx.arc(point.x, point.y, 10 + point.depth * 0.015, 0, Math.PI * 2)
      ctx.fill()
    })

    ctx.globalCompositeOperation = 'source-over'
    const vignette = ctx.createRadialGradient(
      width * 0.5,
      height * 0.52,
      Math.min(width, height) * 0.18,
      width * 0.5,
      height * 0.52,
      Math.max(width, height) * 0.9
    )
    vignette.addColorStop(0, 'rgba(2, 6, 23, 0)')
    vignette.addColorStop(1, 'rgba(2, 6, 23, 0.52)')
    ctx.fillStyle = vignette
    ctx.fillRect(0, 0, width, height)

    ctx.globalCompositeOperation = 'screen'
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.05)'
    ctx.lineWidth = 1
    ctx.strokeRect(1, 1, width - 2, height - 2)
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.05)'
    ctx.strokeRect(-1, 0, width + 2, height)

    rafId = requestAnimationFrame(draw)
  }

  const onPointerDown = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect()
    pointer.active = true
    pointer.inside = true
    pointer.dragDistance = 0
    pointer.lastX = event.clientX - rect.left
    pointer.lastY = event.clientY - rect.top
    pointer.x = pointer.lastX
    pointer.y = pointer.lastY
    canvas.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    pointer.x = x
    pointer.y = y
    pointer.inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height

    if (!pointer.active || prefersLowMotion) return
    const dx = x - pointer.lastX
    const dy = y - pointer.lastY
    pointer.dragDistance += Math.hypot(dx, dy)
    pointer.lastX = x
    pointer.lastY = y
    camera.velocityY += dx * 0.00052
    camera.velocityX += dy * 0.00042
    camera.warp = Math.max(0, camera.warp - 0.035)
  }

  const onPointerUp = (event: PointerEvent) => {
    if (pointer.active && pointer.dragDistance < 8 && portalClusterRef.current === null) {
      let hit: { index: number; distance: number } | null = null
      for (const target of clickTargets) {
        const dx = pointer.x - target.x
        const dy = pointer.y - target.y
        const distance = Math.hypot(dx, dy)
        if (distance <= target.r + 18 && (!hit || distance < hit.distance)) {
          hit = { index: target.index, distance }
        }
      }
      if (hit) {
        setActiveCluster(hit.index)
        setHoveredCluster(hit.index)
        setPortalCluster(hit.index)
      }
    }
    pointer.active = false
    pointer.dragDistance = 0
    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId)
    }
  }

  const onPointerLeave = () => {
    pointer.active = false
    pointer.inside = false
    pointer.dragDistance = 0
  }

  qualityTierRef.current = prefersLowMotion ? 'low' : qualityTierRef.current
  regenerateWorld()
  resize()
  drawNebulaPass(performance.now())
  rafId = requestAnimationFrame(draw)

  const observer = new ResizeObserver(resize)
  observer.observe(host)
  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointerleave', onPointerLeave)

  return () => {
    cancelAnimationFrame(rafId)
    observer.disconnect()
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerup', onPointerUp)
    canvas.removeEventListener('pointerleave', onPointerLeave)
  }
}

export function AlgorithmUniverseSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const sceneBoxRef = useRef<HTMLDivElement | null>(null)
  const shouldReduceMotion = useReducedMotion()

  const [activeCluster, setActiveCluster] = useState(0)
  const [hoveredCluster, setHoveredCluster] = useState<number | null>(null)
  const [hoveredClusterCard, setHoveredClusterCard] = useState<number | null>(null)
  const [cardPinnedCluster, setCardPinnedCluster] = useState<number | null>(null)
  const [portalCluster, setPortalCluster] = useState<number | null>(null)
  const [qualityTier, setQualityTier] = useState<QualityTier>(
    shouldReduceMotion ? 'low' : 'high'
  )
  const [fps, setFps] = useState(60)
  const [isWarping, setIsWarping] = useState(false)

  const effectiveHoveredCluster = hoveredClusterCard ?? hoveredCluster
  const displayClusterIndex =
    effectiveHoveredCluster ?? cardPinnedCluster ?? activeCluster
  const displayCluster = clusters[displayClusterIndex]
  const isHoveringCluster =
    effectiveHoveredCluster !== null || cardPinnedCluster !== null
  const infoClusterIndex = effectiveHoveredCluster ?? cardPinnedCluster
  const infoCluster = infoClusterIndex !== null ? clusters[infoClusterIndex] : null
  const displayClusterIndexRef = useRef(displayClusterIndex)
  const qualityTierRef = useRef<QualityTier>(qualityTier)
  const portalClusterRef = useRef<number | null>(portalCluster)

  const instructionText = useMemo(() => {
    if (shouldReduceMotion) {
      return 'Reduced-motion mode: low-motion camera, low LOD, and gentle effects.'
    }
    return `Drag to orbit. Hover or click a cluster to focus and open portal view. ${qualityTier.toUpperCase()} LOD at ${fps} FPS.`
  }, [fps, qualityTier, shouldReduceMotion])

  useEffect(() => {
    displayClusterIndexRef.current = displayClusterIndex
  }, [displayClusterIndex])

  useEffect(() => {
    qualityTierRef.current = qualityTier
  }, [qualityTier])

  useEffect(() => {
    portalClusterRef.current = portalCluster
  }, [portalCluster])

  useEffect(() => {
    if (shouldReduceMotion) {
      qualityTierRef.current = 'low'
      setQualityTier('low')
    }
  }, [shouldReduceMotion])

  useEffect(() => {
    if (
      effectiveHoveredCluster !== null ||
      cardPinnedCluster !== null ||
      portalCluster !== null
    ) {
      return
    }

    const timer = setInterval(() => {
      setActiveCluster((prev) => (prev + 1) % clusters.length)
    }, 5200)

    return () => clearInterval(timer)
  }, [effectiveHoveredCluster, cardPinnedCluster, portalCluster])

  useEffect(() => {
    const canvas = canvasRef.current
    const host = sceneBoxRef.current
    if (!canvas || !host) return

    return startUniverseRenderer({
      canvas,
      host,
      shouldReduceMotion: !!shouldReduceMotion,
      displayClusterIndexRef,
      qualityTierRef,
      portalClusterRef,
      setHoveredCluster,
      setQualityTier,
      setFps,
      setIsWarping,
      setActiveCluster,
      setPortalCluster,
    })
  }, [shouldReduceMotion])

  const metricBars = infoCluster
    ? [
        {
          label: 'Time Complexity Pressure',
          value: infoCluster.metrics.timeComplexity,
          color: '#22d3ee',
        },
        {
          label: 'Space Complexity Load',
          value: infoCluster.metrics.spaceComplexity,
          color: '#818cf8',
        },
        {
          label: 'Operation Throughput',
          value: infoCluster.metrics.operations,
          color: '#f472b6',
        },
        {
          label: 'Visited Nodes',
          value: infoCluster.metrics.visitedNodes,
          color: '#4ade80',
        },
        {
          label: 'Swap/Mutation Intensity',
          value: infoCluster.metrics.swaps,
          color: '#f59e0b',
        },
      ]
    : []

  return (
    <div className="w-full py-12">
      <motion.div
        className="mb-8 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
          <Badge className="border-cyan-400/30 bg-cyan-400/10 text-cyan-200">
            3D Experience
          </Badge>
          <Badge className="border-emerald-400/30 bg-emerald-400/10 text-emerald-200">
            <Gauge className="mr-1 h-3.5 w-3.5" />
            {qualityTier.toUpperCase()} LOD . {fps} FPS
          </Badge>
          <Badge className="border-violet-400/30 bg-violet-400/10 text-violet-200">
            {isWarping ? 'Warp Transition' : 'Focus Lock Stable'}
          </Badge>
        </div>

        <h2 className="text-4xl font-bold md:text-5xl">
          Explore the Algorithm Universe in 3D
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground md:text-xl">
          Navigate a living 3D constellation of algorithm families, relationships,
          and execution patterns.
        </p>
      </motion.div>

      <div
        ref={sceneBoxRef}
        className="relative h-[680px] overflow-hidden rounded-3xl border border-border/60 bg-background shadow-2xl"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full touch-none cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D algorithm universe scene"
        />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(56,189,248,0.12),transparent_42%),radial-gradient(circle_at_88%_78%,rgba(99,102,241,0.14),transparent_46%)]" />

        <div className="pointer-events-none absolute inset-0 grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative hidden lg:block">
            <motion.div
              className="absolute left-6 top-6 rounded-xl border border-border/55 bg-background/60 px-4 py-3 backdrop-blur"
              animate={{ opacity: [0.72, 1, 0.72] }}
              transition={{ duration: 2.8, repeat: Infinity }}
            >
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <Orbit className="h-4 w-4 text-cyan-300" />
                <span>{instructionText}</span>
              </div>
            </motion.div>

            <div className="absolute bottom-6 left-6 right-6">
              <div className="grid grid-cols-2 gap-3">
                {clusters.map((cluster, index) => {
                  const active = displayClusterIndex === index
                  return (
                    <button
                      key={cluster.id}
                      type="button"
                      onClick={() => setActiveCluster(index)}
                      onMouseEnter={() => setHoveredClusterCard(index)}
                      onMouseLeave={() => setHoveredClusterCard(null)}
                      className="pointer-events-auto text-left"
                    >
                      <div
                        className={`rounded-lg border px-3 py-2 text-xs ${
                          active
                            ? 'border-cyan-300/50 bg-slate-900/75 text-slate-100'
                            : 'border-border/50 bg-slate-900/45 text-slate-300'
                        }`}
                      >
                        <div className="font-semibold">{cluster.title}</div>
                        {isHoveringCluster && active && (
                          <div className="mt-0.5 text-[11px] text-muted-foreground">
                            {cluster.tagline}
                          </div>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="relative flex items-end justify-end p-4 sm:p-6">
            <AnimatePresence>
              {infoCluster && (
                <motion.div
                  className="pointer-events-auto w-full max-w-lg rounded-2xl border border-border/60 bg-slate-950/70 p-5 backdrop-blur-xl"
                  key={infoCluster.id}
                  onMouseEnter={() => {
                    if (infoClusterIndex !== null) setCardPinnedCluster(infoClusterIndex)
                  }}
                  onMouseLeave={() => setCardPinnedCluster(null)}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                >
                  {isHoveringCluster && (
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-200/90">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{infoCluster.tagline}</span>
                    </div>
                  )}

                  <h3 className="mt-3 text-2xl font-bold text-slate-100">
                    {infoCluster.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {infoCluster.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {infoCluster.algorithms.map((name) => (
                      <span
                        key={name}
                        className="rounded-full border border-cyan-300/25 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-100"
                      >
                        {name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {metricBars.map((metric, index) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <div className="mb-1 flex items-center justify-between text-[11px] text-slate-300">
                          <span>{metric.label}</span>
                          <span>{Math.round(metric.value * 100)}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-800/90">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: metric.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.round(metric.value * 100)}%` }}
                            transition={{ duration: 0.42, delay: 0.1 + index * 0.05 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button
                      asChild
                      size="sm"
                      className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                    >
                      <Link href="/library">
                        Explore Library
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-slate-200 hover:bg-slate-900"
                    >
                      <Link href="/visualizer">Open Visualizer</Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-violet-500/45 text-violet-200 hover:bg-violet-900/20"
                      onClick={() => {
                        if (infoClusterIndex !== null) setPortalCluster(infoClusterIndex)
                      }}
                    >
                      Open Cluster Portal
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {portalCluster !== null && (
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <motion.div
                className="w-full max-w-3xl rounded-2xl border border-cyan-300/30 bg-slate-950/80 p-4 shadow-2xl md:p-5"
                initial={{ opacity: 0, y: 26, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.92 }}
                transition={{ duration: 0.34 }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-cyan-200/90">
                      Cluster Portal Expansion
                    </p>
                    <h4 className="mt-1 text-lg font-semibold text-slate-100">
                      {clusters[portalCluster].title} World
                    </h4>
                  </div>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8 border-slate-600 text-slate-200 hover:bg-slate-900"
                    onClick={() => setPortalCluster(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <PortalMiniWorld cluster={clusters[portalCluster]} />

                <p className="mt-3 text-sm text-slate-300">
                  Portal mode keeps camera context, zooms into a themed mini-scene,
                  then returns smoothly to the universe canvas.
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
