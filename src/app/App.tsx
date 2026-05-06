import { useState, useEffect } from 'react';
import { mockAuth } from './utils/mockAuth';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { DriverDashboard } from './components/DriverDashboard';
import { InstructorDashboard } from './components/InstructorDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

console.log('🚀 Safe Drive Multimedia Simulator');
console.log('📌 Using Local Authentication System');
console.log('👥 Demo Accounts Available:');
console.log('   Driver: driver@test.com / password123');
console.log('   Instructor: instructor@test.com / password123');
console.log('   Admin: admin@test.com / password123');

export default function App() {
  const [view, setView] = useState<'landing' | 'auth' | 'dashboard'>('landing');
  const [user, setUser] = useState<any>(null);
  const [userDetails, setUserDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const { data: { session } } = await mockAuth.getSession();
      
      if (session?.user) {
        setUser(session.user);
        setAccessToken(session.access_token);
        setUserDetails({
          id: session.user.id,
          email: session.user.email,
          name: session.user.user_metadata?.name || 'User',
          role: session.user.user_metadata?.role || 'driver'
        });
        setView('dashboard');
      }
    } catch (error) {
      console.error('Error checking session:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (email: string, password: string, name: string, role: string) => {
    try {
      const { data, error } = await mockAuth.signUp(email, password, name, role);

      if (error) {
        throw new Error(error.message);
      }

      toast.success('Account created successfully! Please sign in.');
      return { success: true };
    } catch (error: any) {
      toast.error(error.message || 'Signup failed');
      return { success: false, error: error.message };
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      console.log('Attempting login with email:', email);

      const { data: { session }, error } = await mockAuth.signInWithPassword(email, password);

      if (error) {
        throw new Error(error.message);
      }

      if (session) {
        console.log('Session created successfully');
        setUser(session.user);
        setAccessToken(session.access_token);
        setUserDetails({
          id: session.user.id,
          email: session.user.email,
          name: session.user.user_metadata?.name || 'User',
          role: session.user.user_metadata?.role || 'driver'
        });
        
        toast.success(`Welcome back, ${session.user.user_metadata.name}!`);
        setView('dashboard');
      }
    } catch (error: any) {
      console.error('Login error:', error.message);
      toast.error(error.message || 'Login failed. Please try again.');
    }
  };

  const handleLogout = async () => {
    try {
      await mockAuth.signOut();
      setUser(null);
      setUserDetails(null);
      setAccessToken(null);
      setView('landing');
      toast.success('Logged out successfully');
    } catch (error: any) {
      toast.error('Logout failed');
    }
  };

  if (loading) {
    return (
      <div className="size-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (view === 'landing') {
    return (
      <>
        <LandingPage
          onGetStarted={() => setView('auth')}
        />
        <Toaster />
      </>
    );
  }

  if (view === 'auth') {
    return (
      <>
        <AuthPage
          onSignup={handleSignup}
          onLogin={handleLogin}
          onBack={() => setView('landing')}
        />
        <Toaster />
      </>
    );
  }

  if (view === 'dashboard' && user && userDetails) {
    const role = userDetails.role || 'driver';

    return (
      <>
        {role === 'driver' && (
          <DriverDashboard
            user={user}
            userDetails={userDetails}
            accessToken={accessToken}
            onLogout={handleLogout}
          />
        )}
        {role === 'instructor' && (
          <InstructorDashboard
            user={user}
            userDetails={userDetails}
            accessToken={accessToken}
            onLogout={handleLogout}
          />
        )}
        {role === 'admin' && (
          <AdminDashboard
            user={user}
            userDetails={userDetails}
            accessToken={accessToken}
            onLogout={handleLogout}
          />
        )}
        <Toaster />
      </>
    );
  }

  return (
    <div className="size-full flex items-center justify-center">
      <p>Error loading application</p>
    </div>
  );
}
