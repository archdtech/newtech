'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Brain, 
  Zap, 
  TrendingUp, 
  Users, 
  Globe, 
  BarChart3,
  Activity,
  Target,
  Clock,
  ArrowUp,
  ArrowDown,
  MessageSquare,
  Settings,
  Bell,
  Search,
  Filter
} from 'lucide-react'

export default function DashboardPage() {
  const [realTimeStats, setRealTimeStats] = useState({
    totalUsers: 45234,
    activeNow: 1247,
    apiCalls: 892341,
    uptime: 99.97
  })

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      title: 'AI Model Updated',
      description: 'New language model deployed with 15% improved accuracy',
      time: '2 minutes ago'
    },
    {
      id: 2,
      type: 'warning',
      title: 'High Traffic Detected',
      description: 'API usage increased by 45% in the last hour',
      time: '5 minutes ago'
    },
    {
      id: 3,
      type: 'info',
      title: 'Scheduled Maintenance',
      description: 'System optimization planned for tonight at 2 AM UTC',
      time: '1 hour ago'
    }
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeStats(prev => ({
        totalUsers: prev.totalUsers + Math.floor(Math.random() * 10 - 5),
        activeNow: Math.max(800, Math.min(2000, prev.activeNow + Math.floor(Math.random() * 50 - 25))),
        apiCalls: prev.apiCalls + Math.floor(Math.random() * 100),
        uptime: Math.min(100, Math.max(99, prev.uptime + (Math.random() * 0.1 - 0.05)))
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const statsCards = [
    {
      title: 'Total Users',
      value: realTimeStats.totalUsers.toLocaleString(),
      change: '+12.5%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900',
      trend: 'up'
    },
    {
      title: 'Active Now',
      value: realTimeStats.activeNow.toLocaleString(),
      change: '+8.2%',
      icon: Activity,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900',
      trend: 'up'
    },
    {
      title: 'API Calls',
      value: (realTimeStats.apiCalls / 1000000).toFixed(1) + 'M',
      change: '+23.1%',
      icon: Zap,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900',
      trend: 'up'
    },
    {
      title: 'Uptime',
      value: realTimeStats.uptime.toFixed(2) + '%',
      change: '+0.03%',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900',
      trend: 'up'
    }
  ]

  const recentActivity = [
    { user: 'John Doe', action: 'Generated code', time: '2 min ago', status: 'success' },
    { user: 'Jane Smith', action: 'Analyzed data', time: '5 min ago', status: 'success' },
    { user: 'Bob Johnson', action: 'API call', time: '8 min ago', status: 'success' },
    { user: 'Alice Brown', action: 'Created report', time: '12 min ago', status: 'success' },
    { user: 'Charlie Wilson', action: 'Optimized query', time: '15 min ago', status: 'success' }
  ]

  const aiMetrics = [
    { name: 'Response Time', value: 45, unit: 'ms', target: 50, status: 'good' },
    { name: 'Accuracy Rate', value: 98.7, unit: '%', target: 95, status: 'excellent' },
    { name: 'User Satisfaction', value: 4.8, unit: '/5', target: 4.5, status: 'excellent' },
    { name: 'Model Efficiency', value: 87.3, unit: '%', target: 85, status: 'good' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              AI Dashboard
            </h1>
            <p className="text-muted-foreground">Real-time monitoring and insights</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button variant="outline" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              )}
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className={`flex items-center text-sm ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend === 'up' ? <ArrowUp className="w-4 h-4 mr-1" /> : <ArrowDown className="w-4 h-4 mr-1" />}
                    {stat.change}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.title}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-blue-600" />
                  AI Performance Metrics
                </CardTitle>
                <CardDescription>
                  Real-time AI system performance monitoring
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiMetrics.map((metric, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{metric.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold">
                            {metric.value}{metric.unit}
                          </span>
                          <Badge variant={
                            metric.status === 'excellent' ? 'default' :
                            metric.status === 'good' ? 'secondary' : 'destructive'
                          }>
                            {metric.status}
                          </Badge>
                        </div>
                      </div>
                      <Progress 
                        value={(metric.value / metric.target) * 100} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Activity Feed */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest user actions and system events
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Users className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{activity.user}</p>
                          <p className="text-xs text-muted-foreground">{activity.action}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                        <Badge variant="secondary" className="text-xs">
                          {activity.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="p-3 border rounded-lg">
                      <div className="flex items-start gap-2">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification.type === 'success' ? 'bg-green-500' :
                          notification.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{notification.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {notification.description}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button className="w-full justify-start" variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Open AI Assistant
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Globe className="w-4 h-4 mr-2" />
                    Check API Status
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    System Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}