'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  Search, 
  ShoppingCart, 
  MessageSquare, 
  BarChart3,
  Star,
  Users,
  TrendingUp
} from 'lucide-react'

interface FeaturesTourProps {
  onComplete: () => void
}

interface Feature {
  id: number
  title: string
  description: string
  icon: any
  benefits: string[]
  demo?: string
}

const features: Feature[] = [
  {
    id: 1,
    title: "Smart Discovery",
    description: "Find exactly what you need with our intelligent search and recommendation system",
    icon: Search,
    benefits: [
      "AI-powered search results",
      "Personalized recommendations",
      "Advanced filtering options"
    ],
    demo: "Search for products, get instant results"
  },
  {
    id: 2,
    title: "Seamless Shopping",
    description: "Experience a smooth and intuitive shopping journey from discovery to purchase",
    icon: ShoppingCart,
    benefits: [
      "One-click checkout",
      "Secure payment processing",
      "Real-time inventory updates"
    ],
    demo: "Add items to cart, checkout in seconds"
  },
  {
    id: 3,
    title: "AI Assistant",
    description: "Get help 24/7 with our intelligent assistant that understands your needs",
    icon: MessageSquare,
    benefits: [
      "Natural language conversations",
      "Context-aware responses",
      "Instant problem resolution"
    ],
    demo: "Ask questions, get immediate answers"
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    description: "Track your progress and gain insights with comprehensive analytics",
    icon: BarChart3,
    benefits: [
      "Real-time data visualization",
      "Performance metrics",
      "Customizable reports"
    ],
    demo: "Monitor your activity, optimize your experience"
  }
]

export function FeaturesTour({ onComplete }: FeaturesTourProps) {
  const [currentFeature, setCurrentFeature] = useState(0)
  const [completedFeatures, setCompletedFeatures] = useState<number[]>([])

  const handleNext = () => {
    if (currentFeature < features.length - 1) {
      setCompletedFeatures(prev => [...prev, currentFeature])
      setCurrentFeature(prev => prev + 1)
    } else {
      setCompletedFeatures(prev => [...prev, currentFeature])
      setTimeout(() => onComplete(), 500)
    }
  }

  const handlePrevious = () => {
    if (currentFeature > 0) {
      setCurrentFeature(prev => prev - 1)
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  const progress = ((currentFeature + 1) / features.length) * 100
  const feature = features[currentFeature]
  const Icon = feature.icon

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Badge variant="outline" className="text-sm">
              Feature {currentFeature + 1} of {features.length}
            </Badge>
            {completedFeatures.includes(currentFeature) && (
              <Badge variant="secondary" className="text-sm">
                <CheckCircle className="w-3 h-3 mr-1" />
                Completed
              </Badge>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">Discover Our Features</h1>
          <p className="text-lg text-muted-foreground">
            Learn how our platform can transform your experience
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Feature Card */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="pb-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-xl flex items-center justify-center">
                <Icon className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-2xl">{feature.title}</CardTitle>
                <CardDescription className="text-base mt-1">
                  {feature.description}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Benefits */}
            <div className="space-y-3">
              <h3 className="font-semibold text-lg">Key Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {feature.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Demo Preview */}
            {feature.demo && (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium">Demo Preview</span>
                </div>
                <p className="text-sm text-muted-foreground">{feature.demo}</p>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-purple-600">
                  <Users className="w-4 h-4" />
                  <span className="text-2xl font-bold">10K+</span>
                </div>
                <p className="text-xs text-muted-foreground">Active Users</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-2xl font-bold">98%</span>
                </div>
                <p className="text-xs text-muted-foreground">Success Rate</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-blue-600">
                  <Star className="w-4 h-4" />
                  <span className="text-2xl font-bold">4.9</span>
                </div>
                <p className="text-xs text-muted-foreground">User Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentFeature === 0}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </Button>

          <div className="flex space-x-2">
            {features.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentFeature
                    ? 'bg-purple-600'
                    : completedFeatures.includes(index)
                    ? 'bg-green-500'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <div className="flex space-x-2">
            <Button variant="ghost" onClick={handleSkip}>
              Skip Tour
            </Button>
            <Button
              onClick={handleNext}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <span>
                {currentFeature === features.length - 1 ? 'Complete Tour' : 'Next'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}