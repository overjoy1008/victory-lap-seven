import React from 'react';
import { browserLocalPersistence, onAuthStateChanged, setPersistence, signOut, User } from 'firebase/auth';
import { getFirebaseAuth } from '../firebase/client';

export type UserProfile = {
  uid: string;
  fullName: string;
  handle: string;
  email: string;
  photoURL: string;
  tier: string;
  exp: number;
  streak: number;
};

type CachedProfile = {
  expiresAt: number;
  profile: UserProfile;
  uid: string;
};

type AuthContextValue = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  refreshProfile: () => Promise<UserProfile | null>;
  updateProfile: (patch: Partial<UserProfile>) => void;
  logout: () => Promise<void>;
};

const PROFILE_CACHE_KEY = 'vls-auth-profile';
const PROFILE_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

function readCachedProfile(uid: string) {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const cached = JSON.parse(window.localStorage.getItem(PROFILE_CACHE_KEY) || 'null') as CachedProfile | null;

    if (!cached || cached.uid !== uid || cached.expiresAt <= Date.now()) {
      return null;
    }

    return cached.profile;
  } catch {
    window.localStorage.removeItem(PROFILE_CACHE_KEY);
    return null;
  }
}

function writeCachedProfile(profile: UserProfile) {
  if (typeof window === 'undefined') {
    return;
  }

  const cached: CachedProfile = {
    expiresAt: Date.now() + PROFILE_CACHE_TTL_MS,
    profile,
    uid: profile.uid,
  };

  window.localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(cached));
}

function clearCachedProfile() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(PROFILE_CACHE_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [loading, setLoading] = React.useState(true);

  const fetchProfile = React.useCallback(async (currentUser: User, force = false) => {
    if (!force) {
      const cachedProfile = readCachedProfile(currentUser.uid);

      if (cachedProfile) {
        setProfile(cachedProfile);
        return cachedProfile;
      }
    }

    const idToken = await currentUser.getIdToken();
    const response = await fetch('/api/auth/me', {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    if (!response.ok) {
      clearCachedProfile();
      setProfile(null);
      return null;
    }

    const data = await response.json();
    writeCachedProfile(data.profile);
    setProfile(data.profile);
    return data.profile as UserProfile;
  }, []);

  const refreshProfile = React.useCallback(async () => {
    if (!user) {
      return null;
    }

    return fetchProfile(user, true);
  }, [fetchProfile, user]);

  const updateProfile = React.useCallback((patch: Partial<UserProfile>) => {
    setProfile((currentProfile) => {
      if (!currentProfile) {
        return currentProfile;
      }

      const nextProfile = { ...currentProfile, ...patch };
      writeCachedProfile(nextProfile);
      return nextProfile;
    });
  }, []);

  const logout = React.useCallback(async () => {
    await signOut(getFirebaseAuth());
    clearCachedProfile();
    setUser(null);
    setProfile(null);
  }, []);

  React.useEffect(() => {
    const auth = getFirebaseAuth();

    void setPersistence(auth, browserLocalPersistence);

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);

      if (!nextUser) {
        clearCachedProfile();
        setProfile(null);
        setLoading(false);
        return;
      }

      await fetchProfile(nextUser);
      setLoading(false);
    });

    return unsubscribe;
  }, [fetchProfile]);

  const value = React.useMemo(
    () => ({ user, profile, loading, refreshProfile, updateProfile, logout }),
    [loading, logout, profile, refreshProfile, updateProfile, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = React.useContext(AuthContext);

  if (!value) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return value;
}
