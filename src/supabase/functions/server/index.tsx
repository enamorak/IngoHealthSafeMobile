import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Helper to verify user authentication
async function verifyUser(authHeader: string | null) {
  if (!authHeader) return null;
  const token = authHeader.split(' ')[1];
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return null;
  return user;
}

// ============================================
// AUTH ROUTES
// ============================================

// Sign up new user
app.post('/make-server-f0742920/auth/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Initialize user data
    const userId = data.user.id;
    await kv.set(`user:${userId}:profile`, {
      id: userId,
      name,
      email,
      createdAt: new Date().toISOString(),
      kycVerified: false,
    });

    await kv.set(`user:${userId}:balance`, {
      balance: 0,
      baseRate: 7.0,
      healthBonus: 0,
      totalRate: 7.0,
    });

    await kv.set(`user:${userId}:health`, {
      healthScore: 0,
      steps: 0,
      calories: 0,
      sleep: 0,
      activeMinutes: 0,
      heartRate: 0,
    });

    return c.json({ 
      success: true, 
      user: data.user,
      message: 'User created successfully' 
    });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

// ============================================
// USER PROFILE ROUTES
// ============================================

// Get user profile
app.get('/make-server-f0742920/profile', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const profile = await kv.get(`user:${user.id}:profile`);
    return c.json({ profile });
  } catch (error) {
    console.log('Get profile error:', error);
    return c.json({ error: 'Failed to get profile' }, 500);
  }
});

// Update user profile
app.put('/make-server-f0742920/profile', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const updates = await c.req.json();
    const currentProfile = await kv.get(`user:${user.id}:profile`) || {};
    
    const updatedProfile = {
      ...currentProfile,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`user:${user.id}:profile`, updatedProfile);
    return c.json({ profile: updatedProfile });
  } catch (error) {
    console.log('Update profile error:', error);
    return c.json({ error: 'Failed to update profile' }, 500);
  }
});

// ============================================
// FINANCE ROUTES
// ============================================

// Get balance and rates
app.get('/make-server-f0742920/finance/balance', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const balance = await kv.get(`user:${user.id}:balance`) || {
      balance: 0,
      baseRate: 7.0,
      healthBonus: 0,
      totalRate: 7.0,
    };

    return c.json({ balance });
  } catch (error) {
    console.log('Get balance error:', error);
    return c.json({ error: 'Failed to get balance' }, 500);
  }
});

// Deposit funds
app.post('/make-server-f0742920/finance/deposit', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const { amount } = await c.req.json();
    if (!amount || amount <= 0) {
      return c.json({ error: 'Invalid amount' }, 400);
    }

    const currentBalance = await kv.get(`user:${user.id}:balance`) || {
      balance: 0,
      baseRate: 7.0,
      healthBonus: 0,
      totalRate: 7.0,
    };

    const newBalance = {
      ...currentBalance,
      balance: currentBalance.balance + amount,
    };

    await kv.set(`user:${user.id}:balance`, newBalance);

    // Add transaction record
    const transactionId = `tx:${user.id}:${Date.now()}`;
    await kv.set(transactionId, {
      userId: user.id,
      type: 'deposit',
      amount,
      date: new Date().toISOString(),
      description: 'Пополнение вклада',
    });

    return c.json({ 
      success: true, 
      balance: newBalance,
      transaction: { amount, type: 'deposit' }
    });
  } catch (error) {
    console.log('Deposit error:', error);
    return c.json({ error: 'Failed to deposit funds' }, 500);
  }
});

// Withdraw funds
app.post('/make-server-f0742920/finance/withdraw', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const { amount } = await c.req.json();
    if (!amount || amount <= 0) {
      return c.json({ error: 'Invalid amount' }, 400);
    }

    const currentBalance = await kv.get(`user:${user.id}:balance`) || {
      balance: 0,
      baseRate: 7.0,
      healthBonus: 0,
      totalRate: 7.0,
    };

    if (currentBalance.balance < amount) {
      return c.json({ error: 'Insufficient funds' }, 400);
    }

    const newBalance = {
      ...currentBalance,
      balance: currentBalance.balance - amount,
    };

    await kv.set(`user:${user.id}:balance`, newBalance);

    // Add transaction record
    const transactionId = `tx:${user.id}:${Date.now()}`;
    await kv.set(transactionId, {
      userId: user.id,
      type: 'withdrawal',
      amount: -amount,
      date: new Date().toISOString(),
      description: 'Вывод средств',
    });

    return c.json({ 
      success: true, 
      balance: newBalance,
      transaction: { amount: -amount, type: 'withdrawal' }
    });
  } catch (error) {
    console.log('Withdraw error:', error);
    return c.json({ error: 'Failed to withdraw funds' }, 500);
  }
});

