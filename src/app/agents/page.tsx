'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'
import { 
  Bot, 
  Brain, 
  TrendingUp, 
  Shield, 
  Zap, 
  Settings,
  Play,
  Pause,
  Square,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  Target,
  Activity,
  Database,
  FileText,
  MessageSquare,
  Calendar
} from 'lucide-react'

interface Agent {
  id: string
  name: string
  type: 'financial' | 'productivity' | 'analytical' | 'communication' | 'automation'
  description: string
  status: 'active' | 'paused' | 'idle' | 'error'
  performance: number
  tasksCompleted: number
  lastRun: string
  nextRun: string
  capabilities: string[]
  config: {
    autoRun: boolean
    frequency: string
    priority: 'low' | 'medium' | 'high'
  }
}

interface Task {
  id: string
  agentId: string
  title: string
  description: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  progress: number
  createdAt: string
  completedAt?: string
  result?: string
}

export default function MultiAgents() {
  const [agents, setAgents] = useState<Agent[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null)

  useEffect(() => {
    fetchAgentsData()
  }, [])

  const fetchAgentsData = async () => {
    try {
      setIsLoading(true)
      
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock agents data
      setAgents([
        {
          id: '1',
          name: 'Financial Analyst',
          type: 'financial',
          description: 'Analyzes spending patterns and provides investment recommendations',
          status: 'active',
          performance: 92,
          tasksCompleted: 156,
          lastRun: new Date(Date.now() - 3600000).toISOString(),
          nextRun: new Date(Date.now() + 3600000).toISOString(),
          capabilities: ['Portfolio Analysis', 'Risk Assessment', 'Market Trends'],
          config: {
            autoRun: true,
            frequency: 'hourly',
            priority: 'high'
          }
        },
        {
          id: '2',
          name: 'Productivity Assistant',
          type: 'productivity',
          description: 'Optimizes daily schedules and automates repetitive tasks',
          status: 'active',
          performance: 88,
          tasksCompleted: 243,
          lastRun: new Date(Date.now() - 1800000).toISOString(),
          nextRun: new Date(Date.now() + 1800000).toISOString(),
          capabilities: ['Schedule Optimization', 'Task Automation', 'Email Management'],
          config: {
            autoRun: true,
            frequency: '30min',
            priority: 'medium'
          }
        },
        {
          id: '3',
          name: 'Data Analyzer',
          type: 'analytical',
          description: 'Processes large datasets and generates insights',
          status: 'paused',
          performance: 95,
          tasksCompleted: 89,
          lastRun: new Date(Date.now() - 7200000).toISOString(),
          nextRun: new Date(Date.now() + 86400000).toISOString(),
          capabilities: ['Data Processing', 'Pattern Recognition', 'Report Generation'],
          config: {
            autoRun: false,
            frequency: 'daily',
            priority: 'low'
          }
        },
        {
          id: '4',
          name: 'Communication Manager',
          type: 'communication',
          description: 'Handles customer inquiries and manages communications',
          status: 'active',
          performance: 78,
          tasksCompleted: 412,
          lastRun: new Date(Date.now() - 900000).toISOString(),
          nextRun: new Date(Date.now() + 900000).toISOString(),
          capabilities: ['Email Response', 'Chat Support', 'Notification Management'],
          config: {
            autoRun: true,
            frequency: '15min',
            priority: 'high'
          }
        },
        {
          id: '5',
          name: 'Automation Engine',
          type: 'automation',
          description: 'Executes predefined workflows and automations',
          status: 'idle',
          performance: 85,
          tasksCompleted: 67,
          lastRun: new Date(Date.now() - 10800000).toISOString(),
          nextRun: new Date(Date.now() + 3600000).toISOString(),
          capabilities: ['Workflow Execution', 'API Integration', 'Error Handling'],
          config: {
            autoRun: false,
            frequency: 'on-demand',
            priority: 'medium'
          }
        }
      ])

      // Mock tasks data
      setTasks([
        {
          id: '1',
          agentId: '1',
          title: 'Portfolio Risk Assessment',
          description: 'Analyze current portfolio risk and recommend adjustments',
          status: 'completed',
          progress: 100,
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          completedAt: new Date(Date.now() - 3000000).toISOString(),
          result: 'Risk score: 3.2/5 - Moderate risk profile detected'
        },
        {
          id: '2',
          agentId: '2',
          title: 'Schedule Optimization',
          description: 'Optimize tomorrow\'s schedule for maximum productivity',
          status: 'running',
          progress: 65,
          createdAt: new Date(Date.now() - 1800000).toISOString()
        },
        {
          id: '3',
          agentId: '4',
          title: 'Email Response Queue',
          description: 'Process and respond to pending customer emails',
          status: 'pending',
          progress: 0,
          createdAt: new Date(Date.now() - 600000).toISOString()
        },
        {
          id: '4',
          agentId: '5',
          title: 'Data Backup Workflow',
          description: 'Execute automated data backup and verification',
          status: 'failed',
          progress: 45,
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          result: 'Failed: Insufficient storage space'
        }
      ])
    } catch (error) {
      console.error('Error fetching agents data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAgentAction = (agentId: string, action: 'start' | 'pause' | 'stop') => {
    setAgents(prev => prev.map(agent => {
      if (agent.id === agentId) {
        switch (action) {
          case 'start':
            return { ...agent, status: 'active' }
          case 'pause':
            return { ...agent, status: 'paused' }
          case 'stop':
            return { ...agent, status: 'idle' }
          default:
            return agent
        }
      }
      return agent
    }))
  }

  const handleToggleAutoRun = (agentId: string, autoRun: boolean) => {
    setAgents(prev => prev.map(agent => 
      agent.id === agentId 
        ? { ...agent, config: { ...agent.config, autoRun } }
        : agent
    ))
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'paused':
        return <Pause className="h-4 w-4 text-yellow-500" />
      case 'idle':
        return <Clock className="h-4 w-4 text-gray-500" />
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getTaskStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'running':
        return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getAgentIcon = (type: string) => {
    switch (type) {
      case 'financial':
        return <TrendingUp className="h-5 w-5" />
      case 'productivity':
        return <Target className="h-5 w-5" />
      case 'analytical':
        return <Brain className="h-5 w-5" />
      case 'communication':
        return <MessageSquare className="h-5 w-5" />
      case 'automation':
        return <Zap className="h-5 w-5" />
      default:
        return <Bot className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'financial':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'productivity':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'analytical':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'communication':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'automation':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading agents...</p>
          </div>
        </div>
      </div>
    )
  }

  const activeAgents = agents.filter(agent => agent.status === 'active').length
  const totalTasksCompleted = tasks.filter(task => task.status === 'completed').length
  const averagePerformance = agents.reduce((sum, agent) => sum + agent.performance, 0) / agents.length

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Multi-Agents System</h1>
          <p className="text-muted-foreground">Manage and monitor your autonomous AI agents</p>
        </div>
        <Button>
          <Bot className="h-4 w-4 mr-2" />
          Create New Agent
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeAgents}/{agents.length}</div>
            <p className="text-xs text-muted-foreground">
              Currently running
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTasksCompleted}</div>
            <p className="text-xs text-muted-foreground">
              Last 24 hours
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Performance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averagePerformance.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              System efficiency
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Optimal</div>
            <p className="text-xs text-muted-foreground">
              All systems operational
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="agents" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="agents">Agents</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="agents" className="space-y-4">
          <div className="grid gap-4">
            {agents.map((agent) => (
              <Card key={agent.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTypeColor(agent.type)}`}>
                        {getAgentIcon(agent.type)}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{agent.name}</CardTitle>
                        <CardDescription>{agent.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-1">
                          {getStatusIcon(agent.status)}
                          <span className="text-sm font-medium capitalize">{agent.status}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Performance: {agent.performance}%
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {agent.status === 'active' ? (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleAgentAction(agent.id, 'pause')}
                          >
                            <Pause className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button 
                            size="sm"
                            onClick={() => handleAgentAction(agent.id, 'start')}
                          >
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleAgentAction(agent.id, 'stop')}
                        >
                          <Square className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Performance</span>
                        <span className="text-sm text-muted-foreground">{agent.performance}%</span>
                      </div>
                      <Progress value={agent.performance} className="h-2" />
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1">Tasks Completed</div>
                      <div className="text-sm text-muted-foreground">{agent.tasksCompleted}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1">Auto Run</div>
                      <div className="flex items-center space-x-2">
                        <Switch 
                          checked={agent.config.autoRun}
                          onCheckedChange={(checked) => handleToggleAutoRun(agent.id, checked)}
                        />
                        <span className="text-sm text-muted-foreground">{agent.config.frequency}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="text-sm font-medium mb-2">Capabilities</div>
                    <div className="flex flex-wrap gap-2">
                      {agent.capabilities.map((capability, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {capability}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Tasks</CardTitle>
              <CardDescription>Monitor task execution and results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tasks.map((task) => {
                  const agent = agents.find(a => a.id === task.agentId)
                  return (
                    <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                          {getTaskStatusIcon(task.status)}
                        </div>
                        <div>
                          <p className="font-medium">{task.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {agent?.name} • {task.description}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Created: {new Date(task.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium capitalize">{task.status}</span>
                        </div>
                        {task.status === 'running' && (
                          <div className="w-32">
                            <Progress value={task.progress} className="h-2" />
                            <div className="text-xs text-muted-foreground mt-1">
                              {task.progress}% complete
                            </div>
                          </div>
                        )}
                        {task.result && (
                          <div className="text-sm text-muted-foreground max-w-xs">
                            {task.result}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Agent Performance</CardTitle>
                <CardDescription>Individual agent efficiency metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agents.map((agent) => (
                    <div key={agent.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getTypeColor(agent.type)}`}>
                          {getAgentIcon(agent.type)}
                        </div>
                        <div>
                          <p className="font-medium">{agent.name}</p>
                          <p className="text-sm text-muted-foreground">{agent.tasksCompleted} tasks</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold">{agent.performance}%</div>
                        <Progress value={agent.performance} className="w-20 h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Resources</CardTitle>
                <CardDescription>Resource utilization and health metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">CPU Usage</span>
                      <span className="text-sm text-muted-foreground">45%</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Memory Usage</span>
                      <span className="text-sm text-muted-foreground">62%</span>
                    </div>
                    <Progress value={62} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">API Calls</span>
                      <span className="text-sm text-muted-foreground">1,234/hr</span>
                    </div>
                    <Progress value={30} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Storage</span>
                      <span className="text-sm text-muted-foreground">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}