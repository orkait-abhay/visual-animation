'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface TypewriterTextProps {
  texts: string[]
  className?: string
  waitDuration?: number
}

export function TypewriterText({ texts, className, waitDuration = 2000 }: TypewriterTextProps) {
  const [index, setIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  // Speed settings
  const typingSpeed = 100
  const deletingSpeed = 50

  useEffect(() => {
    const currentText = texts[index % texts.length]

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setDisplayText(currentText.slice(0, displayText.length + 1))

        if (displayText.length === currentText.length) {
          // Finished typing, wait before deleting
          setTimeout(() => setIsDeleting(true), waitDuration)
        }
      } else {
        // Deleting
        setDisplayText(currentText.slice(0, displayText.length - 1))

        if (displayText.length === 0) {
          // Finished deleting, move to next text
          setIsDeleting(false)
          setIndex((prev) => prev + 1)
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, index, texts, waitDuration])

  return (
    <span className={className}>
      {displayText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-0.5 h-[1em] bg-current ml-1 align-middle"
      />
    </span>
  )
}
