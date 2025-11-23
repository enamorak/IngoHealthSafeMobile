import { projectId, publicAnonKey } from './supabase/info';
import { createClient } from '@supabase/supabase-js';

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f0742920`;

// Create Supabase client instance
const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

// Helper for making authenticated API requests
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('access_token');
  
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : `Bearer ${publicAnonKey}`,
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'API request failed');
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
}

// ============================================
// AUTH API
// ============================================

export const authAPI = {
  async signup(email: string, password: string, name: string) {
    return apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
  },

  async signin(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    if (data.session?.access_token) {
      localStorage.setItem('access_token', data.session.access_token);
      localStorage.setItem('user_id', data.user.id);
    }

    return data;
  },

  async signout() {
    await supabase.auth.signOut();
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_id');
  },

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    
    if (data.session?.access_token) {
      localStorage.setItem('access_token', data.session.access_token);
      localStorage.setItem('user_id', data.session.user.id);
    }

    return data.session;
  },
};

// ============================================
// PROFILE API
// ============================================

export const profileAPI = {
  async getProfile() {
    return apiRequest('/profile');
  },

  async updateProfile(updates: any) {
    return apiRequest('/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },
};

// ============================================
// FINANCE API
// ============================================

export const financeAPI = {
  async getBalance() {
    return apiRequest('/finance/balance');
  },

  async deposit(amount: number) {
    return apiRequest('/finance/deposit', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });
  },

  async withdraw(amount: number) {
    return apiRequest('/finance/withdraw', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });
  },

  async getTransactions() {
    return apiRequest('/finance/transactions');
  },

  async calculateInterest() {
    return apiRequest('/finance/calculate-interest', {
      method: 'POST',
    });
  },
};

// ============================================
// HEALTH API
// ============================================

export const healthAPI = {
  async getMetrics() {
    return apiRequest('/health/metrics');
  },

  async syncMetrics(metrics: {
    steps?: number;
    calories?: number;
    sleep?: number;
    activeMinutes?: number;
    heartRate?: number;
  }) {
    return apiRequest('/health/sync', {
      method: 'POST',
      body: JSON.stringify(metrics),
    });
  },

  async getHistory(days: number = 7) {
    return apiRequest(`/health/history?days=${days}`);
  },
};

// ============================================
// INSURANCE API
// ============================================

export const insuranceAPI = {
  async getCoverage() {
    return apiRequest('/insurance/coverage');
  },

  async getPolicies() {
    return apiRequest('/insurance/policies');
  },

  async createClaim(claim: {
    type: string;
    description: string;
    amount: number;
  }) {
    return apiRequest('/insurance/claim', {
      method: 'POST',
      body: JSON.stringify(claim),
    });
  },
};

// ============================================
// TELEMEDICINE API
// ============================================

export const telemedicineAPI = {
  async getAppointments() {
    return apiRequest('/telemedicine/appointments');
  },

  async bookAppointment(appointment: {
    doctorId: string;
    specialty: string;
    dateTime: string;
    type: 'online' | 'clinic';
  }) {
    return apiRequest('/telemedicine/book', {
      method: 'POST',
      body: JSON.stringify(appointment),
    });
  },

  async getDocuments() {
    return apiRequest('/telemedicine/documents');
  },

  async requestCertificate(data: {
    eventName: string;
    eventDate: string;
  }) {
    return apiRequest('/telemedicine/certificate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// ============================================
// UTILITY
// ============================================

export async function healthCheck() {
  return apiRequest('/health-check');
}