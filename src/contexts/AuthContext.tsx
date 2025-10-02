import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { User } from '../lib/supabase'
import { User as SupabaseUser } from '@supabase/supabase-js'

interface AuthContextType {
  user: User | null
  supabaseUser: SupabaseUser | null
  loading: boolean
  signUp: (email: string, password: string, role: string, fullName: string) => Promise<{ data: any; error: any }>
  signIn: (email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [supabaseUser, setSupabaseUser] = useState<SupabaseUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for demo user in localStorage
    const demoUser = localStorage.getItem('syncsphere_demo_user')
    if (demoUser) {
      setUser(JSON.parse(demoUser))
    }
    setLoading(false)
  }, [])

  const signUp = async (email: string, password: string, role: string, fullName: string) => {
    try {
      setLoading(true)
      
      // Demo mode - create mock user
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        role: role as 'organizer' | 'attendee' | 'vendor' | 'sponsor',
        full_name: fullName,
        avatar_url: undefined,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
      
      setUser(mockUser)
      localStorage.setItem('syncsphere_demo_user', JSON.stringify(mockUser))
      return { data: { user: mockUser }, error: null }
    } catch (error: any) {
      return { data: null, error }
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true)
      
      // Demo mode - check for existing demo user
      const demoUser = localStorage.getItem('syncsphere_demo_user')
      if (demoUser) {
        const user = JSON.parse(demoUser)
        if (user.email === email) {
          setUser(user)
          return
        }
      }
      throw new Error('Invalid credentials')
    } catch (error: any) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signInWithGoogle = async () => {
    // Demo mode - create a demo Google user
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      email: 'demo@google.com',
      role: 'attendee' as 'organizer' | 'attendee' | 'vendor' | 'sponsor',
      full_name: 'Demo Google User',
      avatar_url: undefined,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    setUser(mockUser)
    localStorage.setItem('syncsphere_demo_user', JSON.stringify(mockUser))
  }

  const signOut = async () => {
    localStorage.removeItem('syncsphere_demo_user')
    setUser(null)
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) throw new Error('No user logged in')
    
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('syncsphere_demo_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    supabaseUser,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
