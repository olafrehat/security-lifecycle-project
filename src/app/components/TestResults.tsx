import { Trophy, Target, Clock, TrendingUp, Home, Award, Star, CheckCircle, XCircle, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TestResultsProps {
  result: any;
  onBackToHome: () => void;
}

export function TestResults({ result, onBackToHome }: TestResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreGrade = (score: number) => {
    if (score >= 90) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    if (score >= 60) return 'C';
    if (score >= 50) return 'D';
    return 'F';
  };

  const getPerformanceFeedback = (score: number) => {
    if (score >= 90) return 'Excellent! You have outstanding hazard perception skills.';
    if (score >= 80) return 'Great job! Your hazard awareness is very good.';
    if (score >= 70) return 'Good work! Keep practicing to improve further.';
    if (score >= 60) return 'Fair performance. More practice will help you improve.';
    return 'Keep practicing. Review common hazard types and try again.';
  };

  const isPassing = result.totalScore >= 70;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* Header Card */}
        <Card className="border-2 shadow-xl">
          <CardHeader className="text-center pb-2 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-t-lg">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white/40">
              {isPassing ? (
                <Trophy className="w-12 h-12 text-yellow-300" />
              ) : (
                <Target className="w-12 h-12 text-white" />
              )}
            </div>
            <CardTitle className="text-4xl font-bold mb-2">
              {isPassing ? '🎉 Congratulations!' : 'Test Complete'}
            </CardTitle>
            <CardDescription className="text-lg text-blue-100">
              Hazard Perception Test Results
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            {/* Overall Score Section */}
            <div className="text-center py-8 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl border-2 border-blue-200 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-4 left-4 text-6xl">⭐</div>
                <div className="absolute bottom-4 right-4 text-6xl">🏆</div>
              </div>
              <div className="relative">
                <div className="inline-flex items-center gap-4 mb-3">
                  <div className={`text-7xl font-bold ${getScoreColor(result.totalScore)}`}>
                    {Math.round(result.totalScore)}%
                  </div>
                  <div className={`text-5xl font-bold ${getScoreColor(result.totalScore)} bg-white px-6 py-3 rounded-xl shadow-lg`}>
                    {getScoreGrade(result.totalScore)}
                  </div>
                </div>
                <p className="text-2xl text-gray-800 font-semibold mb-2">Your Overall Score</p>
                <div className={`inline-block px-6 py-2 rounded-full text-white font-medium text-lg ${isPassing ? 'bg-green-500' : 'bg-red-500'}`}>
                  {isPassing ? '✓ PASSED' : '✗ NEEDS IMPROVEMENT'}
                </div>
                <p className="text-gray-700 mt-4 max-w-2xl mx-auto text-lg">
                  {getPerformanceFeedback(result.totalScore)}
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-xl border-2 border-green-300 shadow-md">
                <div className="flex items-center gap-2 text-green-700 mb-3">
                  <CheckCircle className="w-6 h-6" />
                  <span className="text-sm font-semibold">Correct Detections</span>
                </div>
                <div className="text-4xl font-bold text-green-700">{result.correctCount}</div>
                <div className="text-sm text-green-600 mt-1">out of 10 hazards</div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-xl border-2 border-red-300 shadow-md">
                <div className="flex items-center gap-2 text-red-700 mb-3">
                  <XCircle className="w-6 h-6" />
                  <span className="text-sm font-semibold">Missed Hazards</span>
                </div>
                <div className="text-4xl font-bold text-red-700">{result.missedCount}</div>
                <div className="text-sm text-red-600 mt-1">not detected</div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl border-2 border-blue-300 shadow-md">
                <div className="flex items-center gap-2 text-blue-700 mb-3">
                  <Clock className="w-6 h-6" />
                  <span className="text-sm font-semibold">Avg Reaction</span>
                </div>
                <div className="text-4xl font-bold text-blue-700">{Math.round(result.avgReactionTime)}</div>
                <div className="text-sm text-blue-600 mt-1">milliseconds</div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-xl border-2 border-purple-300 shadow-md">
                <div className="flex items-center gap-2 text-purple-700 mb-3">
                  <Star className="w-6 h-6" />
                  <span className="text-sm font-semibold">Performance</span>
                </div>
                <div className="text-4xl font-bold text-purple-700">
                  {result.avgReactionTime < 1500 ? 'Fast' : result.avgReactionTime < 2500 ? 'Good' : 'Slow'}
                </div>
                <div className="text-sm text-purple-600 mt-1">reaction speed</div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Award className="w-6 h-6 text-indigo-600" />
                Performance Breakdown
              </h3>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-gray-700">Accuracy Rate</span>
                    <span className={getScoreColor(result.totalScore)}>{Math.round(result.totalScore)}%</span>
                  </div>
                  <Progress value={result.totalScore} className="h-3" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-gray-700">Detection Rate</span>
                    <span className="text-blue-600">{Math.round((result.correctCount / 10) * 100)}%</span>
                  </div>
                  <Progress value={(result.correctCount / 10) * 100} className="h-3" />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-gray-700">Speed Rating</span>
                    <span className="text-green-600">
                      {result.avgReactionTime < 1500 ? '90%' : result.avgReactionTime < 2500 ? '70%' : '45%'}
                    </span>
                  </div>
                  <Progress 
                    value={result.avgReactionTime < 1500 ? 90 : result.avgReactionTime < 2500 ? 70 : 45} 
                    className="h-3" 
                  />
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-300 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="text-xl flex items-center gap-2 text-indigo-700">
                  <TrendingUp className="w-6 h-6" />
                  Personalized Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {result.avgReactionTime > 2500 && (
                  <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                    <Zap className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      <strong>Improve Reaction Speed:</strong> Your average reaction time is above 2.5 seconds. Practice identifying hazards earlier in their development.
                    </p>
                  </div>
                )}
                {result.totalScore < 70 && (
                  <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                    <Target className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      <strong>Study Hazard Types:</strong> Review common road hazards including pedestrians, cyclists, junction situations, and vehicle behavior.
                    </p>
                  </div>
                )}
                {result.correctCount < 7 && (
                  <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      <strong>Enhance Detection Skills:</strong> Focus on identifying potential hazards before they become actual threats. Look for early warning signs.
                    </p>
                  </div>
                )}
                <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                  <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">
                    <strong>Regular Practice:</strong> Take tests regularly to maintain and improve your hazard perception skills. Consistency is key!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={onBackToHome}
                size="lg"
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-lg py-6 shadow-lg"
              >
                <Home className="w-5 h-5 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Test Details Footer */}
        <div className="text-center text-sm text-gray-600">
          <p>Test completed on {new Date(result.completedAt).toLocaleDateString('ar-SA', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
        </div>
      </div>
    </div>
  );
}