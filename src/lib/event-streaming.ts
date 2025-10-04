import { Server as SocketIOServer } from 'socket.io'
import { Server as HTTPServer } from 'http'
import ZAI from 'z-ai-web-dev-sdk'

// Event types
export interface BaseEvent {
  id: string
  type: string
  timestamp: Date
  source: string
  userId?: string
  metadata?: Record<string, any>
}

export interface FinancialEvent extends BaseEvent {
  type: 'transaction' | 'account_update' | 'investment_change' | 'insight_generated'
  data: {
    accountId?: string
    amount?: number
    category?: string
    description?: string
    oldValue?: any
    newValue?: any
  }
}

export interface PUGEvent extends BaseEvent {
  type: 'preference_update' | 'pattern_detected' | 'context_change' | 'insight_created'
  data: {
    nodeId?: string
    preferenceType?: string
    patternType?: string
    confidence?: number
    changeType?: 'create' | 'update' | 'delete'
  }
}

export interface SystemEvent extends BaseEvent {
  type: 'agent_task' | 'error' | 'performance_metric' | 'user_action'
  data: {
    action?: string
    status?: 'started' | 'completed' | 'failed'
    duration?: number
    error?: string
    metrics?: Record<string, number>
  }
}

export type LifeOSEvent = FinancialEvent | PUGEvent | SystemEvent

// Event subscription
export interface EventSubscription {
  id: string
  userId?: string
  eventTypes: string[]
  filters?: Record<string, any>
  callback: (event: LifeOSEvent) => void
  active: boolean
  createdAt: Date
}

// Event processor
export interface EventProcessor {
  name: string
  canProcess: (event: LifeOSEvent) => boolean
  process: (event: LifeOSEvent) => Promise<LifeOSEvent | null>
}

// Event stream configuration
export interface StreamConfig {
  batchSize: number
  flushInterval: number
  maxRetries: number
  retryDelay: number
  enablePersistence: boolean
  enableRealTime: boolean
}

class EventStreamingEngine {
  private zai: ZAI | null = null
  private io: SocketIOServer | null = null
  private events: LifeOSEvent[] = []
  private subscriptions: Map<string, EventSubscription> = new Map()
  private processors: EventProcessor[] = []
  private config: StreamConfig
  private isInitialized = false
  private flushTimer: NodeJS.Timeout | null = null
  private eventBuffer: LifeOSEvent[] = []

  constructor(config: Partial<StreamConfig> = {}) {
    this.config = {
      batchSize: 100,
      flushInterval: 5000, // 5 seconds
      maxRetries: 3,
      retryDelay: 1000,
      enablePersistence: true,
      enableRealTime: true,
      ...config
    }
  }

  async initialize(server?: HTTPServer): Promise<void> {
    if (this.isInitialized) return
    
    try {
      this.zai = await ZAI.create()
      
      if (server && this.config.enableRealTime) {
        this.io = new SocketIOServer(server, {
          cors: {
            origin: "*",
            methods: ["GET", "POST"]
          }
        })
        
        this.setupSocketHandlers()
      }
      
      this.setupDefaultProcessors()
      this.startFlushTimer()
      
      this.isInitialized = true
      console.log('Event streaming engine initialized')
    } catch (error) {
      console.error('Failed to initialize event streaming:', error)
      throw error
    }
  }

  // Event publishing
  async publishEvent(event: Omit<LifeOSEvent, 'id' | 'timestamp'>): Promise<string> {
    const fullEvent: LifeOSEvent = {
      ...event,
      id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date()
    }

    // Add to buffer for batch processing
    this.eventBuffer.push(fullEvent)
    
    // Store in memory (in production, this would be persistent storage)
    this.events.push(fullEvent)
    
    // Process immediately for real-time events
    if (this.config.enableRealTime) {
      await this.processEvent(fullEvent)
    }
    
    // Emit to subscribers
    await this.notifySubscribers(fullEvent)
    
    // Emit via Socket.IO for real-time clients
    if (this.io) {
      this.io.emit('life_os_event', fullEvent)
    }
    
    return fullEvent.id
  }

