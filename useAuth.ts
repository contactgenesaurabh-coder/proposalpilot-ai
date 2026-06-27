import { useState, useEffect, useCallback } from 'react';
import { User, ADMIN_EMAILS, FREE_TIER_LIMITS, PRO_TIER_LIMITS, ADMIN_TIER_LIMITS, UsageLimits } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('pp_user');
    return stored ? JSON.parse(stored) : null;
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('pp_dark_mode') === 'true';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('pp_dark_mode', darkMode.toString());
  }, [darkMode]);

  const getLimits = useCallback((): UsageLimits => {
    if (!user) return FREE_TIER_LIMITS;
    if (user.isAdmin) return ADMIN_TIER_LIMITS;
    if (user.tier === 'pro') return PRO_TIER_LIMITS;
    return FREE_TIER_LIMITS;
  }, [user]);

  const checkUsage = useCallback((type: 'proposal' | 'ai' | 'upload' | 'citation'): boolean => {
    if (!user) return false;
    const limits = getLimits();
    const usage = user.usage;

    const today = new Date().toISOString().split('T')[0];
    if (usage.lastResetDate !== today) {
      usage.aiRequestsToday = 0;
      usage.uploadsToday = 0;
      usage.citationsSearchedToday = 0;
      usage.lastResetDate = today;
    }

    switch (type) {
      case 'proposal':
        return usage.proposalsCreated < limits.maxProposals;
      case 'ai':
        return usage.aiRequestsToday < limits.maxAiRequestsPerDay;
      case 'upload':
        return usage.uploadsToday < limits.maxUploadsPerDay;
      case 'citation':
        return usage.citationsSearchedToday < limits.maxCitationsPerDay;
      default:
        return false;
    }
  }, [user, getLimits]);

  const incrementUsage = useCallback((type: 'proposal' | 'ai' | 'upload' | 'citation') => {
    if (!user) return;
    const updated = { ...user };
    const today = new Date().toISOString().split('T')[0];

    if (updated.usage.lastResetDate !== today) {
      updated.usage.aiRequestsToday = 0;
      updated.usage.uploadsToday = 0;
      updated.usage.citationsSearchedToday = 0;
      updated.usage.lastResetDate = today;
    }

    switch (type) {
      case 'proposal':
        updated.usage.proposalsCreated++;
        break;
      case 'ai':
        updated.usage.aiRequestsToday++;
        break;
      case 'upload':
        updated.usage.uploadsToday++;
        break;
      case 'citation':
        updated.usage.citationsSearchedToday++;
        break;
    }

    setUser(updated);
    localStorage.setItem('pp_user', JSON.stringify(updated));
  }, [user]);

  const login = useCallback((email: string) => {
    const isAdmin = ADMIN_EMAILS.includes(email.toLowerCase());
    const newUser: User = {
      email,
      tier: isAdmin ? 'admin' : 'free',
      isAdmin,
      usage: {
        proposalsCreated: 0,
        aiRequestsToday: 0,
        aiRequestsMonth: 0,
        citationsSearchedToday: 0,
        uploadsToday: 0,
        lastResetDate: new Date().toISOString().split('T')[0]
      }
    };
    setUser(newUser);
    localStorage.setItem('pp_user', JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('pp_user');
  }, []);

  const upgradeToPro = useCallback(() => {
    if (!user || user.isAdmin) return;
    const updated = { ...user, tier: 'pro' as const };
    setUser(updated);
    localStorage.setItem('pp_user', JSON.stringify(updated));
  }, [user]);

  return {
    user,
    isLoggedIn: !!user,
    isAdmin: user?.isAdmin || false,
    tier: user?.tier || 'free',
    limits: getLimits(),
    darkMode,
    setDarkMode,
    checkUsage,
    incrementUsage,
    login,
    logout,
    upgradeToPro
  };
}