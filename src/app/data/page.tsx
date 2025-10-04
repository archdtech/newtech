'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { 
  Database, 
  Globe, 
  TrendingUp, 
  Zap,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export default function DataPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSource, setSelectedSource] = useState('all')

  const dataSources = [
    {
      id: 1,
      name: 'Global User Analytics',
      type: 'Analytics',
      status: 'active',
      records: '2.3M',
      lastUpdate: '2 minutes ago',
      description: 'Real-time user behavior and interaction data'
    },
    {
      id: 2,
      name: 'API Performance Metrics',
      type: 'Performance',
      status: 'active',
      records: '847K',
      lastUpdate: '1 minute ago',
      description: 'System performance and API response times'
    },
    {
      id: 3,
      name: 'AI Model Training Data',
      type: 'ML Training',
      status: 'processing',
      records: '5.1M',
      lastUpdate: '5 minutes ago',
      description: 'Training datasets for machine learning models'
    },
    {
      id: 4,
      name: 'Financial Transactions',
      type: 'Financial',
      status: 'active',
      records: '124K',
      lastUpdate: '30 seconds ago',
      description: 'Secure financial transaction records'
    },
    {
      id: 5,
      name: 'Customer Feedback',
      type: 'Feedback',
      status: 'active',
      records: '89K',
      lastUpdate: '3 minutes ago',
      description: 'User feedback and satisfaction metrics'
    },
    {
      id: 6,
      name: 'System Logs',
      type: 'Logging',
      status: 'active',
      records: '15.2M',
      lastUpdate: 'Real-time',
      description: 'System event logs and monitoring data'
    }
  ]

  const dataProcessing = [
    {
      stage: 'Data Ingestion',
      status: 'completed',
      progress: 100,
      records: '2.3M',
      time: '2.3s'
    },
    {
      stage: 'Data Validation',
      status: 'completed',
      progress: 100,
      records: '2.29M',
      time: '1.8s'
    },
    {
      stage: 'AI Processing',
      status: 'processing',
      progress: 67,
      records: '1.54M',
      time: 'Est. 45s'
    },
    {
      stage: 'Data Enrichment',
      status: 'pending',
      progress: 0,
      records: '0',
      time: 'Queued'
    },
    {
      stage: 'Storage',
      status: 'pending',
      progress: 0,
      records: '0',
      time: 'Queued'
    }
  ]

  const filteredSources = dataSources.filter(source => 
    (selectedSource === 'all' || source.type === selectedSource) &&
    source.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Database className="h-8 w-8 text-blue-600" />
              Global Data Processing
            </h1>
            <p className="text-muted-foreground">Real-time data ingestion and AI-powered analysis</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              Import Data
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Records</p>
                  <p className="text-2xl font-bold">23.8M</p>
                </div>
                <Database className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Processing Rate</p>
                  <p className="text-2xl font-bold">45K/s</p>
                </div>
                <Zap className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Sources</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <Globe className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Accuracy</p>
                  <p className="text-2xl font-bold">99.7%</p>
                </div>
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="sources" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="sources">Data Sources</TabsTrigger>
            <TabsTrigger value="processing">Processing Pipeline</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="sources" className="space-y-4">
            {/* Search and Filter */}
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search data sources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>

            {/* Data Sources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSources.map((source) => (
                <Card key={source.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                          <Database className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-sm">{source.name}</CardTitle>
                          <CardDescription className="text-xs">{source.type}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={
                        source.status === 'active' ? 'default' :
                        source.status === 'processing' ? 'secondary' : 'destructive'
                      }>
                        {source.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground mb-3">{source.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">{source.records} records</span>
                      <span className="text-muted-foreground">{source.lastUpdate}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="processing" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Data Processing Pipeline
                </CardTitle>
                <CardDescription>
                  Real-time data processing workflow monitoring
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {dataProcessing.map((stage, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            stage.status === 'completed' ? 'bg-green-100 dark:bg-green-900' :
                            stage.status === 'processing' ? 'bg-blue-100 dark:bg-blue-900' :
                            'bg-gray-100 dark:bg-gray-900'
                          }`}>
                            {stage.status === 'completed' ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : stage.status === 'processing' ? (
                              <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
                            ) : (
                              <Clock className="w-4 h-4 text-gray-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{stage.stage}</p>
                            <p className="text-sm text-muted-foreground">
                              {stage.records} records • {stage.time}
                            </p>
                          </div>
                        </div>
                        <Badge variant={
                          stage.status === 'completed' ? 'default' :
                          stage.status === 'processing' ? 'secondary' : 'outline'
                        }>
                          {stage.status}
                        </Badge>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            stage.status === 'completed' ? 'bg-green-500' :
                            stage.status === 'processing' ? 'bg-blue-500' : 'bg-gray-400'
                          }`}
                          style={{ width: `${stage.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Data Volume Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <TrendingUp className="h-12 w-12 mx-auto mb-2" />
                      <p>Real-time data volume analysis</p>
                      <p className="text-sm">AI-powered trend detection</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Data Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <PieChart className="h-12 w-12 mx-auto mb-2" />
                      <p>Data source distribution</p>
                      <p className="text-sm">Automatic categorization</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>System Monitoring</CardTitle>
                <CardDescription>
                  Real-time system health and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="font-medium">Data Ingestion</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Operating normally</p>
                    <p className="text-xs text-green-600">99.9% uptime</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-yellow-500" />
                      <span className="font-medium">AI Processing</span>
                    </div>
                    <p className="text-sm text-muted-foreground">High load detected</p>
                    <p className="text-xs text-yellow-600">Optimizing...</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="font-medium">Storage</span>
                    </div>
                    <p className="text-sm text-muted-foreground">All systems operational</p>
                    <p className="text-xs text-green-600">78% capacity used</p>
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