'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, ArrowRight, Sparkles, Users, Target, Zap } from 'lucide-react'

interface WelcomeStepProps {
  onComplete: () => void
}

export function WelcomeStep({ onComplete }: WelcomeStepProps) {
  const [isStarted, setIsStarted] = useState(false)

  const features = [
    { icon: Sparkles, title: 'AI-Powered', description: 'Smart recommendations and assistance' },
    { icon: Users, title: 'User-Centric', description: 'Designed with your needs in mind' },
    { icon: Target, title: 'Goal-Oriented', description: 'Helps you achieve your objectives' },
    { icon: Zap, title: 'Lightning Fast', description: 'Quick and responsive interface' }
  ]

  const handleGetStarted = () => {
    setIsStarted(true)
    setTimeout(() => {
      onComplete()
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Welcome to Your Journey
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience a revolutionary platform designed to transform the way you interact with technology
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="border-0 shadow-xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
          <CardContent className="p-8 text-center">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <Badge variant="secondary" className="text-sm">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Ready to begin
                </Badge>
              </div>
              <h2 className="text-2xl font-semibold">Start Your Experience</h2>
              <p className="text-muted-foreground">
                Take the first step towards a smarter, more efficient workflow
              </p>
              <Button 
                size="lg" 
                onClick={handleGetStarted}
                disabled={isStarted}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 text-lg"
              >
                {isStarted ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Starting...
                  </>
                ) : (
                  <>
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Trust Indicators */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Join thousands of users who have already transformed their workflow</p>
        </div>
      </div>
    </div>
  )
}