import React from 'react'
import { useTranslation } from 'react-i18next'
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button } from '@nextui-org/react'
import { Globe } from 'lucide-react'
import { motion } from 'framer-motion'

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
]

interface LanguageSwitcherProps {
  variant?: 'flat' | 'bordered' | 'light' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  className?: string
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'light',
  size = 'md',
  showText = false,
  className = ''
}) => {
  const { i18n } = useTranslation()
  
  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0]

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode)
  }

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Button
          variant={variant}
          size={size}
          className={`min-w-unit-0 ${className}`}
          startContent={
            showText ? (
              <span className="text-lg">{currentLanguage.flag}</span>
            ) : (
              <Globe className="w-4 h-4" />
            )
          }
        >
          {showText && (
            <span className="hidden sm:inline">
              {currentLanguage.name}
            </span>
          )}
        </Button>
      </DropdownTrigger>
      <DropdownMenu
        aria-label="Language selection"
        variant="flat"
        disallowEmptySelection
        selectionMode="single"
        selectedKeys={[currentLanguage.code]}
        onSelectionChange={(keys) => {
          const selectedKey = Array.from(keys)[0] as string
          handleLanguageChange(selectedKey)
        }}
      >
        {languages.map((language) => (
          <DropdownItem
            key={language.code}
            startContent={
              <motion.span
                className="text-lg"
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {language.flag}
              </motion.span>
            }
          >
            {language.name}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  )
}

export default LanguageSwitcher
