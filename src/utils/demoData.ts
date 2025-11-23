import { healthAPI, financeAPI } from './api';

// Initialize demo data for new users
export async function initializeDemoData() {
  try {
    // Check if already initialized
    const existing = localStorage.getItem('demo_initialized');
    if (existing) return;

    // Set initial health metrics
    await healthAPI.syncMetrics({
      steps: 8542,
      calories: 421,
      sleep: 452, // 7h 32m in minutes
      activeMinutes: 45,
      heartRate: 68,
    });

    // Set initial balance
    await financeAPI.deposit(500000);

    // Calculate initial interest
    await financeAPI.calculateInterest();

    localStorage.setItem('demo_initialized', 'true');
    console.log('Demo data initialized successfully');
  } catch (error) {
    console.error('Failed to initialize demo data:', error);
  }
}

// Simulate daily health sync
export function generateRandomHealthMetrics() {
  return {
    steps: Math.floor(7000 + Math.random() * 5000),
    calories: Math.floor(300 + Math.random() * 400),
    sleep: Math.floor(360 + Math.random() * 120), // 6-8 hours
    activeMinutes: Math.floor(30 + Math.random() * 60),
    heartRate: Math.floor(60 + Math.random() * 20),
  };
}
