'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Brain, 
  Network, 
  Shield, 
  TrendingUp, 
  Users, 
  Zap,
  Database,
  Lock,
  Share2,
  Eye,
  Download,
  Upload,
  Activity,
  Target,
  Lightbulb,
  Bot,
  FileText,
  Settings,
  CheckCircle,
  AlertCircle,
  Clock,
  BarChart3,
  DollarSign,
  Search,
  Radio
} from 'lucide-react'
import { pugCore, type PUGNode } from '@/lib/pug-core'
import { pugPortability } from '@/lib/pug-portability'
import { explainableAI } from '@/lib/explainable-ai'
import { autonomousAgentSystem } from '@/lib/autonomous-agents'
import { privacySystem } from '@/lib/privacy-system'
import { financialConnectors } from '@/lib/financial-connectors'
import { vectorSearchEngine } from '@/lib/vector-search'
import { eventStreamingEngine } from '@/lib/event-streaming'

export default function LifeOSPage() {
  const [pugData, setPugData] = useState<any>(null)
  const [insights, setInsights] = useState<any>(null)
  const [portabilityData, setPortabilityData] = useState<any>(null)
  const [reasoningChain, setReasoningChain] = useState<any>(null)
  const [agents, setAgents] = useState<any[]>([])
  const [privacyReport, setPrivacyReport] = useState<any>(null)
  const [financialData, setFinancialData] = useState<any>(null)
  const [vectorStats, setVectorStats] = useState<any>(null)
  const [eventAnalytics, setEventAnalytics] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    loadPUGData()
  }, [])

  const loadPUGData = async () => {
    try {
      setIsLoading(true)
      
      // Initialize all new systems
      await financialConnectors.initialize()
      await vectorSearchEngine.initialize()
      await eventStreamingEngine.initialize()
      
      // Initialize PUG Core
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'prefers_morning_routine',
        data: { time: '06:00', activities: ['meditation', 'exercise', 'planning'] },
        weight: 0.9,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.95,
          privacy: 'private',
          sticky: true
        }
      })

      await pugCore.addStickyData({
        type: 'behavior_pattern',
        label: 'deep_work_sessions',
        data: { duration: 120, frequency: 'daily', productivity: 0.85 },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'inferred',
          confidence: 0.8,
          privacy: 'private',
          sticky: true
        }
      })

      await pugCore.addStickyData({
        type: 'goal',
        label: 'learn_new_skills',
        data: { skills: ['AI/ML', 'Web3', 'Quantum Computing'], timeline: '6_months' },
        weight: 0.7,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.9,
          privacy: 'public',
          sticky: true
        }
      })

      // Initialize Financial Connectors
      await financialConnectors.connectBank('Chase', { username: 'demo', password: 'demo' })
      await financialConnectors.syncTransactions('acc_1', 50)
      await financialConnectors.generateFinancialInsights()
      const financialProfile = await financialConnectors.createFinancialProfile()
      setFinancialData(financialProfile)

      // Initialize Vector Search
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: await financialConnectors.getInsights()
      })
      setVectorStats(vectorSearchEngine.getStats())

      // Initialize Event Streaming
      await eventStreamingEngine.indexPUGEvents(pugCore)
      await eventStreamingEngine.indexFinancialEvents(financialConnectors)
      const analytics = await eventStreamingEngine.getEventAnalytics()
      setEventAnalytics(analytics)

      // Initialize Portability
      const exportSummary = await pugPortability.generateExportSummary('json')
      setPortabilityData(exportSummary)

      // Initialize Explainable AI
      const reasoning = await explainableAI.explainableQuery(
        'Optimize my morning routine for better productivity',
        'recommendation'
      )
      setReasoningChain(reasoning)

      // Initialize Autonomous Agents
      const agentList = autonomousAgentSystem.getAgents()
      setAgents(agentList)

      // Initialize Privacy System
      const report = privacySystem.getPrivacyReport()
      setPrivacyReport(report)

      const data = pugCore.getMoat()
      const personalizationInsights = await pugCore.getPersonalizationInsights()
      
      setPugData(data)
      setInsights(personalizationInsights)
    } catch (error) {
      console.error('Error loading PUG data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const simulateLearning = async () => {
    await pugCore.learnFromInteraction({
      action: 'completed_task',
      context: 'deep_work',
      outcome: 'positive'
    })

    await pugCore.learnFromInteraction({
      action: 'used_feature',
      context: 'life_os_dashboard',
      outcome: 'positive'
    })

    // Reload data
    const data = pugCore.getMoat()
    const personalizationInsights = await pugCore.getPersonalizationInsights()
    
    setPugData(data)
    setInsights(personalizationInsights)
  }

  const runExplainableQuery = async () => {
    try {
      const reasoning = await explainableAI.explainableQuery(
        'How can I improve my productivity based on my patterns?',
        'recommendation'
      )
      setReasoningChain(reasoning)
    } catch (error) {
      console.error('Error running explainable query:', error)
    }
  }

  const triggerAutonomousTask = async () => {
    try {
      await autonomousAgentSystem.addCustomTask({
        title: 'Life Optimization Analysis',
        description: 'Analyze user patterns and suggest optimizations',
        type: 'on_demand',
        priority: 'high',
        parameters: { analysis_type: 'comprehensive' },
        dependencies: [],
        timeout: 300000,
        max_retries: 2
      })
      
      // Refresh agents data
      setAgents(autonomousAgentSystem.getAgents())
    } catch (error) {
      console.error('Error triggering autonomous task:', error)
    }
  }

  const performPrivacyAudit = async () => {
    try {
      await privacySystem.performPrivacyAudit()
      const report = privacySystem.getPrivacyReport()
      setPrivacyReport(report)
    } catch (error) {
      console.error('Error performing privacy audit:', error)
    }
  }

  const exportPUG = async () => {
    try {
      const exportData = await pugCore.exportMoat()
      const blob = new Blob([exportData], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'pug-export.json'
      a.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error exporting PUG:', error)
    }
  }

  const refreshFinancialData = async () => {
    try {
      await financialConnectors.refreshAllData()
      const financialProfile = await financialConnectors.createFinancialProfile()
      setFinancialData(financialProfile)
      
      // Update vector search with new financial data
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: await financialConnectors.getInsights()
      })
      setVectorStats(vectorSearchEngine.getStats())
      
      // Publish event
      await eventStreamingEngine.publishFinancialEvent({
        source: 'life_os_dashboard',
        data: {
          description: 'Financial data refreshed from dashboard',
          oldValue: null,
          newValue: 'refreshed'
        }
      })
    } catch (error) {
      console.error('Error refreshing financial data:', error)
    }
  }

  const performVectorSearch = async () => {
    try {
      const query = 'financial insights and personal preferences'
      const results = await vectorSearchEngine.enhancedRAG(query)
      console.log('Vector search results:', results)
      
      // Publish event
      await eventStreamingEngine.publishSystemEvent({
        source: 'life_os_dashboard',
        data: {
          action: 'vector_search_performed',
          status: 'completed',
          metrics: {
            queryLength: query.length,
            resultsCount: results.sources.length,
            confidence: results.confidence
          }
        }
      })
    } catch (error) {
      console.error('Error performing vector search:', error)
    }
  }

  const triggerEventStream = async () => {
    try {
      // Publish sample events
      await eventStreamingEngine.publishPUGEvent({
        source: 'life_os_dashboard',
        data: {
          nodeId: 'demo_node',
          preferenceType: 'demo_preference',
          changeType: 'update',
          confidence: 0.9
        }
      })
      
      await eventStreamingEngine.publishFinancialEvent({
        source: 'life_os_dashboard',
        data: {
          description: 'Sample transaction event',
          amount: 100.00,
          category: 'demo',
          oldValue: null,
          newValue: 'sample_transaction'
        }
      })
      
      // Refresh analytics
      const analytics = await eventStreamingEngine.getEventAnalytics()
      setEventAnalytics(analytics)
    } catch (error) {
      console.error('Error triggering event stream:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Brain className="h-12 w-12 animate-pulse mx-auto mb-4 text-blue-600" />
            <p className="text-lg text-muted-foreground">Initializing Life OS...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Life OS</h1>
            <p className="text-muted-foreground">
              Your Personalized Universal Graph - Next-Generation Life Management
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={exportPUG}>
              <Download className="h-4 w-4 mr-2" />
              Export PUG
            </Button>
            <Button variant="outline" onClick={runExplainableQuery}>
              <Eye className="h-4 w-4 mr-2" />
              Explainable AI
            </Button>
            <Button variant="outline" onClick={triggerAutonomousTask}>
              <Bot className="h-4 w-4 mr-2" />
              Trigger Agent
            </Button>
            <Button variant="outline" onClick={performPrivacyAudit}>
              <Shield className="h-4 w-4 mr-2" />
              Privacy Audit
            </Button>
            <Button variant="outline" onClick={refreshFinancialData}>
              <DollarSign className="h-4 w-4 mr-2" />
              Refresh Finance
            </Button>
            <Button variant="outline" onClick={performVectorSearch}>
              <Search className="h-4 w-4 mr-2" />
              Vector Search
            </Button>
            <Button variant="outline" onClick={triggerEventStream}>
              <Radio className="h-4 w-4 mr-2" />
              Event Stream
            </Button>
            <Button onClick={simulateLearning}>
              <Zap className="h-4 w-4 mr-2" />
              Simulate Learning
            </Button>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="personalization">Personalization Moat</TabsTrigger>
          <TabsTrigger value="portability">Portability</TabsTrigger>
          <TabsTrigger value="explainable">Explainable AI</TabsTrigger>
          <TabsTrigger value="autonomous">Autonomous</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">PUG Nodes</CardTitle>
                <Network className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {pugData ? (
                    pugData.sticky_data.preferences.length + 
                    pugData.sticky_data.patterns.length + 
                    pugData.sticky_data.contexts.length
                  ) : 0}
                </div>
                <p className="text-xs text-muted-foreground">Active knowledge nodes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Engagement Score</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{insights?.engagement_score || 0}%</div>
                <Progress value={insights?.engagement_score || 0} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Autonomous Agents</CardTitle>
                <Bot className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{agents.length}</div>
                <p className="text-xs text-muted-foreground">Active agents</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Privacy Level</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold capitalize">{privacyReport?.current_level || 'Enhanced'}</div>
                <p className="text-xs text-muted-foreground">Multi-layer encryption</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Portability</CardTitle>
                <Share2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{portabilityData?.platforms_compatible?.length || 0}</div>
                <p className="text-xs text-muted-foreground">Supported platforms</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Net Worth</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${financialData ? (financialData.netWorth / 1000).toFixed(1) : '0'}K
                </div>
                <p className="text-xs text-muted-foreground">Financial profile</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Vector Docs</CardTitle>
                <Search className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{vectorStats?.totalDocuments || 0}</div>
                <p className="text-xs text-muted-foreground">Indexed documents</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Events</CardTitle>
                <Radio className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventAnalytics?.totalEvents || 0}</div>
                <p className="text-xs text-muted-foreground">Real-time events</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Next-Generation Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Personalization Moat</h4>
                    <div className="space-y-2">
                      {insights?.top_preferences?.slice(0, 2).map((pref: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                          <span className="text-sm">{pref.label}</span>
                          <Badge variant="secondary">{Math.round(pref.weight * 100)}%</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Autonomous Operations</h4>
                    <div className="space-y-2">
                      {agents.slice(0, 2).map((agent: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                          <span className="text-sm">{agent.name}</span>
                          <Badge variant={agent.status === 'active' ? 'default' : 'secondary'}>
                            {agent.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Explainable AI</h4>
                    <div className="p-2 bg-muted rounded">
                      <span className="text-sm">
                        {reasoningChain ? 
                          `Confidence: ${Math.round(reasoningChain.final_result.confidence * 100)}%` : 
                          'Ready for queries'
                        }
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Privacy Protection</h4>
                    <div className="p-2 bg-muted rounded">
                      <span className="text-sm">
                        {privacyReport?.encryption_layers?.filter((l: any) => l.enabled).length || 0} active layers
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Next-Generation Features Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <div className="flex-1">
                      <h4 className="font-medium">Personalization Moat</h4>
                      <p className="text-sm text-muted-foreground">Sticky user data that creates competitive advantage</p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Share2 className="h-5 w-5 text-green-600" />
                    <div className="flex-1">
                      <h4 className="font-medium">Cross-Product Portability</h4>
                      <p className="text-sm text-muted-foreground">Export your PUG to other tools and platforms</p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Eye className="h-5 w-5 text-purple-600" />
                    <div className="flex-1">
                      <h4 className="font-medium">Explainable AI</h4>
                      <p className="text-sm text-muted-foreground">Graph-based reasoning traces for transparency</p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Bot className="h-5 w-5 text-orange-600" />
                    <div className="flex-1">
                      <h4 className="font-medium">Autonomous Operations</h4>
                      <p className="text-sm text-muted-foreground">Agents that run independently and learn</p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>

                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Lock className="h-5 w-5 text-red-600" />
                    <div className="flex-1">
                      <h4 className="font-medium">Privacy-Preserving</h4>
                      <p className="text-sm text-muted-foreground">Multiple encryption layers and access controls</p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="personalization" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Personalization Moat
              </CardTitle>
              <CardDescription>
                Your sticky data creates a competitive advantage that grows over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-medium mb-4">User Preferences</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {pugData?.sticky_data?.preferences?.map((pref: any, index: number) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{pref.label}</span>
                          <Badge variant={pref.metadata.privacy === 'private' ? 'destructive' : 'secondary'}>
                            {pref.metadata.privacy}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground mb-2">
                          Weight: {Math.round(pref.weight * 100)}% | 
                          Access: {pref.accessCount} times
                        </div>
                        <div className="text-xs">
                          Source: {pref.metadata.source} | 
                          Confidence: {Math.round(pref.metadata.confidence * 100)}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-4">Behavior Patterns</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {pugData?.sticky_data?.patterns?.map((pattern: any, index: number) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{pattern.label}</span>
                          <Badge variant="outline">Pattern</Badge>
                        </div>
                        <div className="text-xs text-muted-foreground mb-2">
                          Weight: {Math.round(pattern.weight * 100)}% | 
                          Access: {pattern.accessCount} times
                        </div>
                        <div className="text-xs">
                          {JSON.stringify(pattern.data, null, 2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-4">Contexts & Goals</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {pugData?.sticky_data?.contexts?.map((context: any, index: number) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{context.label}</span>
                          <Badge variant="secondary">Context</Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Last accessed: {new Date(context.lastAccessed).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                    {pugData?.sticky_data?.preferences?.filter((p: any) => p.type === 'goal').map((goal: any, index: number) => (
                      <div key={`goal-${index}`} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{goal.label}</span>
                          <Badge>Goal</Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Priority: {Math.round(goal.weight * 100)}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="portability" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                Cross-Product Portability
              </CardTitle>
              <CardDescription>
                Export your PUG to other tools and platforms seamlessly
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-4">Export Summary</h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Format</span>
                        <Badge>JSON</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Estimated size: {portabilityData?.estimated_size || 0} bytes
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Nodes</span>
                        <span className="text-sm">{portabilityData?.node_count || 0}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Total data points to export
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Compatible Platforms</span>
                        <span className="text-sm">{portabilityData?.platforms_compatible?.length || 0}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Ready for integration
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 space-y-3">
                    <Button variant="outline" className="w-full justify-start" onClick={exportPUG}>
                      <Download className="h-4 w-4 mr-2" />
                      Export as JSON
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Database className="h-4 w-4 mr-2" />
                      Export to CSV
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share via API
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-4">Platform Integration</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {['Notion', 'Obsidian', 'Roam', 'Logseq', 'Apple Health', 'Google Fit', 'Slack', 'Discord'].map((platform) => (
                      <div key={platform} className="p-3 border rounded-lg text-center">
                        <div className="flex items-center justify-center gap-2 mb-1">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium">{platform}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">Ready</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Portability Benefits</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Maintain your personalization across different tools</li>
                  <li>• Never lose your valuable data and insights</li>
                  <li>• Seamless migration between platforms</li>
                  <li>• Interoperability with existing workflows</li>
                  <li>• Data sovereignty and control</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="explainable" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Explainable AI
              </CardTitle>
              <CardDescription>
                Graph-based reasoning traces for complete transparency
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Current Reasoning Chain</h3>
                  <Button variant="outline" size="sm" onClick={runExplainableQuery}>
                    <Brain className="h-4 w-4 mr-2" />
                    Run New Query
                  </Button>
                </div>

                {reasoningChain ? (
                  <>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-4">Reasoning Steps</h4>
                        <div className="space-y-3">
                          {reasoningChain.steps.map((step: any, index: number) => (
                            <div key={index} className="p-3 border rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <div className={`w-3 h-3 rounded-full ${
                                  step.type === 'input_analysis' ? 'bg-blue-500' :
                                  step.type === 'pattern_matching' ? 'bg-green-500' :
                                  step.type === 'context_integration' ? 'bg-purple-500' :
                                  step.type === 'inference' ? 'bg-orange-500' :
                                  'bg-red-500'
                                }`}></div>
                                <span className="font-medium text-sm capitalize">
                                  {step.type.replace('_', ' ')}
                                </span>
                                <Badge variant="outline">
                                  {Math.round(step.confidence * 100)}%
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                {step.description}
                              </p>
                              <div className="text-xs text-muted-foreground">
                                Processing time: {step.processing_time}ms | 
                                Data sources: {step.data_sources.length}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-4">Analysis Results</h4>
                        <div className="space-y-3">
                          <div className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium">Final Confidence</span>
                              <Badge className="bg-green-500">
                                {Math.round(reasoningChain.final_result.confidence * 100)}%
                              </Badge>
                            </div>
                            <Progress value={reasoningChain.final_result.confidence * 100} className="mt-1" />
                          </div>
                          
                          <div className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium">Processing Time</span>
                              <span className="text-sm">{reasoningChain.performance.total_time}ms</span>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Complexity: {reasoningChain.performance.computation_complexity}
                            </div>
                          </div>
                          
                          <div className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium">Nodes Processed</span>
                              <span className="text-sm">{reasoningChain.performance.nodes_processed}</span>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Relationships traversed: {reasoningChain.performance.relationships_traversed}
                            </div>
                          </div>

                          <div className="p-3 border rounded-lg">
                            <h5 className="text-sm font-medium mb-2">Supporting Evidence</h5>
                            <div className="space-y-1">
                              {reasoningChain.final_result.supporting_evidence.slice(0, 3).map((evidence: string, index: number) => (
                                <div key={index} className="text-xs text-muted-foreground flex items-center gap-2">
                                  <CheckCircle className="h-3 w-3 text-green-600" />
                                  {evidence}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-muted rounded-lg">
                      <h4 className="font-medium mb-2">Transparency Report</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Data Sources:</span> {reasoningChain.transparency.data_lineage.length} nodes
                        </div>
                        <div>
                          <span className="font-medium">Uncertainty:</span> {Math.round(reasoningChain.transparency.uncertainty_quantification * 100)}%
                        </div>
                        <div>
                          <span className="font-medium">Assumptions:</span> {reasoningChain.transparency.assumption_tracking.length}
                        </div>
                        <div>
                          <span className="font-medium">Bias Detection:</span> {reasoningChain.transparency.bias_detection.length} flags
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <Brain className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No reasoning chain available. Run a query to see explainable AI in action.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="autonomous" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                Autonomous Operations
              </CardTitle>
              <CardDescription>
                Agents that run independently and learn from interactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Active Agents</h3>
                  <Button variant="outline" size="sm" onClick={triggerAutonomousTask}>
                    <Zap className="h-4 w-4 mr-2" />
                    Trigger Task
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {agents.map((agent: any, index: number) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          {agent.name}
                          <Badge variant={agent.status === 'active' ? 'default' : 'secondary'}>
                            {agent.status}
                          </Badge>
                        </CardTitle>
                        <CardDescription>{agent.type.replace('_', ' ')}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Tasks Completed</span>
                            <span className="text-sm font-medium">{agent.performance_metrics.tasks_completed}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Success Rate</span>
                            <span className="text-sm font-medium">{Math.round(agent.performance_metrics.success_rate * 100)}%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Autonomy Score</span>
                            <span className="text-sm font-medium">{agent.performance_metrics.autonomy_score.toFixed(1)}/10</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Learning Velocity</span>
                            <span className="text-sm font-medium">{Math.round(agent.performance_metrics.learning_velocity * 100)}%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Current Tasks</span>
                            <span className="text-sm font-medium">{agent.current_tasks.length}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">System Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">System Running</span>
                          <Badge className="bg-green-500">Active</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Uptime</span>
                          <span className="text-sm font-medium">2h 34m</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Pending Tasks</span>
                          <span className="text-sm font-medium">{autonomousAgentSystem.getTaskQueue().filter(t => t.status === 'pending').length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Completed Tasks</span>
                          <span className="text-sm font-medium">{autonomousAgentSystem.getExecutionHistory().filter(e => e.status === 'completed').length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">System Health</span>
                          <Badge className="bg-green-500">Excellent</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Recent Executions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        {autonomousAgentSystem.getExecutionHistory().slice(-5).reverse().map((execution: any, index: number) => (
                          <div key={index} className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium">Task {execution.task_id.slice(0, 8)}</span>
                              <Badge variant={execution.status === 'completed' ? 'default' : 'destructive'}>
                                {execution.status}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Agent: {execution.agent_id} | 
                              Time: {execution.performance_metrics.execution_time}ms
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Autonomous Capabilities</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-blue-600" />
                      <span>Independent decision making</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span>Continuous learning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-purple-600" />
                      <span>Multi-agent coordination</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Settings className="h-4 w-4 text-orange-600" />
                      <span>Self-optimization</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-red-600" />
                      <span>Adaptive behavior</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-cyan-600" />
                      <span>24/7 operation</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Privacy-Preserving System
              </CardTitle>
              <CardDescription>
                Multiple encryption layers and comprehensive access controls
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Privacy Protection Status</h3>
                  <Button variant="outline" size="sm" onClick={performPrivacyAudit}>
                    <Shield className="h-4 w-4 mr-2" />
                    Run Audit
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-4">Encryption Layers</h4>
                    <div className="space-y-3">
                      {privacyReport?.encryption_layers?.map((layer: any, index: number) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">{layer.name}</span>
                            <div className="flex items-center gap-2">
                              <Badge variant={layer.enabled ? 'default' : 'secondary'}>
                                {layer.enabled ? 'Active' : 'Inactive'}
                              </Badge>
                              <Badge variant="outline">
                                Strength {layer.strength}/10
                              </Badge>
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground mb-2">
                            {layer.algorithm} • {layer.type.replace('_', ' ')} • {layer.key_length}-bit
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Last rotated: {new Date(layer.last_rotated).toLocaleDateString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-4">System Health</h4>
                    <div className="space-y-3">
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Overall Score</span>
                          <Badge className="bg-green-500">
                            {Math.round(privacySystem.getSystemHealth().overall_score)}%
                          </Badge>
                        </div>
                        <Progress value={privacySystem.getSystemHealth().overall_score} className="mt-1" />
                      </div>
                      
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Encryption Health</span>
                          <span className="text-sm">{Math.round(privacySystem.getSystemHealth().encryption_health)}%</span>
                        </div>
                        <Progress value={privacySystem.getSystemHealth().encryption_health} className="mt-1" />
                      </div>
                      
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Access Control Health</span>
                          <span className="text-sm">{Math.round(privacySystem.getSystemHealth().access_control_health)}%</span>
                        </div>
                        <Progress value={privacySystem.getSystemHealth().access_control_health} className="mt-1" />
                      </div>
                      
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Compliance Health</span>
                          <span className="text-sm">{Math.round(privacySystem.getSystemHealth().compliance_health)}%</span>
                        </div>
                        <Progress value={privacySystem.getSystemHealth().compliance_health} className="mt-1" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Data Classification</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Public Data</span>
                          <Badge variant="outline">Low Risk</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Internal Data</span>
                          <Badge variant="secondary">Medium Risk</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Confidential Data</span>
                          <Badge className="bg-orange-500">High Risk</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Restricted Data</span>
                          <Badge className="bg-red-500">Critical Risk</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Compliance Standards</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {['GDPR Full', 'CCPA Complete', 'HIPAA Strict', 'ISO 27001', 'SOC 2'].map((standard, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm">{standard}</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Recent Audit Activity</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {privacyReport?.recent_audits?.slice(-5).reverse().map((audit: any, index: number) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span>{audit.description}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant={audit.severity === 'low' ? 'secondary' : 'outline'}>
                            {audit.severity}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(audit.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Privacy Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-blue-600" />
                      <span>End-to-end encryption</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span>Multi-layer security</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-purple-600" />
                      <span>Transparent auditing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Settings className="h-4 w-4 text-orange-600" />
                      <span>Granular controls</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-red-600" />
                      <span>Real-time monitoring</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-cyan-600" />
                      <span>Compliance automation</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}