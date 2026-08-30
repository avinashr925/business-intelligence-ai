/**
 * Auth & Persona Context
 * Governs active persona switching and enforces server-side role headers.
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { setAuthContext, api } from '../api/client';
import { UserContext } from '../types';

interface AuthContextType {
  currentUser: UserContext;
  currentRole: 'CEO' | 'Marketing Manager' | 'Operations Manager';
  switchPersona: (role: 'CEO' | 'Marketing Manager' | 'Operations Manager') => void;
  isLoading: boolean;
}

const DEFAULT_USERS: Record<string, UserContext> = {
  'CEO': {
    id: 'usr-ceo',
    email: 'ceo@retailcorp.ai',
    full_name: 'Eleanor Vance',
    role_id: 'CEO',
    allowed_domains: ['SALES', 'MARKETING', 'INVENTORY', 'EXECUTIVE', 'LOGISTICS', 'FINANCE'],
    restricted_columns: [],
    allowed_levers: ['STRATEGY', 'PRICING', 'MARKETING', 'INVENTORY', 'LOGISTICS']
  },
  'Marketing Manager': {
    id: 'usr-mkt',
    email: 'marketing.director@retailcorp.ai',
    full_name: 'Marcus Chen',
    role_id: 'Marketing Manager',
    allowed_domains: ['MARKETING', 'SALES'],
    restricted_columns: ['supplier_cost', 'executive_margin', 'warehouse_operational_cost'],
    allowed_levers: ['MARKETING', 'PRICING']
  },
  'Operations Manager': {
    id: 'usr-ops',
    email: 'ops.lead@retailcorp.ai',
    full_name: 'Sarah Jenkins',
    role_id: 'Operations Manager',
    allowed_domains: ['INVENTORY', 'LOGISTICS', 'SALES'],
    restricted_columns: ['campaign_cpa_confidential', 'executive_salary', 'channel_bidding_strategy'],
    allowed_levers: ['INVENTORY', 'LOGISTICS']
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<'CEO' | 'Marketing Manager' | 'Operations Manager'>('CEO');
  const [currentUser, setCurrentUser] = useState<UserContext>(DEFAULT_USERS['CEO']);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const switchPersona = (role: 'CEO' | 'Marketing Manager' | 'Operations Manager') => {
    setIsLoading(true);
    const user = DEFAULT_USERS[role];
    setCurrentRole(role);
    setCurrentUser(user);
    setAuthContext(user.id, role);
    setIsLoading(false);
  };

  useEffect(() => {
    setAuthContext(currentUser.id, currentRole);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, currentRole, switchPersona, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
