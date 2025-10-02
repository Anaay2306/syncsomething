import React, { useState, useRef, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion, AnimatePresence } from 'framer-motion'
import { Spinner } from '@nextui-org/react'

interface LazyLoadProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
  className?: string
  animationType?: 'fadeIn' | 'slideUp' | 'slideLeft' | 'slideRight' | 'scale' | 'none'
  delay?: number
}

const animations = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  },
  slideUp: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 50 }
  },
  slideLeft: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 50 }
  },
  slideRight: {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 }
  },
  scale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 }
  },
  none: {
    initial: {},
    animate: {},
    exit: {}
  }
}

const LazyLoad: React.FC<LazyLoadProps> = ({
  children,
  fallback,
  threshold = 0.1,
  rootMargin = '50px',
  triggerOnce = true,
  className = '',
  animationType = 'fadeIn',
  delay = 0
}) => {
  const [hasLoaded, setHasLoaded] = useState(false)
  const { ref, inView } = useInView({
    threshold,
    rootMargin,
    triggerOnce
  })

  useEffect(() => {
    if (inView && !hasLoaded) {
      const timer = setTimeout(() => {
        setHasLoaded(true)
      }, delay)
      
      return () => clearTimeout(timer)
    }
  }, [inView, hasLoaded, delay])

  const animation = animations[animationType]
  const shouldShow = triggerOnce ? hasLoaded : inView

  const defaultFallback = (
    <div className="flex items-center justify-center p-8">
      <Spinner size="lg" color="primary" />
    </div>
  )

  return (
    <div ref={ref} className={className}>
      <AnimatePresence mode="wait">
        {shouldShow ? (
          <motion.div
            key="content"
            initial={animation.initial}
            animate={animation.animate}
            exit={animation.exit}
            transition={{
              duration: 0.5,
              ease: "easeOut"
            }}
          >
            {children}
          </motion.div>
        ) : (
          <motion.div
            key="fallback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {fallback || defaultFallback}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LazyLoad

// Higher-order component for lazy loading
export const withLazyLoad = <P extends object>(
  Component: React.ComponentType<P>,
  options?: Omit<LazyLoadProps, 'children'>
) => {
  const LazyComponent = (props: P) => (
    <LazyLoad {...options}>
      <Component {...props} />
    </LazyLoad>
  )
  
  LazyComponent.displayName = `withLazyLoad(${Component.displayName || Component.name})`
  return LazyComponent
}

// Lazy image component
interface LazyImageProps {
  src: string
  alt: string
  fallbackSrc?: string
  className?: string
  containerClassName?: string
  style?: React.CSSProperties
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  fallbackSrc,
  className = '',
  containerClassName = '',
  ...props
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [imageError, setImageError] = useState(false)
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  useEffect(() => {
    if (inView && !imageSrc) {
      const img = new Image()
      img.onload = () => setImageSrc(src)
      img.onerror = () => {
        setImageError(true)
        if (fallbackSrc) {
          setImageSrc(fallbackSrc)
        }
      }
      img.src = src
    }
  }, [inView, src, fallbackSrc, imageSrc])

  return (
    <div ref={ref} className={containerClassName}>
      <AnimatePresence mode="wait">
        {imageSrc ? (
          <motion.img
            key="image"
            src={imageSrc}
            alt={alt}
            className={className}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={props.style}
          />
        ) : (
          <motion.div
            key="placeholder"
            className={`bg-gray-200 dark:bg-gray-700 animate-pulse ${className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-center h-full">
              <Spinner size="sm" color="primary" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
