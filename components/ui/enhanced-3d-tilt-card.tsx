'use client'

import { useRef, useState, ReactNode } from 'react'
import { motion } from 'framer-motion'

interface Enhanced3DTiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  glareEffect?: boolean
}

export function Enhanced3DTiltCard({ 
  children, 
  className = '',
  maxTilt = 10,
  glareEffect = true
}: Enhanced3DTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [glareX, setGlareX] = useState(50)
  const [glareY, setGlareY] = useState(50)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateXValue = ((y - centerY) / centerY) * -maxTilt
    const rotateYValue = ((x - centerX) / centerX) * maxTilt

    setRotateX(rotateXValue)
    setRotateY(rotateYValue)
    setGlareX((x / rect.width) * 100)
    setGlareY((y / rect.height) * 100)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX,
        rotateY,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      {children}

      {/* Glossy glare effect */}
      {glareEffect && (
        <div
          className="absolute inset-0 pointer-events-none rounded-lg transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.3 : 0,
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.8) 0%, transparent 50%)`,
          }}
        />
      )}
    </motion.div>
  )
}