// Get transactions
app.get('/make-server-f0742920/finance/transactions', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const transactions = await kv.getByPrefix(`tx:${user.id}:`);
    const sortedTransactions = transactions.sort((a: any, b: any) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return c.json({ transactions: sortedTransactions });
  } catch (error) {
    console.log('Get transactions error:', error);
    return c.json({ error: 'Failed to get transactions' }, 500);
  }
});

// Calculate and apply interest
app.post('/make-server-f0742920/finance/calculate-interest', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const balance = await kv.get(`user:${user.id}:balance`);
    const health = await kv.get(`user:${user.id}:health`);

    if (!balance || !health) {
      return c.json({ error: 'User data not found' }, 404);
    }

    const healthScore = health.healthScore || 0;
    let healthBonus = 0;

    if (healthScore >= 90) healthBonus = 2.0;
    else if (healthScore >= 80) healthBonus = 1.5;
    else if (healthScore >= 70) healthBonus = 1.0;
    else if (healthScore >= 60) healthBonus = 0.5;

    const totalRate = balance.baseRate + healthBonus;
    const monthlyRate = totalRate / 12 / 100;
    const interest = balance.balance * monthlyRate;

    const newBalance = {
      ...balance,
      balance: balance.balance + interest,
      healthBonus,
      totalRate,
    };

    await kv.set(`user:${user.id}:balance`, newBalance);

    // Add interest transaction
    const transactionId = `tx:${user.id}:${Date.now()}`;
    await kv.set(transactionId, {
      userId: user.id,
      type: 'interest',
      amount: interest,
      date: new Date().toISOString(),
      description: 'Начисление процентов',
    });

    return c.json({ 
      success: true, 
      balance: newBalance,
      interest,
      healthBonus
    });
  } catch (error) {
    console.log('Calculate interest error:', error);
    return c.json({ error: 'Failed to calculate interest' }, 500);
  }
});

// ============================================
// HEALTH ROUTES
// ============================================

// Get health metrics
app.get('/make-server-f0742920/health/metrics', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const health = await kv.get(`user:${user.id}:health`) || {
      healthScore: 0,
      steps: 0,
      calories: 0,
      sleep: 0,
      activeMinutes: 0,
      heartRate: 0,
    };

    return c.json({ health });
  } catch (error) {
    console.log('Get health metrics error:', error);
    return c.json({ error: 'Failed to get health metrics' }, 500);
  }
});

// Update health metrics
app.post('/make-server-f0742920/health/sync', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const metrics = await c.req.json();
    const currentHealth = await kv.get(`user:${user.id}:health`) || {};

    // Calculate health score based on metrics
    let score = 0;
    
    // Steps (max 20 points)
    const stepsScore = Math.min((metrics.steps || 0) / 10000 * 20, 20);
    score += stepsScore;

    // Calories (max 15 points)
    const caloriesScore = Math.min((metrics.calories || 0) / 600 * 15, 15);
    score += caloriesScore;

    // Sleep (max 25 points)
    const sleepHours = (metrics.sleep || 0) / 60; // convert minutes to hours
    const sleepScore = Math.min(sleepHours / 8 * 25, 25);
    score += sleepScore;

    // Active minutes (max 20 points)
    const activeScore = Math.min((metrics.activeMinutes || 0) / 60 * 20, 20);
    score += activeScore;

    // Heart rate (max 20 points) - optimal range 60-80
    const hr = metrics.heartRate || 70;
    const hrScore = hr >= 60 && hr <= 80 ? 20 : Math.max(0, 20 - Math.abs(70 - hr));
    score += hrScore;

    const healthScore = Math.round(score);

    const updatedHealth = {
      ...currentHealth,
      ...metrics,
      healthScore,
      lastSync: new Date().toISOString(),
    };

    await kv.set(`user:${user.id}:health`, updatedHealth);

    // Save daily history
    const historyKey = `health:${user.id}:${new Date().toISOString().split('T')[0]}`;
    await kv.set(historyKey, updatedHealth);

    return c.json({ 
      success: true, 
      health: updatedHealth 
    });
  } catch (error) {
    console.log('Health sync error:', error);
    return c.json({ error: 'Failed to sync health data' }, 500);
  }
});

// Get health history
app.get('/make-server-f0742920/health/history', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const days = parseInt(c.req.query('days') || '7');
    const history = await kv.getByPrefix(`health:${user.id}:`);
    
    const sortedHistory = history
      .sort((a: any, b: any) => new Date(b.lastSync).getTime() - new Date(a.lastSync).getTime())
      .slice(0, days);

    return c.json({ history: sortedHistory });
  } catch (error) {
    console.log('Get health history error:', error);
    return c.json({ error: 'Failed to get health history' }, 500);
  }
});

