import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals'
import { eventStreamingEngine } from '@/lib/event-streaming'
import { Server as HTTPServer } from 'http'

// Mock Z-AI SDK
jest.mock('z-ai-web-dev-sdk', () => ({
  __esModule: true,
  default: class MockZAI {
    static async create() {
      return {
        chat: {
          completions: {
            create: async ({ messages }: any) => ({
              choices: [{
                message: {
                  content: 'Event analysis complete. Patterns detected in user behavior.'
                }
              }]
            })
          }
        }
      }
    }
  }
}))

// Mock Socket.IO
jest.mock('socket.io', () => ({
  Server: jest.fn().mockImplementation(() => ({
    on: jest.fn(),
    emit: jest.fn(),
    close: jest.fn()
  }))
}))

describe('Event Streaming Engine', () => {
  let mockServer: HTTPServer

  beforeEach(() => {
    jest.clearAllMocks()
    mockServer = new HTTPServer()
  })

  afterEach(async () => {
    await eventStreamingEngine.shutdown()
  })

  describe('Initialization', () => {
    it('should initialize without server', async () => {
      await expect(eventStreamingEngine.initialize()).resolves.not.toThrow()
    })

    it('should initialize with server', async () => {
      await expect(eventStreamingEngine.initialize(mockServer)).resolves.not.toThrow()
    })

    it('should handle multiple initialization calls', async () => {
      await eventStreamingEngine.initialize()
      await expect(eventStreamingEngine.initialize()).resolves.not.toThrow()
    })
  })

  describe('Event Publishing', () => {
    beforeEach(async () => {
      await eventStreamingEngine.initialize()
    })

    it('should publish financial event', async () => {
      const eventId = await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: {
          accountId: 'acc_1',
          amount: 100,
          category: 'test',
          description: 'Test transaction'
        }
      })

      expect(eventId).toBeDefined()
      expect(typeof eventId).toBe('string')
      expect(eventId).toMatch(/^event_\d+_[a-z0-9]+$/)
    })

    it('should publish PUG event', async () => {
      const eventId = await eventStreamingEngine.publishPUGEvent({
        source: 'test',
        data: {
          nodeId: 'node_1',
          preferenceType: 'test_preference',
          changeType: 'create',
          confidence: 0.9
        }
      })

      expect(eventId).toBeDefined()
      expect(typeof eventId).toBe('string')
    })

    it('should publish system event', async () => {
      const eventId = await eventStreamingEngine.publishSystemEvent({
        source: 'test',
        data: {
          action: 'test_action',
          status: 'completed',
          duration: 1000
        }
      })

      expect(eventId).toBeDefined()
      expect(typeof eventId).toBe('string')
    })

    it('should publish generic event', async () => {
      const eventId = await eventStreamingEngine.publishEvent({
        type: 'test_event',
        source: 'test',
        data: { test: 'data' }
      })

      expect(eventId).toBeDefined()
      expect(typeof eventId).toBe('string')
    })

    it('should add timestamp to events', async () => {
      const beforePublish = Date.now()
      const eventId = await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })
      const afterPublish = Date.now()

      const events = await eventStreamingEngine.getEvents()
      const publishedEvent = events.find(e => e.id === eventId)

      expect(publishedEvent).toBeDefined()
      expect(publishedEvent!.timestamp.getTime()).toBeGreaterThanOrEqual(beforePublish)
      expect(publishedEvent!.timestamp.getTime()).toBeLessThanOrEqual(afterPublish)
    })
  })

  describe('Event Subscription', () => {
    beforeEach(async () => {
      await eventStreamingEngine.initialize()
    })

    it('should subscribe to events', async () => {
      const callback = jest.fn()
      const subscriptionId = eventStreamingEngine.subscribe(
        ['financial_event'],
        callback
      )

      expect(subscriptionId).toBeDefined()
      expect(typeof subscriptionId).toBe('string')
    })

    it('should receive subscribed events', async () => {
      const callback = jest.fn()
      eventStreamingEngine.subscribe(['transaction'], callback)

      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100, category: 'test' }
      })

      // Wait a bit for async processing
      await new Promise(resolve => setTimeout(resolve, 100))

      expect(callback).toHaveBeenCalledTimes(1)
      expect(callback).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'transaction',
          source: 'test',
          data: expect.objectContaining({
            amount: 100,
            category: 'test'
          })
        })
      )
    })

    it('should apply event type filters', async () => {
      const callback = jest.fn()
      eventStreamingEngine.subscribe(['investment_change'], callback)

      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100, category: 'test' }
      })

      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { oldValue: 100, newValue: 150 }
      })

      await new Promise(resolve => setTimeout(resolve, 100))

      expect(callback).toHaveBeenCalledTimes(1)
      expect(callback).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'investment_change'
        })
      )
    })

    it('should apply metadata filters', async () => {
      const callback = jest.fn()
      eventStreamingEngine.subscribe(
        ['transaction'],
        callback,
        { source: 'filtered' }
      )

      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })

      await eventStreamingEngine.publishFinancialEvent({
        source: 'filtered',
        data: { amount: 200 }
      })

      await new Promise(resolve => setTimeout(resolve, 100))

      expect(callback).toHaveBeenCalledTimes(1)
      expect(callback).toHaveBeenCalledWith(
        expect.objectContaining({
          source: 'filtered'
        })
      )
    })

    it('should unsubscribe successfully', async () => {
      const callback = jest.fn()
      const subscriptionId = eventStreamingEngine.subscribe(['transaction'], callback)

      const unsubscribed = eventStreamingEngine.unsubscribe(subscriptionId)
      expect(unsubscribed).toBe(true)

      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })

      await new Promise(resolve => setTimeout(resolve, 100))

      expect(callback).not.toHaveBeenCalled()
    })

    it('should handle unsubscribe of non-existent subscription', async () => {
      const unsubscribed = eventStreamingEngine.unsubscribe('non-existent')
      expect(unsubscribed).toBe(false)
    })
  })

  describe('Event Querying', () => {
    beforeEach(async () => {
      await eventStreamingEngine.initialize()
    })

    it('should retrieve all events', async () => {
      // Publish test events
      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })
      await eventStreamingEngine.publishPUGEvent({
        source: 'test',
        data: { nodeId: 'node_1' }
      })

      const events = await eventStreamingEngine.getEvents()
      expect(events.length).toBeGreaterThanOrEqual(2)
    })

    it('should filter events by type', async () => {
      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })
      await eventStreamingEngine.publishPUGEvent({
        source: 'test',
        data: { nodeId: 'node_1' }
      })

      const financialEvents = await eventStreamingEngine.getEvents({
        eventTypes: ['transaction']
      })

      financialEvents.forEach(event => {
        expect(event.type).toBe('transaction')
      })
    })

    it('should filter events by source', async () => {
      await eventStreamingEngine.publishFinancialEvent({
        source: 'source_1',
        data: { amount: 100 }
      })
      await eventStreamingEngine.publishFinancialEvent({
        source: 'source_2',
        data: { amount: 200 }
      })

      const source1Events = await eventStreamingEngine.getEvents({
        source: 'source_1'
      })

      source1Events.forEach(event => {
        expect(event.source).toBe('source_1')
      })
    })

    it('should filter events by date range', async () => {
      const now = new Date()
      const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000)

      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })

      const recentEvents = await eventStreamingEngine.getEvents({
        startDate: oneHourAgo,
        endDate: now
      })

      recentEvents.forEach(event => {
        expect(event.timestamp.getTime()).toBeGreaterThanOrEqual(oneHourAgo.getTime())
        expect(event.timestamp.getTime()).toBeLessThanOrEqual(now.getTime())
      })
    })

    it('should apply pagination', async () => {
      // Publish multiple events
      for (let i = 0; i < 5; i++) {
        await eventStreamingEngine.publishFinancialEvent({
          source: 'test',
          data: { amount: i * 10 }
        })
      }

      const firstPage = await eventStreamingEngine.getEvents({
        limit: 2,
        offset: 0
      })

      const secondPage = await eventStreamingEngine.getEvents({
        limit: 2,
        offset: 2
      })

      expect(firstPage.length).toBe(2)
      expect(secondPage.length).toBe(2)
      expect(firstPage[0].id).not.toBe(secondPage[0].id)
    })
  })

  describe('Event Processing', () => {
    beforeEach(async () => {
      await eventStreamingEngine.initialize()
    })

    it('should process financial events', async () => {
      const eventId = await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: {
          amount: 1500,
          category: 'test',
          description: 'Large transaction'
        }
      })

      // Wait for processing
      await new Promise(resolve => setTimeout(resolve, 200))

      const events = await eventStreamingEngine.getEvents()
      const insightEvents = events.filter(e => e.type === 'insight_generated')

      expect(insightEvents.length).toBeGreaterThan(0)
      expect(insightEvents[0].data.description).toContain('Large transaction')
    })

    it('should process PUG events', async () => {
      await eventStreamingEngine.publishPUGEvent({
        source: 'test',
        data: {
          nodeId: 'node_1',
          preferenceType: 'test_preference',
          changeType: 'update'
        }
      })

      // Wait for processing
      await new Promise(resolve => setTimeout(resolve, 200))

      const events = await eventStreamingEngine.getEvents()
      const learningEvents = events.filter(e => e.type === 'insight_created')

      expect(learningEvents.length).toBeGreaterThan(0)
      expect(learningEvents[0].data.preferenceType).toBe('test_preference')
    })
  })

  describe('Analytics', () => {
    beforeEach(async () => {
      await eventStreamingEngine.initialize()
    })

    it('should generate event analytics', async () => {
      // Publish test events
      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })
      await eventStreamingEngine.publishPUGEvent({
        source: 'test',
        data: { nodeId: 'node_1' }
      })
      await eventStreamingEngine.publishSystemEvent({
        source: 'test',
        data: { action: 'test' }
      })

      const analytics = await eventStreamingEngine.getEventAnalytics()

      expect(analytics).toBeDefined()
      expect(analytics.totalEvents).toBeGreaterThan(0)
      expect(analytics.eventsByType).toBeDefined()
      expect(analytics.eventsBySource).toBeDefined()
      expect(analytics.averageEventsPerTimeframe).toBeGreaterThanOrEqual(0)
      expect(analytics.topEventTypes).toBeDefined()
      expect(Array.isArray(analytics.topEventTypes)).toBe(true)
    })

    it('should analyze different timeframes', async () => {
      const analytics = await eventStreamingEngine.getEventAnalytics('hour')
      expect(analytics).toBeDefined()

      const dailyAnalytics = await eventStreamingEngine.getEventAnalytics('day')
      expect(dailyAnalytics).toBeDefined()

      const weeklyAnalytics = await eventStreamingEngine.getEventAnalytics('week')
      expect(weeklyAnalytics).toBeDefined()

      const monthlyAnalytics = await eventStreamingEngine.getEventAnalytics('month')
      expect(monthlyAnalytics).toBeDefined()
    })

    it('should handle empty analytics', async () => {
      const analytics = await eventStreamingEngine.getEventAnalytics()
      expect(analytics.totalEvents).toBe(0)
      expect(Object.keys(analytics.eventsByType)).toHaveLength(0)
      expect(Object.keys(analytics.eventsBySource)).toHaveLength(0)
    })
  })

  describe('Integration with Other Systems', () => {
    beforeEach(async () => {
      await eventStreamingEngine.initialize()
    })

    it('should index PUG events', async () => {
      const mockPUGCore = {
        addStickyData: jest.fn().mockResolvedValue({ id: 'test_id' })
      }

      await eventStreamingEngine.indexPUGEvents(mockPUGCore)

      // Trigger PUG data addition
      await mockPUGCore.addStickyData({
        type: 'user_preference',
        label: 'test',
        data: { value: 'test' }
      })

      // Wait for event processing
      await new Promise(resolve => setTimeout(resolve, 100))

      const events = await eventStreamingEngine.getEvents({
        eventTypes: ['preference_update']
      })

      expect(events.length).toBeGreaterThan(0)
      expect(events[0].source).toBe('pug_core')
    })

    it('should index financial events', async () => {
      const mockFinancialConnectors = {
        refreshAllData: jest.fn().mockResolvedValue(undefined)
      }

      await eventStreamingEngine.indexFinancialEvents(mockFinancialConnectors)

      // Trigger financial data refresh
      await mockFinancialConnectors.refreshAllData()

      // Wait for event processing
      await new Promise(resolve => setTimeout(resolve, 100))

      const events = await eventStreamingEngine.getEvents({
        eventTypes: ['account_update']
      })

      expect(events.length).toBeGreaterThan(0)
      expect(events[0].source).toBe('financial_connectors')
    })
  })

  describe('Performance', () => {
    beforeEach(async () => {
      await eventStreamingEngine.initialize()
    })

    it('should handle high event volume efficiently', async () => {
      const startTime = Date.now()
      const promises = []

      // Publish 100 events
      for (let i = 0; i < 100; i++) {
        promises.push(eventStreamingEngine.publishFinancialEvent({
          source: 'test',
          data: { amount: i, category: 'test' }
        }))
      }

      await Promise.all(promises)
      const endTime = Date.now()

      // Should complete within reasonable time (5 seconds)
      expect(endTime - startTime).toBeLessThan(5000)

      const events = await eventStreamingEngine.getEvents()
      expect(events.length).toBeGreaterThanOrEqual(100)
    })

    it('should handle many subscriptions efficiently', async () => {
      const callbacks = Array.from({ length: 50 }, () => jest.fn())
      const subscriptionIds = []

      // Create 50 subscriptions
      for (const callback of callbacks) {
        const id = eventStreamingEngine.subscribe(['transaction'], callback)
        subscriptionIds.push(id)
      }

      await eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })

      // Wait for processing
      await new Promise(resolve => setTimeout(resolve, 200))

      // All callbacks should be called
      callbacks.forEach(callback => {
        expect(callback).toHaveBeenCalledTimes(1)
      })

      // Clean up
      subscriptionIds.forEach(id => eventStreamingEngine.unsubscribe(id))
    })

    it('should generate analytics efficiently', async () => {
      // Add many events
      for (let i = 0; i < 100; i++) {
        await eventStreamingEngine.publishFinancialEvent({
          source: 'test',
          data: { amount: i }
        })
      }

      const startTime = Date.now()
      const analytics = await eventStreamingEngine.getEventAnalytics()
      const endTime = Date.now()

      // Should complete within reasonable time (1 second)
      expect(endTime - startTime).toBeLessThan(1000)
      expect(analytics.totalEvents).toBeGreaterThanOrEqual(100)
    })
  })

  describe('Error Handling', () => {
    beforeEach(async () => {
      await eventStreamingEngine.initialize()
    })

    it('should handle subscription callback errors', async () => {
      const errorCallback = jest.fn().mockImplementation(() => {
        throw new Error('Callback error')
      })

      eventStreamingEngine.subscribe(['transaction'], errorCallback)

      // Should not throw when callback fails
      await expect(eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })).resolves.not.toThrow()

      await new Promise(resolve => setTimeout(resolve, 100))
      expect(errorCallback).toHaveBeenCalled()
    })

    it('should handle processor errors gracefully', async () => {
      // Mock a processor that fails
      const originalProcessors = (eventStreamingEngine as any).processors
      ;(eventStreamingEngine as any).processors = [
        {
          name: 'failing_processor',
          canProcess: () => true,
          process: jest.fn().mockRejectedValue(new Error('Processor failed'))
        }
      ]

      // Should not throw when processor fails
      await expect(eventStreamingEngine.publishFinancialEvent({
        source: 'test',
        data: { amount: 100 }
      })).resolves.not.toThrow()

      // Restore original processors
      ;(eventStreamingEngine as any).processors = originalProcessors
    })
  })

  describe('Shutdown', () => {
    it('should shutdown gracefully', async () => {
      await eventStreamingEngine.initialize()
      
      await expect(eventStreamingEngine.shutdown()).resolves.not.toThrow()
    })

    it('should handle multiple shutdowns', async () => {
      await eventStreamingEngine.initialize()
      
      await eventStreamingEngine.shutdown()
      await expect(eventStreamingEngine.shutdown()).resolves.not.toThrow()
    })
  })
})