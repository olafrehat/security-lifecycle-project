import { useState, useEffect } from 'react';
import { LogOut, Users, TrendingUp, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { mockServer } from '../utils/mockServer';
import { toast } from 'sonner';

interface InstructorDashboardProps {
  user: any;
  userDetails: any;
  accessToken: string | null;
  onLogout: () => void;
}

export function InstructorDashboard({ user, userDetails, accessToken, onLogout }: InstructorDashboardProps) {
  const [drivers, setDrivers] = useState<any[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<any | null>(null);
  const [driverResults, setDriverResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDrivers();
  }, []);

  const loadDrivers = async () => {
    if (!accessToken) return;

    try {
      const result = await mockServer.getUsers(accessToken);
      if (result.status === 200) {
        // Filter only drivers
        const allDrivers = (result.users || []).filter((u: any) => u.role === 'driver');
        setDrivers(allDrivers);
      }
    } catch (error) {
      console.error('Error loading drivers:', error);
      toast.error('Failed to load drivers');
    } finally {
      setLoading(false);
    }
  };

  const loadDriverResults = async (driverId: string) => {
    if (!accessToken) return;

    try {
      const result = await mockServer.getDriverResults(accessToken, driverId);
      if (result.status === 200) {
        setDriverResults(result.results || []);
      }
    } catch (error) {
      console.error('Error loading driver results:', error);
      toast.error('Failed to load test results');
    }
  };

  const handleSelectDriver = (driver: any) => {
    setSelectedDriver(driver);
    loadDriverResults(driver.id);
  };

  if (loading) {
    return (
      <div className="size-full flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl">Instructor Dashboard</h1>
            <p className="text-gray-600">Welcome, {userDetails.name}</p>
          </div>
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Drivers List */}
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Drivers
              </CardTitle>
              <CardDescription>
                Select a driver to view their performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              {drivers.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  No drivers registered yet
                </p>
              ) : (
                <div className="space-y-2">
                  {drivers.map((driver) => (
                    <button
                      key={driver.id}
                      onClick={() => handleSelectDriver(driver)}
                      className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                        selectedDriver?.id === driver.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium">{driver.name}</div>
                      <div className="text-sm text-gray-600">{driver.email}</div>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Driver Details */}
          <div className="md:col-span-2 space-y-6">
            {!selectedDriver ? (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-12">
                  <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600">Select a driver to view their performance</p>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Driver Stats */}
                <div className="grid md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-gray-600">Tests Completed</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl">{driverResults.length}</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        Average Score
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl">
                        {driverResults.length > 0
                          ? Math.round(
                              driverResults.reduce((sum, r) => sum + r.totalScore, 0) /
                                driverResults.length
                            )
                          : 0}
                        %
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Avg Reaction Time
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl">
                        {driverResults.length > 0
                          ? Math.round(
                              driverResults.reduce((sum, r) => sum + r.avgReactionTime, 0) /
                                driverResults.length
                            )
                          : 0}
                        ms
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Test History */}
                <Card>
                  <CardHeader>
                    <CardTitle>Test History</CardTitle>
                    <CardDescription>
                      {selectedDriver.name}'s performance over time
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {driverResults.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        No tests completed yet
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {driverResults
                          .sort(
                            (a, b) =>
                              new Date(b.completedAt).getTime() -
                              new Date(a.completedAt).getTime()
                          )
                          .map((result) => (
                            <div
                              key={result.testId}
                              className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                            >
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <div className="flex items-center gap-4 mb-2">
                                    <div className="text-lg">
                                      Score:{' '}
                                      <span
                                        className={`font-semibold ${
                                          result.totalScore >= 70
                                            ? 'text-green-600'
                                            : 'text-red-600'
                                        }`}
                                      >
                                        {Math.round(result.totalScore)}%
                                      </span>
                                    </div>
                                    <div className="text-sm text-gray-600">
                                      {result.correctCount}/10 correct
                                    </div>
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    Avg Reaction: {Math.round(result.avgReactionTime)}ms
                                  </div>
                                </div>
                                <div className="text-sm text-gray-500">
                                  {new Date(result.completedAt).toLocaleDateString()}
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}