  // Convenience methods for specific event types
  async publishFinancialEvent(data: Omit<FinancialEvent, 'id' | 'timestamp' | 'type'>): Promise<string> {
    return this.publishEvent({
      ...data,
      type: data.type as FinancialEvent['type']
    })
  }

  async publishPUGEvent(data: Omit<PUGEvent, 'id' | 'timestamp' | 'type'>): Promise<string> {
    return this.publishEvent({
      ...data,
      type: data.type as PUGEvent['type']
    })
  }

  async publishSystemEvent(data: Omit<SystemEvent, 'id' | 'timestamp' | 'type'>): Promise<string> {
    return this.publishEvent({
      ...data,
      type: data.type as SystemEvent['type']
    })
  }

  // Event subscription
  subscribe(
    eventTypes: string[],
    callback: (event: LifeOSEvent) => void,
    filters?: Record<string, any>,
    userId?: string
  ): string {
    const subscription: EventSubscription = {
      id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      eventTypes,
      filters,
      callback,
      active: true,
      createdAt: new Date()
    }
    
    this.subscriptions.set(subscription.id, subscription)
    return subscription.id
  }

  unsubscribe(subscriptionId: string): boolean {
    const subscription = this.subscriptions.get(subscriptionId)
    if (subscription) {
      subscription.active = false
      this.subscriptions.delete(subscriptionId)
      return true
    }
    return false
  }

  // Event processing
  async processEvent(event: LifeOSEvent): Promise<void> {
    for (const processor of this.processors) {
      try {
        if (processor.canProcess(event)) {
          const processedEvent = await processor.process(event)
          if (processedEvent) {
            // Publish the processed event
            await this.publishEvent(processedEvent)
          }
        }
      } catch (error) {
        console.error(`Event processor ${processor.name} failed:`, error)
      }
    }
  }

  // Event querying
  async getEvents(filters: {
    eventTypes?: string[]
    source?: string
    userId?: string
    startDate?: Date
    endDate?: Date
    limit?: number
    offset?: number
  } = {}): Promise<LifeOSEvent[]> {
    let filteredEvents = [...this.events]
    
    if (filters.eventTypes) {
      filteredEvents = filteredEvents.filter(e => filters.eventTypes!.includes(e.type))
    }
    
    if (filters.source) {
      filteredEvents = filteredEvents.filter(e => e.source === filters.source)
    }
    
    if (filters.userId) {
      filteredEvents = filteredEvents.filter(e => e.userId === filters.userId)
    }
    
    if (filters.startDate) {
      filteredEvents = filteredEvents.filter(e => e.timestamp >= filters.startDate!)
    }
    
    if (filters.endDate) {
      filteredEvents = filteredEvents.filter(e => e.timestamp <= filters.endDate!)
    }
    
    // Sort by timestamp (newest first)
    filteredEvents.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    
    // Apply pagination
    const offset = filters.offset || 0
    const limit = filters.limit || 100
    
    return filteredEvents.slice(offset, offset + limit)
  }

  // Analytics
  async getEventAnalytics(timeframe: 'hour' | 'day' | 'week' | 'month' = 'day'): Promise<{
    totalEvents: number
    eventsByType: Record<string, number>
    eventsBySource: Record<string, number>
    averageEventsPerTimeframe: number
    topEventTypes: Array<{type: string, count: number}>
  }> {
    const now = new Date()
    let startDate: Date
    
    switch (timeframe) {
      case 'hour':
        startDate = new Date(now.getTime() - 60 * 60 * 1000)
        break
      case 'day':
        startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000)
        break
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case 'month':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        break
    }
    
    const recentEvents = this.events.filter(e => e.timestamp >= startDate)
    
    const eventsByType: Record<string, number> = {}
    const eventsBySource: Record<string, number> = {}
    
