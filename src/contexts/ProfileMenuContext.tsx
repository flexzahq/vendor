import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

interface ProfileMenuContextValue {
  profileOpen: boolean
  setProfileOpen: (open: boolean) => void
  openProfile: () => void
}

const ProfileMenuContext = createContext<ProfileMenuContextValue | null>(null)

export function ProfileMenuProvider({ children }: { children: ReactNode }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const openProfile = useCallback(() => setProfileOpen(true), [])

  const value = useMemo(
    () => ({ profileOpen, setProfileOpen, openProfile }),
    [profileOpen],
  )

  return (
    <ProfileMenuContext.Provider value={value}>
      {children}
    </ProfileMenuContext.Provider>
  )
}

export function useProfileMenu() {
  const ctx = useContext(ProfileMenuContext)
  if (!ctx) {
    throw new Error('useProfileMenu must be used within ProfileMenuProvider')
  }
  return ctx
}
