'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Brain, 
  TrendingUp, 
  Activity, 
  Users, 
  Globe, 
  Zap,
  BarChart3,
  PieChart,
  ArrowUp,
  ArrowDown,
  Clock,
  Target
} from 'lucide-react'

export default function AnalyticsPage() {
  const [realTimeData, setRealTimeData] = useState({
    activeUsers: 1247,
    requestsPerSecond: 342,
    avgResponseTime: 45,
    successRate: 99.8
  })

  const [aiInsights, setAiInsights] = useState([
    {
      id: 1,
      type: 'opportunity',
      title: 'Peak Traffic Detected',
      description: 'User engagement increased by 45% in the last hour. Consider scaling resources.',
      confidence: 92,
      action: 'Scale Resources'
    },
    {
      id: 2,
      type: 'warning',
      title: 'API Response Time Increase',
      description: 'Average response time increased by 15%. Optimization recommended.',
      confidence: 87,
      action: 'Optimize API'
    },
    {
      id: 3,
      type: 'success',
      title: 'AI Model Performance',
      description: 'AI accuracy improved by 8% after latest training update.',
      confidence: 95,
      action: 'View Details'
    }
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 20 - 10),
        requestsPerSecond: prev.requestsPerSecond + Math.floor(Math.random() * 50 - 25),
        avgResponseTime: Math.max(20, Math.min(100, prev.avgResponseTime + Math.floor(Math.random() * 10 - 5))),
        successRate: Math.min(100, Math.max(95, prev.successRate + (Math.random() * 2 - 1)))
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const metrics = [
    {
      title: 'Active Users',
      value: realTimeData.activeUsers.toLocaleString(),
      change: '+12%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900'
    },
    {
      title: 'Requests/Second',
      value: realTimeData.requestsPerSecond.toLocaleString(),
      change: '+8%',
      icon: Zap,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900'
    },
    {
      title: 'Avg Response Time',
      value: `${realTimeData.avgResponseTime}ms`,
      change: '-5%',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900'
    },
    {
      title: 'Success Rate',
      value: `${realTimeData.successRate}%`,
      change: '+0.2%',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Brain className="h-8 w-8 text-blue-600" />
              AI Analytics Dashboard
            </h1>
            <p className="text-muted-foreground">Real-time insights powered by machine learning</p>
          </div>
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            <Activity className="w-3 h-3 mr-1" />
            Live
          </Badge>
        </div>

        {/* Real-time Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 ${metric.bgColor} rounded-lg flex items-center justify-center`}>
                    <metric.icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  <div className={`flex items-center text-sm ${
                    metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change.startsWith('+') ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
                    {metric.change}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="text-sm text-muted-foreground">{metric.title}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-600" />
              AI-Powered Insights
            </CardTitle>
            <CardDescription>
              Real-time analysis and recommendations from our AI engine
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiInsights.map((insight) => (
                <div key={insight.id} className="border rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={
                          insight.type === 'opportunity' ? 'default' :
                          insight.type === 'warning' ? 'destructive' : 'secondary'
                        }>
                          {insight.type}
                        </Badge>
                        <h3 className="font-semibold">{insight.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">Confidence:</span>
                          <div className="flex items-center gap-2">
                            <Progress value={insight.confidence} className="w-20 h-2" />
                            <span className="text-xs font-medium">{insight.confidence}%</span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          {insight.action}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Analytics */}
        <Tabs defaultValue="performance" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="users">User Behavior</TabsTrigger>
            <TabsTrigger value="ai">AI Models</TabsTrigger>
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Response Time Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <TrendingUp className="h-12 w-12 mx-auto mb-2" />
                      <p>Real-time performance monitoring</p>
                      <p className="text-sm">AI-powered anomaly detection</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Resource Allocation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <Globe className="h-12 w-12 mx-auto mb-2" />
                      <p>Global resource distribution</p>
                      <p className="text-sm">Auto-scaling based on AI predictions</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>User Behavior Analytics</CardTitle>
                <CardDescription>
                  AI-driven insights into user patterns and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Users className="h-12 w-12 mx-auto mb-2" />
                    <p>Advanced user segmentation</p>
                    <p className="text-sm">Personalized experience optimization</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>AI Model Performance</CardTitle>
                <CardDescription>
                  Real-time monitoring of AI model accuracy and performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Brain className="h-12 w-12 mx-auto mb-2" />
                    <p>Model accuracy: 98.7%</p>
                    <p className="text-sm">Continuous learning and improvement</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Predictive Analytics</CardTitle>
                <CardDescription>
                  AI-powered predictions for resource planning and optimization
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Target className="h-12 w-12 mx-auto mb-2" />
                    <p>95% prediction accuracy</p>
                    <p className="text-sm">Forecasting next 24 hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}