import React from 'react'
import { Button } from '@nextui-org/react'
import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../../contexts/ThemeContext'

interface ThemeToggleProps {
  variant?: 'flat' | 'bordered' | 'light' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showText?: boolean
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'light',
  size = 'md',
  className = '',
  showText = false
}) => {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      variant={variant}
      size={size}
      className={`min-w-unit-0 ${className}`}
      onPress={toggleTheme}
      startContent={
        <motion.div
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-yellow-500" />
          ) : (
            <Moon className="w-4 h-4 text-blue-500" />
          )}
        </motion.div>
      }
    >
      {showText && (
        <span className="hidden sm:inline">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </span>
      )}
    </Button>
  )
}

export default ThemeToggle
