import { Car, Shield, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Car className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">Safe Drive</span>
          </div>
          <Button onClick={onGetStarted} variant="outline">
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Master Hazard Perception Skills
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Professional driving simulator platform for hazard perception testing. 
            Train, test, and improve your reaction time with real-world driving scenarios.
          </p>
          <Button
            onClick={onGetStarted}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-6 text-lg"
          >
            Get Started
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl text-center mb-12 text-gray-900">
          Why Choose Safe Drive?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="border-2 hover:border-blue-200 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Realistic Scenarios</h3>
              <p className="text-gray-600">
                Experience real-world driving situations with our comprehensive library of hazard scenarios
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-indigo-200 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Professional Training</h3>
              <p className="text-gray-600">
                Used by driving schools and instructors worldwide for license examination preparation
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-purple-200 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Track Progress</h3>
              <p className="text-gray-600">
                Monitor your performance with detailed analytics and improvement recommendations
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center mb-12 text-gray-900">
            How It Works
          </h2>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shrink-0 text-white">
                1
              </div>
              <div>
                <h3 className="text-xl mb-2 text-gray-900">Sign Up & Choose Your Role</h3>
                <p className="text-gray-600">
                  Create an account as a Driver, Instructor, or Admin to access the platform
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center shrink-0 text-white">
                2
              </div>
              <div>
                <h3 className="text-xl mb-2 text-gray-900">Take Hazard Perception Tests</h3>
                <p className="text-gray-600">
                  Watch 10 video scenarios and click when you detect a hazard. The system measures your reaction time and accuracy
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center shrink-0 text-white">
                3
              </div>
              <div>
                <h3 className="text-xl mb-2 text-gray-900">Review Results & Improve</h3>
                <p className="text-gray-600">
                  Get instant feedback on your performance with detailed scores, reaction times, and areas for improvement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-50">
            Join thousands of drivers improving their hazard perception skills
          </p>
          <Button
            onClick={onGetStarted}
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg"
          >
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2025 Safe Drive Multimedia Simulator. Professional hazard perception training platform.</p>
          <p className="mt-2 text-sm text-gray-500">Designed for educational and demonstration purposes</p>
        </div>
      </footer>
    </div>
  );
}
