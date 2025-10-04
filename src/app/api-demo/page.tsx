'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Zap, 
  Globe, 
  Code, 
  CheckCircle,
  Copy,
  Play,
  RefreshCw,
  BarChart3,
  Clock,
  TrendingUp,
  Shield,
  Database
} from 'lucide-react'

export default function APIDemoPage() {
  const [selectedEndpoint, setSelectedEndpoint] = useState('chat')
  const [requestBody, setRequestBody] = useState('{\n  "message": "Hello, AI!"\n}')
  const [response, setResponse] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const endpoints = [
    {
      id: 'chat',
      name: 'AI Chat',
      method: 'POST',
      path: '/api/ai/chat',
      description: 'Advanced AI conversation endpoint',
      features: ['Natural Language', 'Context Awareness', 'Multi-turn Conversations']
    },
    {
      id: 'analyze',
      name: 'Data Analysis',
      method: 'POST',
      path: '/api/ai/analyze',
      description: 'AI-powered data analysis',
      features: ['Pattern Recognition', 'Anomaly Detection', 'Predictive Analytics']
    },
    {
      id: 'generate',
      name: 'Content Generation',
      method: 'POST',
      path: '/api/ai/generate',
      description: 'Generate various content types',
      features: ['Text Generation', 'Code Creation', 'Image Descriptions']
    },
    {
      id: 'search',
      name: 'Web Search',
      method: 'POST',
      path: '/api/ai/search',
      description: 'Real-time web search integration',
      features: ['Live Results', 'Source Verification', 'Relevance Ranking']
    }
  ]

  const stats = [
    { label: 'Avg Response Time', value: '45ms', change: '-12%' },
    { label: 'Success Rate', value: '99.8%', change: '+0.2%' },
    { label: 'Requests/Second', value: '10K', change: '+25%' },
    { label: 'Uptime', value: '99.9%', change: 'Stable' }
  ]

  const handleTestAPI = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: requestBody,
      })
      const data = await response.json()
      setResponse(JSON.stringify(data, null, 2))
    } catch (error) {
      setResponse(JSON.stringify({ error: 'Failed to connect to API' }, null, 2))
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const currentEndpoint = endpoints.find(e => e.id === selectedEndpoint)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Zap className="h-8 w-8 text-blue-600" />
              Lightning Fast API
            </h1>
            <p className="text-muted-foreground">High-performance AI APIs with intelligent caching</p>
          </div>
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            <CheckCircle className="w-3 h-3 mr-1" />
            All Systems Operational
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`text-sm ${
                    stat.change.startsWith('+') ? 'text-green-600' : 
                    stat.change.startsWith('-') ? 'text-red-600' : 'text-blue-600'
                  }`}>
                    {stat.change}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Endpoints List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Available Endpoints</CardTitle>
                <CardDescription>Choose an API to test</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {endpoints.map((endpoint) => (
                  <div
                    key={endpoint.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                      selectedEndpoint === endpoint.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-border hover:border-blue-300'
                    }`}
                    onClick={() => setSelectedEndpoint(endpoint.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{endpoint.name}</span>
                      <Badge variant="outline">{endpoint.method}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{endpoint.description}</p>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{endpoint.path}</code>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* API Tester */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  API Tester - {currentEndpoint?.name}
                </CardTitle>
                <CardDescription>
                  Test the {currentEndpoint?.name.toLowerCase()} endpoint in real-time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="request" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="request">Request</TabsTrigger>
                    <TabsTrigger value="response">Response</TabsTrigger>
                  </TabsList>

                  <TabsContent value="request" className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-medium">Request Body</label>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(requestBody)}
                        >
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </Button>
                      </div>
                      <textarea
                        value={requestBody}
                        onChange={(e) => setRequestBody(e.target.value)}
                        className="w-full h-32 p-3 border rounded-lg font-mono text-sm bg-muted"
                        placeholder="Enter JSON request body..."
                      />
                    </div>
                    <Button 
                      onClick={handleTestAPI} 
                      disabled={isLoading}
                      className="w-full"
                    >
                      {isLoading ? (
                        <>
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Send Request
                        </>
                      )}
                    </Button>
                  </TabsContent>

                  <TabsContent value="response" className="space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium">Response</label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(response)}
                        disabled={!response}
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </Button>
                    </div>
                    <div className="w-full h-64 p-3 border rounded-lg font-mono text-sm bg-muted overflow-auto">
                      {response || 'No response yet. Send a request to see the result.'}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle>Endpoint Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentEndpoint?.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">API Key Authentication</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Rate Limiting</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Request Validation</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Caching
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Intelligent Caching</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">CDN Integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Auto-invalidation</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Real-time Analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Performance Metrics</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Error Tracking</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}