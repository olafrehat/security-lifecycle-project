import { useState, useEffect } from 'react';
import { LogOut, Users, Video, TrendingUp, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { mockServer } from '../utils/mockServer';
import { toast } from 'sonner';

interface AdminDashboardProps {
  user: any;
  userDetails: any;
  accessToken: string | null;
  onLogout: () => void;
}

export function AdminDashboard({ user, userDetails, accessToken, onLogout }: AdminDashboardProps) {
  const [stats, setStats] = useState<any>(null);
  const [scenarios, setScenarios] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Scenario form state
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [description, setDescription] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [dangerStart, setDangerStart] = useState('');
  const [dangerEnd, setDangerEnd] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    if (!accessToken) return;

    try {
      // Load system stats
      const statsResult = await mockServer.getSystemAnalytics(accessToken);
      if (statsResult.status === 200) {
        setStats(statsResult.stats);
      }

      // Load scenarios
      const scenariosResult = await mockServer.getScenarios(accessToken);
      if (scenariosResult.status === 200) {
        setScenarios(scenariosResult.scenarios || []);
      }

      // Load users
      const usersResult = await mockServer.getUsers(accessToken);
      if (usersResult.status === 200) {
        setUsers(usersResult.users || []);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateScenario = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) return;

    // Validate danger times
    const startTime = parseFloat(dangerStart);
    const endTime = parseFloat(dangerEnd);
    
    if (!dangerStart || !dangerEnd || isNaN(startTime) || isNaN(endTime)) {
      toast.error('Please provide valid danger start and end times');
      return;
    }
    
    if (startTime >= endTime) {
      toast.error('Danger end time must be after start time');
      return;
    }

    try {
      const result = await mockServer.createScenario(accessToken, {
        title,
        difficulty,
        description,
        videoUrl,
        dangerStart: startTime,
        dangerEnd: endTime,
        hazards: []
      });

      if (result.status !== 200) {
        throw new Error(result.error || 'Failed to create scenario');
      }

      toast.success('Scenario created successfully!');
      setDialogOpen(false);
      setTitle('');
      setDifficulty('medium');
      setDescription('');
      setVideoUrl('');
      setDangerStart('');
      setDangerEnd('');
      loadDashboardData();
    } catch (error: any) {
      console.error('Create scenario error:', error);
      toast.error(error.message || 'Failed to create scenario');
    }
  };

  const handleDeleteScenario = async (scenarioId: string) => {
    if (!accessToken) return;

    if (!confirm('Are you sure you want to delete this scenario? This action cannot be undone.')) {
      return;
    }

    try {
      const result = await mockServer.deleteScenario(accessToken, scenarioId);

      if (result.status !== 200) {
        throw new Error(result.error || 'Failed to delete scenario');
      }

      toast.success('Scenario deleted successfully!');
      loadDashboardData();
    } catch (error: any) {
      console.error('Delete scenario error:', error);
      toast.error(error.message || 'Failed to delete scenario');
    }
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
            <h1 className="text-2xl">Admin Dashboard</h1>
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
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Total Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stats?.totalUsers || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <Video className="w-4 h-4" />
                Scenarios
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stats?.totalScenarios || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Avg Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stats?.avgScore || 0}%</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Tests Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stats?.completedTests || 0}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different sections */}
        <Tabs defaultValue="scenarios" className="space-y-4">
          <TabsList>
            <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="scenarios">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Hazard Scenarios</CardTitle>
                    <CardDescription>
                      Manage video scenarios for hazard perception tests
                    </CardDescription>
                  </div>
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Scenario
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Create New Scenario</DialogTitle>
                        <DialogDescription>
                          Add a new hazard perception scenario
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleCreateScenario} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="title">Title</Label>
                          <Input
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="E.g., Urban Junction Scenario"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="difficulty">Difficulty</Label>
                          <Select value={difficulty} onValueChange={setDifficulty}>
                            <SelectTrigger id="difficulty">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="easy">Easy</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="hard">Hard</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe the scenario..."
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="videoUrl">Video URL (Optional)</Label>
                          <Input
                            id="videoUrl"
                            type="url"
                            value={videoUrl}
                            onChange={(e) => setVideoUrl(e.target.value)}
                            placeholder="https://example.com/video.mp4"
                          />
                          <p className="text-sm text-gray-500">
                            Leave empty to use placeholder. Videos can be uploaded later.
                          </p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dangerStart">Danger Start Time (seconds)</Label>
                          <Input
                            id="dangerStart"
                            type="number"
                            step="0.1"
                            value={dangerStart}
                            onChange={(e) => setDangerStart(e.target.value)}
                            placeholder="E.g., 5"
                            required
                          />
                          <p className="text-sm text-gray-500">
                            Time when hazard becomes visible (in seconds)
                          </p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dangerEnd">Danger End Time (seconds)</Label>
                          <Input
                            id="dangerEnd"
                            type="number"
                            step="0.1"
                            value={dangerEnd}
                            onChange={(e) => setDangerEnd(e.target.value)}
                            placeholder="E.g., 10"
                            required
                          />
                          <p className="text-sm text-gray-500">
                            Time when optimal detection window ends (in seconds)
                          </p>
                        </div>
                        <Button type="submit" className="w-full">
                          Create Scenario
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                {scenarios.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Video className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p>No scenarios created yet</p>
                    <p className="text-sm mt-2">Click "Add Scenario" to get started</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {scenarios.map((scenario) => (
                      <div
                        key={scenario.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1">{scenario.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{scenario.description}</p>
                            <div className="flex gap-4 text-sm">
                              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                                {scenario.difficulty}
                              </span>
                              <span className="text-gray-500">
                                Created: {new Date(scenario.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            className="text-red-500 hover:bg-red-50"
                            onClick={() => handleDeleteScenario(scenario.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>System Users</CardTitle>
                <CardDescription>
                  View and manage all registered users
                </CardDescription>
              </CardHeader>
              <CardContent>
                {users.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p>No users registered yet</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {users.map((u) => (
                      <div
                        key={u.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-semibold">{u.name}</div>
                            <div className="text-sm text-gray-600">{u.email}</div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span
                              className={`px-3 py-1 rounded-full text-sm ${
                                u.role === 'admin'
                                  ? 'bg-purple-100 text-purple-700'
                                  : u.role === 'instructor'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-green-100 text-green-700'
                              }`}
                            >
                              {u.role}
                            </span>
                            <span className="text-sm text-gray-500">
                              {new Date(u.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}