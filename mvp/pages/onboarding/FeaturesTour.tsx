// Features tour step for onboarding flow

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ArrowLeft, ArrowRight, Brain, Calendar, DollarSign, Target, Bot, Shield } from 'lucide-react';

interface FeaturesTourProps {
  onNext: () => void;
  onPrevious: () => void;
}

const FeaturesTour: React.FC<FeaturesTourProps> = ({ onNext, onPrevious }) => {
  const [currentFeature, setCurrentFeature] = useState(0);

  const features = [
    {
      icon: <Brain className="h-12 w-12 text-blue-500" />,
      title: 'AI-Powered Insights',
      description: 'Our advanced AI analyzes your patterns and provides personalized recommendations that actually matter to you.',
      benefits: [
        'Learns your unique preferences over time',
        'Provides context-aware suggestions',
        'Adapts to your changing needs'
      ],
      demo: 'See how Sarah saved 3 hours per week with automated scheduling'
    },
    {
      icon: <DollarSign className="h-12 w-12 text-green-500" />,
      title: 'Financial Intelligence',
      description: 'Get a complete view of your financial life with intelligent insights and automated optimization.',
      benefits: [
        'Track all accounts in one place',
        'AI-powered spending analysis',
        'Automated savings recommendations'
      ],
      demo: 'Watch how Marcus optimized his investment portfolio automatically'
    },
    {
      icon: <Calendar className="h-12 w-12 text-purple-500" />,
      title: 'Smart Scheduling',
      description: 'Never miss a beat with intelligent scheduling that adapts to your priorities and energy levels.',
      benefits: [
        'AI-powered time optimization',
        'Automatic conflict resolution',
        'Energy-based task scheduling'
      ],
      demo: 'See how the AI scheduler maximizes productivity'
    },
    {
      icon: <Target className="h-12 w-12 text-orange-500" />,
      title: 'Goal Achievement',
      description: 'Turn your dreams into reality with AI-assisted goal setting and progress tracking.',
      benefits: [
        'SMART goal recommendations',
        'Automated progress tracking',
        'Milestone celebrations'
      ],
      demo: 'Learn how users achieve 2x more goals with AI assistance'
    },
    {
      icon: <Bot className="h-12 w-12 text-indigo-500" />,
      title: 'Personal Assistant',
      description: 'Your AI companion is available 24/7 to help with decisions, research, and planning.',
      benefits: [
        'Natural language conversations',
        'Context-aware responses',
        'Proactive assistance'
      ],
      demo: 'Try the AI assistant with a free conversation'
    },
    {
      icon: <Shield className="h-12 w-12 text-red-500" />,
      title: 'Privacy & Security',
      description: 'Your data is protected with enterprise-grade security and you always stay in control.',
      benefits: [
        'End-to-end encryption',
        'Zero-knowledge architecture',
        'GDPR compliant'
      ],
      demo: 'Learn about our privacy-first approach'
    }
  ];

  const currentFeatureData = features[currentFeature];

  const handleNext = () => {
    if (currentFeature < features.length - 1) {
      setCurrentFeature(currentFeature + 1);
    } else {
      onNext();
    }
  };

  const handlePrevious = () => {
    if (currentFeature > 0) {
      setCurrentFeature(currentFeature - 1);
    } else {
      onPrevious();
    }
  };

  const progressPercentage = ((currentFeature + 1) / features.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Feature {currentFeature + 1} of {features.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(progressPercentage)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto mb-6">
              {currentFeatureData.icon}
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900">
              {currentFeatureData.title}
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
              {currentFeatureData.description}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-8">
            {/* Benefits */}
            <div className="grid md:grid-cols-3 gap-4">
              {currentFeatureData.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                  <span className="text-sm text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Demo Section */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg mb-2">See it in action</h4>
                  <p className="text-sm text-gray-600">{currentFeatureData.demo}</p>
                </div>
                <Button variant="outline" size="sm">
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Feature Dots */}
            <div className="flex justify-center space-x-2">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentFeature(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentFeature 
                      ? 'bg-blue-500 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center pt-6">
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                icon={<ArrowLeft className="h-4 w-4" />}
                iconPosition="left"
              >
                {currentFeature === 0 ? 'Back' : 'Previous'}
              </Button>
              
              <Button 
                onClick={handleNext}
                icon={<ArrowRight className="h-4 w-4" />}
                iconPosition="right"
              >
                {currentFeature === features.length - 1 ? 'Continue' : 'Next Feature'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FeaturesTour;