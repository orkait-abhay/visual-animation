'use client'

import { useEffect, useRef, ReactNode } from 'react'
import gsap from 'gsap'

interface AnimatedHeadingProps {
  children: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  staggerDelay?: number
}

export function AnimatedHeading({ 
  children, 
  className = '', 
  as: Tag = 'h1',
  staggerDelay = 0.08
}: AnimatedHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const words = ref.current.querySelectorAll('.word')

    gsap.fromTo(
      words,
      {
        y: 100,
        opacity: 0,
        rotateX: -90,
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.8,
        stagger: staggerDelay,
        ease: 'back.out(1.7)',
        delay: 0.2,
      }
    )
  }, [staggerDelay])

  const words = children.split(' ')

  return (
    <Tag ref={ref} className={className} style={{ perspective: '1000px' }}>
      {words.map((word, i) => (
        <span
          key={i}
          className="word inline-block mr-2"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {word}
        </span>
      ))}
    </Tag>
  )
}
