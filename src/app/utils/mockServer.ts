// Mock server API for local development
// Simulates all backend endpoints using localStorage

interface Scenario {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  videoUrl: string;
  createdAt: string;
  createdBy: string;
  hazards?: Hazard[];
  dangerStart: number; // in seconds
  dangerEnd: number; // in seconds
}

interface Hazard {
  id: string;
  scenarioId: string;
  appearTime: number;
  severity: string;
  description: string;
}

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

interface TestResult {
  id: string;
  userId: string;
  testId: string;
  totalScore: number;
  correctCount: number;
  missedCount: number;
  avgReactionTime: number;
  responses: any[];
  completedAt: string;
}

const STORAGE_KEYS = {
  SCENARIOS: 'mockServer_scenarios',
  HAZARDS: 'mockServer_hazards',
  TESTS: 'mockServer_tests',
  RESULTS: 'mockServer_results',
  USERS: 'mockAuth_users' // Share with mockAuth
};

// Generate UUID
function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Get data from storage
function getStorageData<T>(key: string): T[] {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

// Save data to storage
function saveStorageData<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

// Verify access token and get user
function verifyToken(accessToken: string | null): User | null {
  if (!accessToken) return null;

  const sessionJson = localStorage.getItem('mockAuth_session');
  if (!sessionJson) return null;

  const session = JSON.parse(sessionJson);
  if (session.access_token !== accessToken) return null;

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.user_metadata.name,
    role: session.user.user_metadata.role,
    createdAt: session.user.created_at
  };
}

// Initialize demo data
function initializeDemoData(): void {
  const scenarios = getStorageData<Scenario>(STORAGE_KEYS.SCENARIOS);

  if (scenarios.length === 0) {
    // Create 10 demo scenarios
    const demoScenarios: Scenario[] = [
      {
        id: generateId(),
        title: 'Urban Pedestrian Crossing',
        difficulty: 'easy',
        description: 'Pedestrian suddenly crosses at a busy urban intersection',
        videoUrl: '/scenarios/test1.mp4',

        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 5,
        dangerEnd: 10
      },
      {
        id: generateId(),
        title: 'Highway Lane Change',
        difficulty: 'medium',
        description: 'Vehicle changes lanes without signaling on highway',
        videoUrl: '/scenarios/test1.mp4',

        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 15,
        dangerEnd: 20
      },
      {
        id: generateId(),
        title: 'Cyclist at Junction',
        difficulty: 'medium',
        description: 'Cyclist appears from blind spot at junction',
        videoUrl: 'https://youtu.be/ffeCIM-v4Uc?si=Wu0wB3SvI4qGLqgd',
        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 25,
        dangerEnd: 30
      },
      {
        id: generateId(),
        title: 'School Zone Children',
        difficulty: 'hard',
        description: 'Children running near parked cars in school zone',
        videoUrl: 'https://www.youtube.com/embed/D7jQZPGdDuQ',
        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 35,
        dangerEnd: 40
      },
      {
        id: generateId(),
        title: 'Roundabout Navigation',
        difficulty: 'medium',
        description: 'Multiple vehicles entering roundabout',
        videoUrl: 'https://www.youtube.com/embed/OaJv0QIDP44',
        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 45,
        dangerEnd: 50
      },
      {
        id: generateId(),
        title: 'Parking Lot Hazards',
        difficulty: 'easy',
        description: 'Reversing vehicle and pedestrians in parking lot',
        videoUrl: 'https://www.youtube.com/embed/D7jQZPGdDuQ',
        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 55,
        dangerEnd: 60
      },
      {
        id: generateId(),
        title: 'Night Driving Scenario',
        difficulty: 'hard',
        description: 'Reduced visibility with unexpected obstacles',
        videoUrl: 'https://www.youtube.com/embed/OaJv0QIDP44',
        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 65,
        dangerEnd: 70
      },
      {
        id: generateId(),
        title: 'Emergency Vehicle Approach',
        difficulty: 'medium',
        description: 'Ambulance approaching from behind',
        videoUrl: 'https://www.youtube.com/embed/D7jQZPGdDuQ',
        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 75,
        dangerEnd: 80
      },
      {
        id: generateId(),
        title: 'Rural Road Wildlife',
        difficulty: 'hard',
        description: 'Animals crossing rural road unexpectedly',
        videoUrl: 'https://www.youtube.com/embed/OaJv0QIDP44',
        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 85,
        dangerEnd: 90
      },
      {
        id: generateId(),
        title: 'Traffic Light Sequence',
        difficulty: 'easy',
        description: 'Vehicle running red light at intersection',
        videoUrl: 'https://www.youtube.com/embed/D7jQZPGdDuQ',
        createdAt: new Date().toISOString(),
        createdBy: 'system',
        dangerStart: 95,
        dangerEnd: 100
      }
    ];

    saveStorageData(STORAGE_KEYS.SCENARIOS, demoScenarios);
    console.log('✅ Demo scenarios initialized:', demoScenarios.length);
  }
}

