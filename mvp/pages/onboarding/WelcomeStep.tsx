// Welcome step for onboarding flow

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';

interface WelcomeStepProps {
  onNext: () => void;
  userName?: string;
}

const WelcomeStep: React.FC<WelcomeStepProps> = ({ onNext, userName = 'there' }) => {
  const features = [
    {
      icon: <Sparkles className="h-6 w-6 text-blue-500" />,
      title: 'AI-Powered Intelligence',
      description: 'Get personalized recommendations and insights'
    },
    {
      icon: <Shield className="h-6 w-6 text-green-500" />,
      title: 'Privacy-First',
      description: 'Your data is secure and under your control'
    },
    {
      icon: <Zap className="h-6 w-6 text-yellow-500" />,
      title: 'Proactive Automation',
      description: 'Let AI handle routine tasks automatically'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-6">
              <Sparkles className="h-10 w-10 text-white" />
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome to Life OS, {userName}!
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 mt-4">
              Your intelligent personal assistant is ready to help you organize your life, 
              make better decisions, and achieve your goals.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-8">
            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4">{feature.icon}</div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Value Proposition */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-xl font-semibold mb-3 text-center">What makes Life OS different?</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <strong>Personalization that learns</strong> - The more you use it, the smarter it gets about YOU
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <strong>Cross-life integration</strong> - Finance, health, productivity, and learning in one place
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <strong>Proactive assistance</strong> - Anticipates needs before you realize them
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <strong>Privacy by design</strong> - Your data works for you, not against you
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <Button 
                size="lg" 
                onClick={onNext}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg"
                icon={<ArrowRight className="h-5 w-5" />}
                iconPosition="right"
              >
                Start Your Journey
              </Button>
              <p className="text-sm text-gray-500 mt-4">
                Takes less than 2 minutes • No credit card required
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WelcomeStep;