    for (const event of recentEvents) {
      eventsByType[event.type] = (eventsByType[event.type] || 0) + 1
      eventsBySource[event.source] = (eventsBySource[event.source] || 0) + 1
    }
    
    const topEventTypes = Object.entries(eventsByType)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([type, count]) => ({ type, count }))
    
    const timeframes = {
      hour: 1,
      day: 24,
      week: 24 * 7,
      month: 24 * 30
    }
    
    return {
      totalEvents: recentEvents.length,
      eventsByType,
      eventsBySource,
      averageEventsPerTimeframe: recentEvents.length / timeframes[timeframe],
      topEventTypes
    }
  }

  // Integration with other systems
  async indexPUGEvents(pugCore: any): Promise<void> {
    // Subscribe to PUG changes and publish events
    const originalAddStickyData = pugCore.addStickyData.bind(pugCore)
    
    pugCore.addStickyData = async (data: any) => {
      const result = await originalAddStickyData(data)
      
      await this.publishPUGEvent({
        source: 'pug_core',
        userId: data.metadata?.userId,
        data: {
          nodeId: result.id,
          preferenceType: data.type,
          changeType: 'create',
          confidence: data.metadata?.confidence
        },
        metadata: {
          weight: data.weight,
          source: data.metadata?.source
        }
      })
      
      return result
    }
  }

  async indexFinancialEvents(financialConnectors: any): Promise<void> {
    // Subscribe to financial data changes
    const originalRefreshAllData = financialConnectors.refreshAllData.bind(financialConnectors)
    
    financialConnectors.refreshAllData = async () => {
      await originalRefreshAllData()
      
      await this.publishFinancialEvent({
        source: 'financial_connectors',
        data: {
          description: 'Financial data refreshed',
          oldValue: null,
          newValue: 'refreshed'
        },
        metadata: {
          accountsUpdated: true,
          transactionsUpdated: true,
          insightsUpdated: true
        }
      })
    }
  }

  // Private methods
  private setupSocketHandlers(): void {
    if (!this.io) return
    
    this.io.on('connection', (socket) => {
      console.log('Client connected to event stream:', socket.id)
      
      // Handle subscription requests
      socket.on('subscribe', (data) => {
        const { eventTypes, filters, userId } = data
        
        const subscriptionId = this.subscribe(
          eventTypes,
          (event) => {
            socket.emit('event', event)
          },
          filters,
          userId
        )
        
        socket.emit('subscribed', { subscriptionId })
      })
      
      // Handle unsubscription requests
      socket.on('unsubscribe', (data) => {
        const { subscriptionId } = data
        const success = this.unsubscribe(subscriptionId)
        socket.emit('unsubscribed', { subscriptionId, success })
      })
      
      // Handle event queries
      socket.on('get_events', async (data) => {
        try {
          const events = await this.getEvents(data.filters)
          socket.emit('events_result', { events })
        } catch (error) {
          socket.emit('error', { message: 'Failed to fetch events' })
        }
      })
      
      socket.on('disconnect', () => {
        console.log('Client disconnected from event stream:', socket.id)
      })
    })
  }

  private setupDefaultProcessors(): void {
    // Financial insight processor
    this.processors.push({
      name: 'financial_insight_processor',
      canProcess: (event) => event.type === 'transaction',
      process: async (event) => {
        if (event.type !== 'transaction') return null
        
        const financialEvent = event as FinancialEvent
        const amount = financialEvent.data.amount
        
        // Generate insight for large transactions
        if (amount && Math.abs(amount) > 1000) {
          return {
            id: `insight_${Date.now()}`,
            type: 'insight_generated',
            timestamp: new Date(),
            source: 'financial_processor',
            data: {
              description: `Large transaction detected: $${Math.abs(amount)}`,
              oldValue: null,
              newValue: 'large_transaction_alert'
            },
            metadata: {
              originalEventId: event.id,
              amount,
              category: financialEvent.data.category
            }
          } as FinancialEvent
        }
        
        return null
      }
    })
    
    // PUG learning processor
    this.processors.push({
      name: 'pug_learning_processor',
      canProcess: (event) => event.type === 'preference_update',
      process: async (event) => {
        if (event.type !== 'preference_update') return null
        
        const pugEvent = event as PUGEvent
        
        // Generate learning insight
        return {
          id: `learning_${Date.now()}`,
          type: 'insight_created',
          timestamp: new Date(),
          source: 'pug_processor',
          data: {
            nodeId: pugEvent.data.nodeId,
            preferenceType: pugEvent.data.preferenceType,
            changeType: 'update',
            confidence: 0.8
          },
          metadata: {
            originalEventId: event.id,
            learningType: 'preference_adaptation'
          }
        } as PUGEvent
      }
    })
  }

  private startFlushTimer(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer)
    }
    
    this.flushTimer = setInterval(async () => {
      if (this.eventBuffer.length > 0) {
        await this.flushEventBuffer()
      }
    }, this.config.flushInterval)
  }

  private async flushEventBuffer(): Promise<void> {
    if (this.eventBuffer.length === 0) return
    
    const eventsToProcess = [...this.eventBuffer]
    this.eventBuffer = []
    
    try {
      // In production, this would persist to a database or message queue
      console.log(`Flushing ${eventsToProcess.length} events to storage`)
      
      // Process any batch analytics here
      await this.processBatchAnalytics(eventsToProcess)
    } catch (error) {
      console.error('Failed to flush event buffer:', error)
      // Re-add events to buffer for retry
      this.eventBuffer.unshift(...eventsToProcess)
    }
  }

  private async processBatchAnalytics(events: LifeOSEvent[]): Promise<void> {
    // Generate batch analytics using Z-AI
    if (!this.zai || events.length === 0) return
    
    try {
      const eventSummary = events.map(e => `${e.type}: ${JSON.stringify(e.data)}`).join('\n')
      
      const prompt = `Analyze this batch of Life OS events and provide insights:
      
      Events:
      ${eventSummary}
      
      Provide:
      1. Key patterns or anomalies
      2. User behavior insights
      3. System performance observations
      4. Recommendations for optimization
      
      Keep the analysis concise and actionable.`

      const response = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an AI analyst for Life OS event data. Provide concise, actionable insights.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3
      })

      const insights = response.choices[0].message.content
      
      // Publish analytics event
      await this.publishSystemEvent({
        source: 'event_analytics',
        data: {
          action: 'batch_analytics_completed',
          status: 'completed',
          metrics: {
            eventCount: events.length,
            insightsGenerated: insights ? 1 : 0
          }
        },
        metadata: {
          insights,
          timeWindow: new Date().toISOString()
        }
      })
    } catch (error) {
      console.error('Failed to process batch analytics:', error)
    }
  }

  private async notifySubscribers(event: LifeOSEvent): Promise<void> {
    for (const subscription of this.subscriptions.values()) {
      if (!subscription.active) continue
      
      // Check if subscription matches event
      if (subscription.eventTypes.includes(event.type) || subscription.eventTypes.includes('*')) {
        // Apply filters if present
        if (subscription.filters && !this.matchesEventFilters(event, subscription.filters)) {
          continue
        }
        
        try {
          subscription.callback(event)
        } catch (error) {
          console.error('Subscription callback failed:', error)
        }
      }
    }
  }

  private matchesEventFilters(event: LifeOSEvent, filters: Record<string, any>): boolean {
    for (const [key, value] of Object.entries(filters)) {
      if (event[key as keyof LifeOSEvent] !== value) {
        return false
      }
    }
    return true
  }

  // Cleanup
  async shutdown(): Promise<void> {
    if (this.flushTimer) {
      clearInterval(this.flushTimer)
      this.flushTimer = null
    }
    
    await this.flushEventBuffer()
    
    if (this.io) {
      this.io.close()
    }
    
    this.isInitialized = false
    console.log('Event streaming engine shutdown complete')
  }
}

export const eventStreamingEngine = new EventStreamingEngine()