// Mock server API
export const mockServer = {
  // Get all scenarios
  async getScenarios(accessToken: string | null) {
    initializeDemoData();
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    const scenarios = getStorageData<Scenario>(STORAGE_KEYS.SCENARIOS);
    return { scenarios, status: 200 };
  },

  // Create scenario (admin only)
  async createScenario(accessToken: string | null, data: any) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    if (user.role !== 'admin') {
      return { error: 'Forbidden: Admin access required', status: 403 };
    }

    const { title, difficulty, description, videoUrl, hazards, dangerStart, dangerEnd } = data;

    if (!title || !difficulty || !description) {
      return { error: 'Title, difficulty, and description are required', status: 400 };
    }

    const scenarios = getStorageData<Scenario>(STORAGE_KEYS.SCENARIOS);
    const scenarioId = generateId();

    const scenario: Scenario = {
      id: scenarioId,
      title,
      difficulty,
      description,
      videoUrl: videoUrl || '',
      createdAt: new Date().toISOString(),
      createdBy: user.id,
      dangerStart: dangerStart || 0,
      dangerEnd: dangerEnd || 0
    };

    scenarios.push(scenario);
    saveStorageData(STORAGE_KEYS.SCENARIOS, scenarios);

    // Store hazards if provided
    if (hazards && Array.isArray(hazards)) {
      const allHazards = getStorageData<Hazard>(STORAGE_KEYS.HAZARDS);

      for (const hazard of hazards) {
        const hazardId = generateId();
        allHazards.push({
          id: hazardId,
          scenarioId,
          appearTime: hazard.appearTime,
          severity: hazard.severity || 'medium',
          description: hazard.description || ''
        });
      }

      saveStorageData(STORAGE_KEYS.HAZARDS, allHazards);
    }

    return { scenario, message: 'Scenario created successfully', status: 200 };
  },

  // Delete scenario (admin only)
  async deleteScenario(accessToken: string | null, scenarioId: string) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    if (user.role !== 'admin') {
      return { error: 'Forbidden: Admin access required', status: 403 };
    }

    // Remove scenario
    const scenarios = getStorageData<Scenario>(STORAGE_KEYS.SCENARIOS);
    const updatedScenarios = scenarios.filter(s => s.id !== scenarioId);

    if (scenarios.length === updatedScenarios.length) {
      return { error: 'Scenario not found', status: 404 };
    }

    saveStorageData(STORAGE_KEYS.SCENARIOS, updatedScenarios);

    // Remove associated hazards
    const allHazards = getStorageData<Hazard>(STORAGE_KEYS.HAZARDS);
    const updatedHazards = allHazards.filter(h => h.scenarioId !== scenarioId);
    saveStorageData(STORAGE_KEYS.HAZARDS, updatedHazards);

    return { message: 'Scenario deleted successfully', status: 200 };
  },

  // Get scenario hazards
  async getScenarioHazards(accessToken: string | null, scenarioId: string) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    const allHazards = getStorageData<Hazard>(STORAGE_KEYS.HAZARDS);
    const hazards = allHazards.filter(h => h.scenarioId === scenarioId);

    return { hazards, status: 200 };
  },

  // Start test
  async startTest(accessToken: string | null, scenarioIds?: string[]) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    // Get all scenarios
    const allScenarios = getStorageData<Scenario>(STORAGE_KEYS.SCENARIOS);

    if (allScenarios.length < 10) {
      return { error: 'Not enough scenarios available. At least 10 required.', status: 400 };
    }

    // Shuffle and take first 10 scenarios
    const shuffled = [...allScenarios].sort(() => Math.random() - 0.5);
    const testScenarios = shuffled.slice(0, 10);

    const testId = generateId();
    const test = {
      id: testId,
      userId: user.id,
      scenarioIds: testScenarios.map(s => s.id),
      scenarios: testScenarios,
      startedAt: new Date().toISOString(),
      status: 'in_progress'
    };

    const tests = getStorageData(STORAGE_KEYS.TESTS);
    tests.push(test);
    saveStorageData(STORAGE_KEYS.TESTS, tests);

    return { test, scenarios: testScenarios, status: 200 };
  },

  // Complete test and save results
  async completeTest(accessToken: string | null, testId: string, responses: any[]) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    // Calculate results from responses
    const totalPoints = responses.reduce((sum, r) => sum + (r.score || 0), 0);
    const maxPossibleScore = responses.length * 5;
    const totalScore = (totalPoints / maxPossibleScore) * 100;
    const correctCount = responses.filter(r => (r.score || 0) > 0).length;

    // Calculate average reaction time (for clicked responses only)
    const clickedResponses = responses.filter(r => r.hasClicked);
    const avgReactionTime = clickedResponses.length > 0
      ? clickedResponses.reduce((sum, r) => {
        const reactionDelay = r.clickTime - r.dangerStart;
        return sum + (reactionDelay >= 0 ? reactionDelay * 1000 : 0); // Convert to ms
      }, 0) / clickedResponses.length
      : 0;

    const result: TestResult = {
      id: generateId(),
      userId: user.id,
      testId,
      totalScore,
      correctCount,
      missedCount: responses.length - correctCount,
      avgReactionTime: Math.round(avgReactionTime),
      responses,
      completedAt: new Date().toISOString()
    };

    const results = getStorageData<TestResult>(STORAGE_KEYS.RESULTS);
    results.push(result);
    saveStorageData(STORAGE_KEYS.RESULTS, results);

    return { result, status: 200 };
  },

  // Get user test history
  async getUserTests(accessToken: string | null) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    const allResults = getStorageData<TestResult>(STORAGE_KEYS.RESULTS);
    const results = allResults.filter(r => r.userId === user.id);

    return { results, status: 200 };
  },

  // Get all users (admin/instructor only)
  async getUsers(accessToken: string | null) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    if (user.role !== 'admin' && user.role !== 'instructor') {
      return { error: 'Forbidden', status: 403 };
    }

    const usersData = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!usersData) {
      return { users: [], status: 200 };
    }

    const usersObj = JSON.parse(usersData);
    const users = Object.values(usersObj).map((u: any) => ({
      id: u.id,
      email: u.email,
      name: u.user_metadata.name,
      role: u.user_metadata.role,
      createdAt: u.created_at
    }));

    return { users, status: 200 };
  },

  // Get system analytics (admin only)
  async getSystemAnalytics(accessToken: string | null) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    if (user.role !== 'admin') {
      return { error: 'Forbidden', status: 403 };
    }

    const scenarios = getStorageData<Scenario>(STORAGE_KEYS.SCENARIOS);
    const results = getStorageData<TestResult>(STORAGE_KEYS.RESULTS);
    const usersData = localStorage.getItem(STORAGE_KEYS.USERS);
    const usersCount = usersData ? Object.keys(JSON.parse(usersData)).length : 0;

    const avgScore = results.length > 0
      ? results.reduce((sum, r) => sum + r.totalScore, 0) / results.length
      : 0;

    const stats = {
      totalUsers: usersCount,
      totalScenarios: scenarios.length,
      completedTests: results.length,
      avgScore: Math.round(avgScore),
      avgReactionTime: results.length > 0
        ? Math.round(results.reduce((sum, r) => sum + r.avgReactionTime, 0) / results.length)
        : 0
    };

    return { stats, status: 200 };
  },

  // Get driver results (instructor only)
  async getDriverResults(accessToken: string | null, driverId: string) {
    const user = verifyToken(accessToken);

    if (!user) {
      return { error: 'Unauthorized', status: 401 };
    }

    if (user.role !== 'instructor' && user.role !== 'admin') {
      return { error: 'Forbidden', status: 403 };
    }

    const allResults = getStorageData<TestResult>(STORAGE_KEYS.RESULTS);
    const results = allResults.filter(r => r.userId === driverId);

    return { results, status: 200 };
  }
};

// Initialize demo data on module load
initializeDemoData();