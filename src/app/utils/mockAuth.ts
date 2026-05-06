// Mock authentication system for local development and testing
// This provides a fallback when Supabase is unavailable

interface MockUser {
  id: string;
  email: string;
  user_metadata: {
    name: string;
    role: string;
  };
  created_at: string;
}

interface MockSession {
  access_token: string;
  user: MockUser;
}

const STORAGE_KEYS = {
  USERS: 'mockAuth_users',
  SESSION: 'mockAuth_session'
};

// Generate a simple UUID
function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Get all users from storage
function getUsers(): Record<string, any> {
  const usersJson = localStorage.getItem(STORAGE_KEYS.USERS);
  return usersJson ? JSON.parse(usersJson) : {};
}

// Save users to storage
function saveUsers(users: Record<string, any>): void {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

// Get current session
function getStoredSession(): MockSession | null {
  const sessionJson = localStorage.getItem(STORAGE_KEYS.SESSION);
  return sessionJson ? JSON.parse(sessionJson) : null;
}

// Save session
function saveSession(session: MockSession | null): void {
  if (session) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
}

// Initialize with demo accounts if none exist
function initializeDemoAccounts(): void {
  const users = getUsers();
  
  if (Object.keys(users).length === 0) {
    const demoAccounts = [
      {
        email: 'driver@test.com',
        password: 'password123',
        name: 'Test Driver',
        role: 'driver'
      },
      {
        email: 'instructor@test.com',
        password: 'password123',
        name: 'Test Instructor',
        role: 'instructor'
      },
      {
        email: 'admin@test.com',
        password: 'password123',
        name: 'Test Admin',
        role: 'admin'
      }
    ];

    demoAccounts.forEach(account => {
      const userId = generateId();
      users[account.email] = {
        id: userId,
        email: account.email,
        password: account.password, // In real app, this would be hashed
        user_metadata: {
          name: account.name,
          role: account.role
        },
        created_at: new Date().toISOString()
      };
    });

    saveUsers(users);
    console.log('✅ Demo accounts initialized:', demoAccounts.map(a => ({ email: a.email, role: a.role })));
  }
}

// Mock authentication functions
export const mockAuth = {
  // Sign up a new user
  async signUp(email: string, password: string, name: string, role: string) {
    initializeDemoAccounts();
    const users = getUsers();

    if (users[email]) {
      return {
        data: null,
        error: { message: 'User already exists' }
      };
    }

    const userId = generateId();
    const user: MockUser = {
      id: userId,
      email,
      user_metadata: { name, role },
      created_at: new Date().toISOString()
    };

    users[email] = {
      ...user,
      password // Store password (in real app, would be hashed)
    };

    saveUsers(users);

    return {
      data: { user },
      error: null
    };
  },

  // Sign in with email and password
  async signInWithPassword(email: string, password: string) {
    initializeDemoAccounts();
    const users = getUsers();
    const userRecord = users[email];

    if (!userRecord || userRecord.password !== password) {
      return {
        data: { session: null },
        error: { message: 'Invalid login credentials' }
      };
    }

    const user: MockUser = {
      id: userRecord.id,
      email: userRecord.email,
      user_metadata: userRecord.user_metadata,
      created_at: userRecord.created_at
    };

    const session: MockSession = {
      access_token: `mock_token_${generateId()}`,
      user
    };

    saveSession(session);

    return {
      data: { session },
      error: null
    };
  },

  // Get current session
  async getSession() {
    initializeDemoAccounts();
    const session = getStoredSession();

    return {
      data: { session },
      error: null
    };
  },

  // Sign out
  async signOut() {
    saveSession(null);
    return {
      error: null
    };
  },

  // Get user from access token
  async getUser(accessToken: string) {
    const session = getStoredSession();

    if (session && session.access_token === accessToken) {
      return {
        data: { user: session.user },
        error: null
      };
    }

    return {
      data: { user: null },
      error: { message: 'Invalid token' }
    };
  }
};

// Initialize demo accounts on module load
initializeDemoAccounts();
