import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Helper function to create Supabase client
const createSupabaseClient = (accessToken?: string) => {
  return createClient(
    Deno.env.get('SUPABASE_URL') || '',
    accessToken || Deno.env.get('SUPABASE_ANON_KEY') || '',
  );
};

// Health check endpoint
app.get("/make-server-84b1c4f2/health", (c) => {
  return c.json({ status: "ok" });
});

// ============== AUTH ROUTES ==============

// Sign up new user
app.post("/make-server-84b1c4f2/auth/signup", async (c) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    
    const { email, password, name, role = 'driver' } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: 'Email, password, and name are required' }, 400);
    }
    
    // Valid roles: driver, instructor, admin
    if (!['driver', 'instructor', 'admin'].includes(role)) {
      return c.json({ error: 'Invalid role' }, 400);
    }
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.log(`Signup error while creating user account for ${email}: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }
    
    // Store user info in KV
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email: data.user.email,
      name,
      role,
      createdAt: new Date().toISOString()
    });
    
    return c.json({ user: data.user, message: 'User created successfully' });
  } catch (error: any) {
    console.log(`Signup error: ${error.message}`);
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

// Get current session
app.get("/make-server-84b1c4f2/auth/session", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ session: null });
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const { data, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !data.user) {
      return c.json({ session: null });
    }
    
    // Get user details from KV
    const userDetails = await kv.get(`user:${data.user.id}`);
    
    return c.json({
      session: {
        user: data.user,
        userDetails: userDetails || { role: 'driver' }
      }
    });
  } catch (error: any) {
    console.log(`Session error: ${error.message}`);
    return c.json({ session: null });
  }
});

// ============== SCENARIO MANAGEMENT ROUTES ==============

// Get all scenarios
app.get("/make-server-84b1c4f2/scenarios", async (c) => {
  try {
    const scenarios = await kv.getByPrefix('scenario:');
    return c.json({ scenarios: scenarios || [] });
  } catch (error: any) {
    console.log(`Error fetching scenarios: ${error.message}`);
    return c.json({ error: 'Failed to fetch scenarios' }, 500);
  }
});

// Create scenario (admin only)
app.post("/make-server-84b1c4f2/scenarios", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    // Check if user is admin
    const userDetails = await kv.get(`user:${user.id}`);
    if (!userDetails || userDetails.role !== 'admin') {
      return c.json({ error: 'Forbidden: Admin access required' }, 403);
    }
    
    const { title, difficulty, description, videoUrl, hazards } = await c.req.json();
    
    if (!title || !difficulty || !description) {
      return c.json({ error: 'Title, difficulty, and description are required' }, 400);
    }
    
    const scenarioId = crypto.randomUUID();
    const scenario = {
      id: scenarioId,
      title,
      difficulty,
      description,
      videoUrl: videoUrl || '', // Placeholder for video
      createdAt: new Date().toISOString(),
      createdBy: user.id
    };
    
    await kv.set(`scenario:${scenarioId}`, scenario);
    
    // Store hazards if provided
    if (hazards && Array.isArray(hazards)) {
      for (const hazard of hazards) {
        const hazardId = crypto.randomUUID();
        await kv.set(`hazard:${scenarioId}:${hazardId}`, {
          id: hazardId,
          scenarioId,
          appearTime: hazard.appearTime,
          severity: hazard.severity || 'medium',
          description: hazard.description || ''
        });
      }
    }
    
    return c.json({ scenario, message: 'Scenario created successfully' });
  } catch (error: any) {
    console.log(`Error creating scenario: ${error.message}`);
    return c.json({ error: 'Failed to create scenario' }, 500);
  }
});

// Get scenario hazards
app.get("/make-server-84b1c4f2/scenarios/:scenarioId/hazards", async (c) => {
  try {
    const scenarioId = c.req.param('scenarioId');
    const hazards = await kv.getByPrefix(`hazard:${scenarioId}:`);
    return c.json({ hazards: hazards || [] });
  } catch (error: any) {
    console.log(`Error fetching hazards: ${error.message}`);
    return c.json({ error: 'Failed to fetch hazards' }, 500);
  }
});

// ============== TEST MANAGEMENT ROUTES ==============

// Start a new test
app.post("/make-server-84b1c4f2/tests/start", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    // Get 10 random scenarios for the test
    const allScenarios = await kv.getByPrefix('scenario:');
    
    if (!allScenarios || allScenarios.length < 10) {
      return c.json({ error: 'Not enough scenarios available. At least 10 required.' }, 400);
    }
    
    // Shuffle and take first 10
    const shuffled = [...allScenarios].sort(() => Math.random() - 0.5);
    const testScenarios = shuffled.slice(0, 10);
    
    const testId = crypto.randomUUID();
    const test = {
      id: testId,
      userId: user.id,
      scenarios: testScenarios.map(s => s.id),
      startedAt: new Date().toISOString(),
      status: 'in_progress'
    };
    
    await kv.set(`test:${testId}`, test);
    
    return c.json({ test, scenarios: testScenarios });
  } catch (error: any) {
    console.log(`Error starting test: ${error.message}`);
    return c.json({ error: 'Failed to start test' }, 500);
  }
});

// Submit response to a hazard
app.post("/make-server-84b1c4f2/tests/:testId/responses", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const testId = c.req.param('testId');
    const { scenarioId, clickTime, hazardDetected } = await c.req.json();
    
    if (!scenarioId || clickTime === undefined) {
      return c.json({ error: 'ScenarioId and clickTime are required' }, 400);
    }
    
    // Get scenario hazards
    const hazards = await kv.getByPrefix(`hazard:${scenarioId}:`);
    
    // Calculate if response was correct and reaction time
    let isCorrect = false;
    let reactionTime = 0;
    let closestHazard = null;
    
    if (hazards && hazards.length > 0) {
      // Find the closest hazard to the click time
      let minTimeDiff = Infinity;
      
      for (const hazard of hazards) {
        const timeDiff = Math.abs(clickTime - hazard.appearTime);
        if (timeDiff < minTimeDiff) {
          minTimeDiff = timeDiff;
          closestHazard = hazard;
        }
      }
      
      // Consider it correct if clicked within 3 seconds of hazard
      if (closestHazard && minTimeDiff <= 3000) {
        isCorrect = true;
        reactionTime = clickTime - closestHazard.appearTime;
      }
    }
    
    const responseId = crypto.randomUUID();
    const response = {
      id: responseId,
      testId,
      userId: user.id,
      scenarioId,
      clickTime,
      hazardDetected,
      isCorrect,
      reactionTime,
      timestamp: new Date().toISOString()
    };
    
    await kv.set(`response:${testId}:${scenarioId}`, response);
    
    return c.json({ response });
  } catch (error: any) {
    console.log(`Error submitting response: ${error.message}`);
    return c.json({ error: 'Failed to submit response' }, 500);
  }
});

// Complete test and get results
app.post("/make-server-84b1c4f2/tests/:testId/complete", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const testId = c.req.param('testId');
    
    // Get all responses for this test
    const responses = await kv.getByPrefix(`response:${testId}:`);
    
    if (!responses || responses.length === 0) {
      return c.json({ error: 'No responses found for this test' }, 400);
    }
    
    // Calculate results
    const correctResponses = responses.filter(r => r.isCorrect);
    const totalScore = (correctResponses.length / 10) * 100;
    const avgReactionTime = correctResponses.length > 0
      ? correctResponses.reduce((sum, r) => sum + (r.reactionTime || 0), 0) / correctResponses.length
      : 0;
    
    const result = {
      testId,
      userId: user.id,
      totalScore,
      correctCount: correctResponses.length,
      missedCount: 10 - correctResponses.length,
      avgReactionTime,
      completedAt: new Date().toISOString()
    };
    
    await kv.set(`result:${user.id}:${testId}`, result);
    
    // Update test status
    const test = await kv.get(`test:${testId}`);
    if (test) {
      test.status = 'completed';
      test.completedAt = new Date().toISOString();
      await kv.set(`test:${testId}`, test);
    }
    
    return c.json({ result });
  } catch (error: any) {
    console.log(`Error completing test: ${error.message}`);
    return c.json({ error: 'Failed to complete test' }, 500);
  }
});

// ============== USER & ANALYTICS ROUTES ==============

// Get user's test history
app.get("/make-server-84b1c4f2/users/:userId/tests", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const userId = c.req.param('userId');
    
    // Get user details to check permissions
    const userDetails = await kv.get(`user:${user.id}`);
    
    // Only allow users to see their own tests, or instructors/admins to see others
    if (user.id !== userId && (!userDetails || (userDetails.role !== 'instructor' && userDetails.role !== 'admin'))) {
      return c.json({ error: 'Forbidden' }, 403);
    }
    
    const results = await kv.getByPrefix(`result:${userId}:`);
    
    return c.json({ results: results || [] });
  } catch (error: any) {
    console.log(`Error fetching user tests: ${error.message}`);
    return c.json({ error: 'Failed to fetch user tests' }, 500);
  }
});

// Get all users (instructor/admin only)
app.get("/make-server-84b1c4f2/users", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const userDetails = await kv.get(`user:${user.id}`);
    
    if (!userDetails || (userDetails.role !== 'instructor' && userDetails.role !== 'admin')) {
      return c.json({ error: 'Forbidden: Instructor or Admin access required' }, 403);
    }
    
    const users = await kv.getByPrefix('user:');
    
    // Filter to show only drivers for instructors
    if (userDetails.role === 'instructor') {
      const drivers = users.filter(u => u.role === 'driver');
      return c.json({ users: drivers });
    }
    
    return c.json({ users: users || [] });
  } catch (error: any) {
    console.log(`Error fetching users: ${error.message}`);
    return c.json({ error: 'Failed to fetch users' }, 500);
  }
});

// Get system-wide statistics (admin only)
app.get("/make-server-84b1c4f2/analytics/system", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const userDetails = await kv.get(`user:${user.id}`);
    
    if (!userDetails || userDetails.role !== 'admin') {
      return c.json({ error: 'Forbidden: Admin access required' }, 403);
    }
    
    const users = await kv.getByPrefix('user:');
    const scenarios = await kv.getByPrefix('scenario:');
    const tests = await kv.getByPrefix('test:');
    
    // Get all results
    const allResults: any[] = [];
    for (const u of users || []) {
      const userResults = await kv.getByPrefix(`result:${u.id}:`);
      if (userResults) {
        allResults.push(...userResults);
      }
    }
    
    const completedTests = allResults.length;
    const avgScore = completedTests > 0
      ? allResults.reduce((sum, r) => sum + (r.totalScore || 0), 0) / completedTests
      : 0;
    const avgReactionTime = completedTests > 0
      ? allResults.reduce((sum, r) => sum + (r.avgReactionTime || 0), 0) / completedTests
      : 0;
    
    return c.json({
      stats: {
        totalUsers: users?.length || 0,
        totalScenarios: scenarios?.length || 0,
        totalTests: tests?.length || 0,
        completedTests,
        avgScore: Math.round(avgScore),
        avgReactionTime: Math.round(avgReactionTime)
      }
    });
  } catch (error: any) {
    console.log(`Error fetching system analytics: ${error.message}`);
    return c.json({ error: 'Failed to fetch analytics' }, 500);
  }
});

Deno.serve(app.fetch);