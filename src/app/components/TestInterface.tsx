import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

interface TestInterfaceProps {
  test: any;
  accessToken: string | null;
  onComplete: (result: any) => void;
  onExit: () => void;
}

interface ScenarioResponse {
  scenarioId: string;
  scenarioTitle: string;
  clickTime: number; // in seconds
  score: number; // 0, 2.5, or 5
  hasClicked: boolean;
  dangerStart: number;
  dangerEnd: number;
}

export function TestInterface({ test, accessToken, onComplete, onExit }: TestInterfaceProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [hasClicked, setHasClicked] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [responses, setResponses] = useState<ScenarioResponse[]>([]);
  const [showScore, setShowScore] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentScenario = test.scenarios[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === test.scenarios.length - 1;

  // Auto-start placeholder videos
  useEffect(() => {
    if (!currentScenario.videoUrl) {
      // For placeholders, auto-advance after 15 seconds
      const autoAdvanceTimer = setTimeout(() => {
        handleVideoEnd();
      }, 15000);

      return () => {
        clearTimeout(autoAdvanceTimer);
      };
    }
  }, [currentScenario]);

  // Calculate score based on click time
  const calculateScore = (clickTime: number, dangerStart: number, dangerEnd: number): number => {
    if (clickTime >= dangerStart && clickTime <= dangerEnd) {
      // Within danger window: 5 points
      return 5;
    } else if (clickTime > dangerEnd && clickTime <= dangerEnd + 3) {
      // Within 3 seconds after danger: 2.5 points
      return 2.5;
    } else {
      // Too early or too late: 0 points
      return 0;
    }
  };

  const handleHazardClick = () => {
    if (hasClicked) return;

    setHasClicked(true);

    // Get video time from video element or use 0 for placeholder
    const videoTime = videoRef.current?.currentTime || 0;

    const score = calculateScore(
      videoTime,
      currentScenario.dangerStart,
      currentScenario.dangerEnd
    );

    const response: ScenarioResponse = {
      scenarioId: currentScenario.id,
      scenarioTitle: currentScenario.title,
      clickTime: videoTime,
      score,
      hasClicked: true,
      dangerStart: currentScenario.dangerStart,
      dangerEnd: currentScenario.dangerEnd
    };

    setResponses(prev => [...prev, response]);
    setCurrentScore(score);
    setShowScore(true);

    // Show feedback toast
    if (score === 5) {
      toast.success('Perfect timing! +5 points');
    } else if (score === 2.5) {
      toast.info('A bit late, but detected! +2.5 points');
    } else {
      toast.error('Too early or too late. 0 points');
    }

    // Auto-navigate after 2 seconds
    setTimeout(() => {
      setShowScore(false);

      if (isLastQuestion) {
        // Complete test if last question
        handleCompleteTest();
      } else {
        // Move to next question
        setCurrentQuestionIndex(prev => prev + 1);
        setHasClicked(false);
        setVideoEnded(false);

        if (videoRef.current) {
          videoRef.current.currentTime = 0;
        }
      }
    }, 2000);
  };

  const handleVideoEnd = () => {
    setVideoEnded(true);

    // If user didn't click, record 0 points
    if (!hasClicked) {
      const response: ScenarioResponse = {
        scenarioId: currentScenario.id,
        scenarioTitle: currentScenario.title,
        clickTime: 0,
        score: 0,
        hasClicked: false,
        dangerStart: currentScenario.dangerStart,
        dangerEnd: currentScenario.dangerEnd
      };

      setResponses(prev => [...prev, response]);
    }
  };

  const handleVideoEnded = () => {
    handleVideoEnd();
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < test.scenarios.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setHasClicked(false);
      setVideoEnded(false);

      // Reset video if exists
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
      }
    }
  };

  const handleCompleteTest = () => {
    // Calculate final results
    const totalScore = responses.reduce((sum, r) => sum + r.score, 0);
    const maxPossibleScore = test.scenarios.length * 5; // 10 scenarios × 5 points
    const scorePercentage = (totalScore / maxPossibleScore) * 100;
    const correctCount = responses.filter(r => r.score > 0).length;

    // Calculate average reaction time (for clicked responses only)
    const clickedResponses = responses.filter(r => r.hasClicked);
    const avgReactionTime = clickedResponses.length > 0
      ? clickedResponses.reduce((sum, r) => {
        const reactionDelay = r.clickTime - r.dangerStart;
        return sum + (reactionDelay >= 0 ? reactionDelay * 1000 : 0); // Convert to ms
      }, 0) / clickedResponses.length
      : 0;

    const result = {
      testId: test.id,
      totalScore: scorePercentage,
      points: totalScore,
      maxPoints: maxPossibleScore,
      correctCount,
      missedCount: test.scenarios.length - correctCount,
      avgReactionTime: Math.round(avgReactionTime),
      responses,
      completedAt: new Date().toISOString()
    };

    onComplete(result);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-white text-xl">
              Question {currentQuestionIndex + 1} of {test.scenarios.length}
            </h2>
            <Button variant="outline" onClick={onExit} className="text-white border-gray-600">
              Exit Test
            </Button>
          </div>
          <Progress value={((currentQuestionIndex + 1) / test.scenarios.length) * 100} className="h-2" />
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <Card className="w-full max-w-4xl bg-black border-gray-700">
          <div className="aspect-video bg-gray-950 rounded-lg overflow-hidden relative">
            {currentScenario.videoUrl ? (
              <video
                ref={videoRef}
                src={currentScenario.videoUrl}
                className="w-full h-full"
                controls
                onEnded={handleVideoEnd}
              >
              </video>

            ) : (
              <div className="w-full h-full flex items-center justify-center text-white">
                <div className="text-center">
                  <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-500" />
                  <p className="text-xl mb-2">Video Placeholder</p>
                  <p className="text-gray-400">
                    Scenario: {currentScenario.title}
                  </p>
                  <p className="text-sm text-gray-500 mt-4">
                    In a real implementation, a driving scenario video would play here
                  </p>
                  <p className="text-xs text-gray-600 mt-2">
                    Danger window: {currentScenario.dangerStart}s - {currentScenario.dangerEnd}s
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Scenario Info */}
        <div className="mt-4 text-center">
          <h3 className="text-white text-lg font-semibold">{currentScenario.title}</h3>
          <p className="text-gray-400 text-sm">{currentScenario.description}</p>
          <p className="text-gray-500 text-xs mt-1">
            Difficulty: <span className="capitalize">{currentScenario.difficulty}</span>
          </p>
        </div>

        {/* Hazard Detection Button */}
        <div className="mt-8 text-center">
          <Button
            onClick={handleHazardClick}
            disabled={hasClicked || videoEnded}
            size="lg"
            className={`px-12 py-8 text-xl ${hasClicked
              ? 'bg-green-600 hover:bg-green-600 cursor-not-allowed'
              : videoEnded
                ? 'bg-gray-600 hover:bg-gray-600 cursor-not-allowed'
                : 'bg-red-600 hover:bg-red-700'
              }`}
          >
            {hasClicked ? '✓ Hazard Detected' : videoEnded ? 'Video Ended' : 'Click When You See a Hazard'}
          </Button>
          <p className="text-gray-400 mt-4">
            {hasClicked
              ? 'Response recorded! Wait for video to end.'
              : videoEnded
                ? 'Video ended. Click Next to continue.'
                : 'Watch carefully and click when you spot a hazard'}
          </p>
        </div>

        {/* Score Display */}
        {responses.length > 0 && !showScore && (
          <div className="mt-4 text-white text-center">
            <p className="text-sm text-gray-400">
              Current Score: {responses.reduce((sum, r) => sum + r.score, 0)} / {(currentQuestionIndex + 1) * 5} points
            </p>
          </div>
        )}

        {/* Big Score Display After Click */}
        {showScore && (
          <div className="mt-8 text-center animate-bounce">
            <div className={`text-6xl font-bold mb-2 ${currentScore === 5 ? 'text-green-400' :
              currentScore === 2.5 ? 'text-yellow-400' :
                'text-red-400'
              }`}>
              +{currentScore}
            </div>
            <p className="text-white text-xl">
              {currentScore === 5 ? '🎯 Perfect!' :
                currentScore === 2.5 ? '⚡ Good!' :
                  '❌ Missed'}
            </p>
            <p className="text-gray-400 text-sm mt-2">
              {isLastQuestion ? 'Completing test...' : 'Moving to next scenario...'}
            </p>
          </div>
        )}

        {/* Navigation */}
        {videoEnded && (
          <div className="mt-8">
            {isLastQuestion ? (
              <Button
                onClick={handleCompleteTest}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
              >
                Complete Test
              </Button>
            ) : (
              <Button
                onClick={handleNextQuestion}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
              >
                Next Question
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}