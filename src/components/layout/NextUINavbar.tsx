import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Avatar,
  Badge
} from '@nextui-org/react'
import { 
  User, 
  Settings, 
  LogOut,
  Shield,
  Calendar,
  Users,
  Award,
  Briefcase,
  Bell
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import ThemeToggle from '../ui/ThemeToggle'
import LanguageSwitcher from '../ui/LanguageSwitcher'

const NextUINavbar: React.FC = () => {
  const { user, signOut } = useAuth()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const handleSignOut = async () => {
    try {
      await signOut()
      navigate('/')
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'organizer':
        return <Calendar className="w-4 h-4" />
      case 'attendee':
        return <Users className="w-4 h-4" />
      case 'vendor':
        return <Briefcase className="w-4 h-4" />
      case 'sponsor':
        return <Award className="w-4 h-4" />
      default:
        return <User className="w-4 h-4" />
    }
  }

  const menuItems = [
    { name: t('navigation.home'), href: '/', show: true },
    { name: t('navigation.dashboard'), href: '/dashboard', show: !!user },
    { name: t('navigation.events'), href: '/events', show: !!user },
    { name: 'Admin Panel', href: '/admin', show: user?.role === 'organizer' },
  ]

  return (
    <Navbar 
      onMenuOpenChange={setIsMenuOpen}
      className="border-b border-divider bg-background/70 backdrop-blur-md"
      maxWidth="full"
      position="sticky"
    >
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        <NavbarBrand>
          <Link to={user ? '/dashboard' : '/'} className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SS</span>
            </div>
            <span className="font-bold text-xl text-foreground">SyncSphere</span>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {menuItems.filter(item => item.show).map((item) => (
          <NavbarItem key={item.name} isActive={location.pathname === item.href}>
            <Link
              to={item.href}
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === item.href ? 'text-primary font-medium' : ''
              }`}
            >
              {item.name}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent justify="end">
        <NavbarItem>
          <ThemeToggle />
        </NavbarItem>
        <NavbarItem>
          <LanguageSwitcher />
        </NavbarItem>
        
        {user ? (
          <>
            <NavbarItem>
              <Badge content="3" color="danger" size="sm">
                <Button isIconOnly variant="light" size="sm">
                  <Bell className="w-4 h-4" />
                </Button>
              </Badge>
            </NavbarItem>
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  color="primary"
                  name={user.full_name}
                  size="sm"
                  src={user.avatar_url}
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">{t('common.signedInAs')}</p>
                  <p className="font-semibold">{user.email}</p>
                </DropdownItem>
                <DropdownItem 
                  key="role" 
                  startContent={getRoleIcon(user.role)}
                  className="capitalize"
                >
                  {t(`auth.${user.role}`)}
                </DropdownItem>
                <DropdownItem key="settings" startContent={<Settings className="w-4 h-4" />}>
                  {t('navigation.settings')}
                </DropdownItem>
                <DropdownItem key="profile_page" startContent={<User className="w-4 h-4" />}>
                  {t('navigation.profile')}
                </DropdownItem>
                {user.role === 'organizer' ? (
                  <DropdownItem key="admin" startContent={<Shield className="w-4 h-4" />}>
                    Admin Panel
                  </DropdownItem>
                ) : null}
                <DropdownItem 
                  key="logout" 
                  color="danger" 
                  startContent={<LogOut className="w-4 h-4" />}
                  onPress={handleSignOut}
                >
                  {t('navigation.logout')}
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </>
        ) : (
          <NavbarItem>
            <Button 
              as={Link} 
              color="primary" 
              to="/auth" 
              variant="flat"
            >
              {t('navigation.login')}
            </Button>
          </NavbarItem>
        )}
      </NavbarContent>

      <NavbarMenu>
        {menuItems.filter(item => item.show).map((item, index) => (
          <NavbarMenuItem key={`${item.name}-${index}`}>
            <Link
              className={`w-full text-foreground hover:text-primary transition-colors ${
                location.pathname === item.href ? 'text-primary font-medium' : ''
              }`}
              to={item.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          </NavbarMenuItem>
        ))}
        {user && (
          <NavbarMenuItem>
            <Button
              className="w-full justify-start"
              color="danger"
              variant="light"
              startContent={<LogOut className="w-4 h-4" />}
              onPress={() => {
                setIsMenuOpen(false)
                handleSignOut()
              }}
            >
              {t('navigation.logout')}
            </Button>
          </NavbarMenuItem>
        )}
      </NavbarMenu>
    </Navbar>
  )
}

export default NextUINavbar
