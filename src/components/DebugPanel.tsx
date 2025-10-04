'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Settings, 
  Clock, 
  Navigation, 
  CheckCircle, 
  ArrowRight,
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react'
import { FlowStep, PageType } from '@/lib/types'

interface DebugPanelProps {
  currentStep: FlowStep
  currentPage: PageType
  navigationHistory: Array<{ page: PageType; timestamp: number }>
  onGoToStep: (step: FlowStep) => void
  onNavigateTo: (page: PageType) => void
  onToggleDebug: () => void
}

const flowSteps: FlowStep[] = ['welcome', 'features', 'dashboard', 'item-detail', 'ai-assistant']
const pages: PageType[] = ['welcome', 'features', 'dashboard', 'item-detail', 'ai-assistant']

export function DebugPanel({
  currentStep,
  currentPage,
  navigationHistory,
  onGoToStep,
  onNavigateTo,
  onToggleDebug
}: DebugPanelProps) {
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString()
  }

  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000)
    if (seconds < 60) return `${seconds}s ago`
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    return `${hours}h ago`
  }

  return (
    <div className="fixed bottom-4 left-4 w-80 bg-background border rounded-lg shadow-lg z-50">
      <Card className="border-0">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <CardTitle className="text-sm">Debug Panel</CardTitle>
            </div>
            <Button variant="ghost" size="sm" onClick={onToggleDebug}>
              <EyeOff className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Current State */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current Step:</span>
              <Badge variant="secondary">{currentStep}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current Page:</span>
              <Badge variant="outline">{currentPage}</Badge>
            </div>
          </div>

          {/* Flow Steps */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center space-x-1">
              <CheckCircle className="w-3 h-3" />
              <span>Flow Steps</span>
            </h4>
            <div className="space-y-1">
              {flowSteps.map((step) => (
                <div key={step} className="flex items-center justify-between">
                  <span className="text-xs">{step}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onGoToStep(step)}
                    className="h-6 w-6 p-0"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center space-x-1">
              <Navigation className="w-3 h-3" />
              <span>Navigation</span>
            </h4>
            <div className="space-y-1">
              {pages.map((page) => (
                <div key={page} className="flex items-center justify-between">
                  <span className="text-xs">{page}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onNavigateTo(page)}
                    className="h-6 w-6 p-0"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation History */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>Navigation History</span>
            </h4>
            <ScrollArea className="h-32">
              <div className="space-y-1">
                {navigationHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <span>{entry.page}</span>
                    <span className="text-muted-foreground">
                      {getTimeAgo(entry.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t">
            <div className="text-center">
              <div className="text-lg font-bold text-purple-600">
                {navigationHistory.length}
              </div>
              <div className="text-xs text-muted-foreground">Total Navigations</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">
                {new Set(navigationHistory.map(h => h.page)).size}
              </div>
              <div className="text-xs text-muted-foreground">Unique Pages</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}