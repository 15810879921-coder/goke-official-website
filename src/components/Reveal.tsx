import React from 'react'
import { useInView } from '../hooks/useInView'

interface RevealProps {
  children: React.ReactNode
  delayMs?: number
  className?: string
}

export const Reveal: React.FC<RevealProps> = ({ children, delayMs = 0, className = '' }) => {
  const { ref, inView } = useInView(0.08)

  return (
    <div
      ref={ref}
      data-visible={inView ? 'true' : 'false'}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${className}`}
    >
      {children}
    </div>
  )
}
