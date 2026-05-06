import { useState, useEffect } from 'react';
import { LogOut, Play, Trophy, Clock, Target } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { TestInterface } from './TestInterface';
import { TestResults } from './TestResults';
import { mockServer } from '../utils/mockServer';
import { toast } from 'sonner';

interface DriverDashboardProps {
  user: any;
  userDetails: any;
  accessToken: string | null;
  onLogout: () => void;
}

export function DriverDashboard({ user, userDetails, accessToken, onLogout }: DriverDashboardProps) {
  const [view, setView] = useState<'home' | 'test' | 'results'>('home');
  const [testHistory, setTestHistory] = useState<any[]>([]);
  const [currentTest, setCurrentTest] = useState<any | null>(null);
  const [currentTestResult, setCurrentTestResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTestHistory();
  }, []);

  const loadTestHistory = async () => {
    if (!accessToken) return;

    try {
      const result = await mockServer.getUserTests(accessToken);
      if (result.status === 200) {
        setTestHistory(result.results || []);
      }
    } catch (error) {
      console.error('Error loading test history:', error);
    }
  };

  const handleStartTest = async () => {
    if (!accessToken) return;

    setLoading(true);
    try {
      const result = await mockServer.startTest(accessToken);
      
      if (result.status !== 200) {
        throw new Error(result.error || 'Failed to start test');
      }

      setCurrentTest(result);
      setView('test');
      toast.success('Test started! Good luck!');
    } catch (error: any) {
      console.error('Start test error:', error);
      toast.error(error.message || 'Failed to start test');
    } finally {
      setLoading(false);
    }
  };

  const handleTestComplete = (result: any) => {
    // Save result to mockServer
    if (accessToken && currentTest) {
      mockServer.completeTest(accessToken, currentTest.test.id, result.responses)
        .then(() => {
          setCurrentTestResult(result);
          setView('results');
          loadTestHistory();
        })
        .catch((error) => {
          console.error('Error saving test result:', error);
          // Still show results even if save fails
          setCurrentTestResult(result);
          setView('results');
        });
    } else {
      setCurrentTestResult(result);
      setView('results');
    }
  };

  const handleBackToHome = () => {
    setView('home');
    setCurrentTest(null);
    setCurrentTestResult(null);
  };

  if (view === 'test' && currentTest) {
    return (
      <TestInterface
        test={currentTest}
        accessToken={accessToken}
        onComplete={handleTestComplete}
        onExit={handleBackToHome}
      />
    );
  }

  if (view === 'results' && currentTestResult) {
    return (
      <TestResults
        result={currentTestResult}
        onBackToHome={handleBackToHome}
      />
    );
  }

  // Calculate stats
  const avgScore = testHistory.length > 0
    ? testHistory.reduce((sum, t) => sum + (t.totalScore || 0), 0) / testHistory.length
    : 0;
  const avgReactionTime = testHistory.length > 0
    ? testHistory.reduce((sum, t) => sum + (t.avgReactionTime || 0), 0) / testHistory.length
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl">Driver Dashboard</h1>
            <p className="text-gray-600">Welcome, {userDetails.name}</p>
          </div>
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                Tests Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{testHistory.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Average Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{Math.round(avgScore)}%</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Avg Reaction Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{Math.round(avgReactionTime)}ms</div>
            </CardContent>
          </Card>
        </div>

        {/* Start Test Card */}
        <Card className="mb-8 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
          <CardHeader>
            <CardTitle>Hazard Perception Test</CardTitle>
            <CardDescription>
              Test your hazard perception skills with 10 video-based scenarios
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleStartTest}
              disabled={loading}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
            >
              <Play className="w-5 h-5 mr-2" />
              {loading ? 'Starting Test...' : 'Start New Test'}
            </Button>
          </CardContent>
        </Card>

        {/* Test History */}
        <Card>
          <CardHeader>
            <CardTitle>Test History</CardTitle>
            <CardDescription>
              Your past test results and performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            {testHistory.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No tests completed yet. Start your first test above!
              </div>
            ) : (
              <div className="space-y-3">
                {testHistory.sort((a, b) => 
                  new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
                ).map((test) => (
                  <div
                    key={test.testId}
                    className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-4 mb-2">
                          <div className="text-lg">
                            Score: <span className="font-semibold">{test.totalScore}%</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            {test.correctCount}/10 correct
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          Avg Reaction: {Math.round(test.avgReactionTime)}ms
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(test.completedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}