// ============================================
// INSURANCE ROUTES
// ============================================

// Get insurance coverage
app.get('/make-server-f0742920/insurance/coverage', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const health = await kv.get(`user:${user.id}:health`) || { healthScore: 0 };
    const healthScore = health.healthScore;

    // Base coverage 1.5M
    let coverage = 1500000;

    // Add bonus based on health score
    if (healthScore >= 90) coverage += 1500000;
    else if (healthScore >= 80) coverage += 1000000;
    else if (healthScore >= 70) coverage += 750000;
    else if (healthScore >= 60) coverage += 500000;
    else if (healthScore >= 50) coverage += 250000;

    const maxCoverage = 3000000;

    const insuranceData = {
      coverage,
      maxCoverage,
      healthScore,
      baseCoverage: 1500000,
      healthBonus: coverage - 1500000,
      coveragePercent: (coverage / maxCoverage) * 100,
    };

    return c.json({ insurance: insuranceData });
  } catch (error) {
    console.log('Get insurance coverage error:', error);
    return c.json({ error: 'Failed to get insurance coverage' }, 500);
  }
});

// Get active policies
app.get('/make-server-f0742920/insurance/policies', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const policies = await kv.getByPrefix(`policy:${user.id}:`);
    
    return c.json({ policies });
  } catch (error) {
    console.log('Get policies error:', error);
    return c.json({ error: 'Failed to get policies' }, 500);
  }
});

// Create insurance claim
app.post('/make-server-f0742920/insurance/claim', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const { type, description, amount } = await c.req.json();

    const claimId = `claim:${user.id}:${Date.now()}`;
    const claim = {
      id: claimId,
      userId: user.id,
      type,
      description,
      amount,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    await kv.set(claimId, claim);

    return c.json({ 
      success: true, 
      claim 
    });
  } catch (error) {
    console.log('Create claim error:', error);
    return c.json({ error: 'Failed to create claim' }, 500);
  }
});

// ============================================
// TELEMEDICINE ROUTES
// ============================================

// Get appointments
app.get('/make-server-f0742920/telemedicine/appointments', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const appointments = await kv.getByPrefix(`appointment:${user.id}:`);
    const sortedAppointments = appointments.sort((a: any, b: any) => 
      new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
    );

    return c.json({ appointments: sortedAppointments });
  } catch (error) {
    console.log('Get appointments error:', error);
    return c.json({ error: 'Failed to get appointments' }, 500);
  }
});

// Book appointment
app.post('/make-server-f0742920/telemedicine/book', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const { doctorId, specialty, dateTime, type } = await c.req.json();

    const appointmentId = `appointment:${user.id}:${Date.now()}`;
    const appointment = {
      id: appointmentId,
      userId: user.id,
      doctorId,
      specialty,
      dateTime,
      type, // 'online' or 'clinic'
      status: 'scheduled',
      createdAt: new Date().toISOString(),
    };

    await kv.set(appointmentId, appointment);

    return c.json({ 
      success: true, 
      appointment 
    });
  } catch (error) {
    console.log('Book appointment error:', error);
    return c.json({ error: 'Failed to book appointment' }, 500);
  }
});

// Get medical documents
app.get('/make-server-f0742920/telemedicine/documents', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const documents = await kv.getByPrefix(`document:${user.id}:`);
    const sortedDocuments = documents.sort((a: any, b: any) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return c.json({ documents: sortedDocuments });
  } catch (error) {
    console.log('Get documents error:', error);
    return c.json({ error: 'Failed to get documents' }, 500);
  }
});

// Request sports certificate
app.post('/make-server-f0742920/telemedicine/certificate', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const { eventName, eventDate } = await c.req.json();
    const health = await kv.get(`user:${user.id}:health`);

    if (!health || health.healthScore < 60) {
      return c.json({ 
        error: 'Health score too low for sports certificate. Consultation with doctor required.' 
      }, 400);
    }

    const certificateId = `document:${user.id}:cert:${Date.now()}`;
    const certificate = {
      id: certificateId,
      userId: user.id,
      type: 'sports_certificate',
      eventName,
      eventDate,
      healthScore: health.healthScore,
      status: 'approved',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 days
    };

    await kv.set(certificateId, certificate);

    return c.json({ 
      success: true, 
      certificate 
    });
  } catch (error) {
    console.log('Certificate request error:', error);
    return c.json({ error: 'Failed to request certificate' }, 500);
  }
});

// Health check
app.get('/make-server-f0742920/health-check', (c) => {
  return c.json({ 
    status: 'ok', 
    service: 'IngoHealthSafe API',
    timestamp: new Date().toISOString() 
  });
});

Deno.serve(app.fetch);
