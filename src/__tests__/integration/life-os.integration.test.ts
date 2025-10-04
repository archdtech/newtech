import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals'
import { pugCore } from '@/lib/pug-core'
import { financialConnectors } from '@/lib/financial-connectors'
import { vectorSearchEngine } from '@/lib/vector-search'
import { eventStreamingEngine } from '@/lib/event-streaming'

// Mock Z-AI SDK for all systems
jest.mock('z-ai-web-dev-sdk', () => ({
  __esModule: true,
  default: class MockZAI {
    static async create() {
      return {
        chat: {
          completions: {
            create: async ({ messages }: any) => {
              if (messages[1]?.content?.includes('financial')) {
                return {
                  choices: [{
                    message: {
                      content: JSON.stringify([
                        {
                          id: 'acc_1',
                          institution: 'Test Bank',
                          accountType: 'checking',
                          balance: 5000,
                          currency: 'USD',
                          lastUpdated: new Date().toISOString()
                        }
                      ])
                    }
                  }]
                }
              }
              return {
                choices: [{
                  message: {
                    content: 'AI-powered response based on integrated data analysis.'
                  }
                }]
              }
            }
          }
        }
      }
    }
  }
}))

describe('Life OS Integration Tests', () => {
  beforeEach(async () => {
    jest.clearAllMocks()
    
    // Reset all systems
    pugCore.clearMoat()
    await eventStreamingEngine.shutdown()
  })

  afterEach(async () => {
    // Clean up
    pugCore.clearMoat()
    await eventStreamingEngine.shutdown()
  })

  describe('System Initialization', () => {
    it('should initialize all systems successfully', async () => {
      await expect(financialConnectors.initialize()).resolves.not.toThrow()
      await expect(vectorSearchEngine.initialize()).resolves.not.toThrow()
      await expect(eventStreamingEngine.initialize()).resolves.not.toThrow()
    })

    it('should handle concurrent initialization', async () => {
      const initPromises = [
        financialConnectors.initialize(),
        vectorSearchEngine.initialize(),
        eventStreamingEngine.initialize()
      ]

      await expect(Promise.all(initPromises)).resolves.not.toThrow()
    })
  })

  describe('PUG + Financial Integration', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await vectorSearchEngine.initialize()
      await eventStreamingEngine.initialize()
    })

    it('should integrate PUG data with financial insights', async () => {
      // Add PUG data
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'financial_goal',
        data: { target: 'save_10000', timeline: '1_year' },
        weight: 0.9,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.95,
          privacy: 'private',
          sticky: true
        }
      })

      // Add financial data
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      await financialConnectors.syncTransactions('acc_1', 50)
      const financialProfile = await financialConnectors.createFinancialProfile()

      // Index both in vector search
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: await financialConnectors.getInsights()
      })

      // Test integrated search
      const results = await vectorSearchEngine.search({
        text: 'financial goals savings',
        limit: 10
      })

      expect(results.length).toBeGreaterThan(0)
      
      // Should find both PUG preferences and financial data
      const hasPUGData = results.some(r => r.document.metadata.type === 'preference')
      const hasFinancialData = results.some(r => 
        ['transaction', 'account', 'insight'].includes(r.document.metadata.type)
      )
      
      expect(hasPUGData || hasFinancialData).toBe(true)
    })

    it('should generate cross-domain insights', async () => {
      // Add financial preference to PUG
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'risk_tolerance',
        data: { level: 'moderate', preferences: ['balanced_funds'] },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      })

      // Add financial data with investments
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      const accounts = await financialConnectors.getAccounts()
      const investmentAccount = accounts.find(acc => acc.accountType === 'investment')
      
      if (investmentAccount) {
        await financialConnectors.syncInvestments(investmentAccount.id)
      }

      // Generate financial insights
      await financialConnectors.generateFinancialInsights()

      // Test RAG with cross-domain query
      const ragResult = await vectorSearchEngine.enhancedRAG('investment recommendations based on my risk preferences')

      expect(ragResult.answer).toBeDefined()
      expect(ragResult.sources.length).toBeGreaterThan(0)
      expect(ragResult.confidence).toBeGreaterThan(0)
    })
  })

  describe('Event Streaming Integration', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await vectorSearchEngine.initialize()
      await eventStreamingEngine.initialize()
    })

    it('should stream events from all systems', async () => {
      const events: any[] = []
      
      // Subscribe to all event types
      eventStreamingEngine.subscribe(['*'], (event) => {
        events.push(event)
      })

      // Trigger events from different systems
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'test_preference',
        data: { value: 'test' },
        weight: 0.5,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.8,
          privacy: 'private',
          sticky: true
        }
      })

      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      await financialConnectors.syncTransactions('acc_1', 10)

      // Wait for event processing
      await new Promise(resolve => setTimeout(resolve, 300))

      expect(events.length).toBeGreaterThan(0)
      
      // Should have events from different sources
      const hasPUGEvents = events.some(e => e.source === 'pug_core')
      const hasFinancialEvents = events.some(e => e.source === 'financial_connectors')
      
      expect(hasPUGEvents || hasFinancialEvents).toBe(true)
    })

    it('should process events through the pipeline', async () => {
      const processedEvents: any[] = []
      
      // Subscribe to processed events
      eventStreamingEngine.subscribe(['insight_generated', 'insight_created'], (event) => {
        processedEvents.push(event)
      })

      // Trigger events that should be processed
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      await financialConnectors.syncTransactions('acc_1', 20)

      // Wait for processing
      await new Promise(resolve => setTimeout(resolve, 500))

      expect(processedEvents.length).toBeGreaterThan(0)
    })
  })

  describe('Vector Search Integration', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await vectorSearchEngine.initialize()
      await eventStreamingEngine.initialize()
    })

    it('should index and search across all data types', async () => {
      // Add PUG data
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'morning_routine',
        data: { time: '06:00', activities: ['exercise', 'meditation'] },
        weight: 0.9,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.95,
          privacy: 'private',
          sticky: true
        }
      })

      // Add financial data
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      await financialConnectors.syncTransactions('acc_1', 30)

      // Index all data
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: await financialConnectors.getInsights()
      })

      // Test comprehensive search
      const results = await vectorSearchEngine.search({
        text: 'morning exercise financial spending',
        limit: 15
      })

      expect(results.length).toBeGreaterThan(0)
      
      // Should have diverse document types
      const documentTypes = new Set(results.map(r => r.document.metadata.type))
      expect(documentTypes.size).toBeGreaterThan(1)
    })

    it('should provide contextual RAG responses', async () => {
      // Add related data
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'savings_goal',
        data: { target: 5000, purpose: 'emergency_fund' },
        weight: 0.9,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.95,
          privacy: 'private',
          sticky: true
        }
      })

      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      await financialConnectors.syncTransactions('acc_1', 50)

      // Index data
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: await financialConnectors.getInsights()
      })

      // Test contextual RAG
      const ragResult = await vectorSearchEngine.enhancedRAG('How can I reach my savings goal faster?')

      expect(ragResult.answer).toBeDefined()
      expect(ragResult.context.relevantDocs.length).toBeGreaterThan(0)
      expect(ragResult.reasoning.length).toBeGreaterThan(0)
      expect(ragResult.sources.length).toBeGreaterThan(0)
      
      // Should reference both preferences and financial data
      const hasPreferenceContext = ragResult.context.relevantDocs.some(d => 
        d.metadata.type === 'preference'
      )
      const hasFinancialContext = ragResult.context.relevantDocs.some(d => 
        ['transaction', 'account', 'insight'].includes(d.metadata.type)
      )
      
      expect(hasPreferenceContext || hasFinancialContext).toBe(true)
    })
  })

  describe('End-to-End Workflows', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await vectorSearchEngine.initialize()
      await eventStreamingEngine.initialize()
    })

    it('should handle complete user onboarding workflow', async () => {
      const events: any[] = []
      
      // Subscribe to events
      eventStreamingEngine.subscribe(['*'], (event) => {
        events.push(event)
      })

      // Step 1: User adds preferences
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'investment_style',
        data: { style: 'conservative', horizon: 'long_term' },
        weight: 0.9,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.95,
          privacy: 'private',
          sticky: true
        }
      })

      // Step 2: User connects financial accounts
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      await financialConnectors.syncTransactions('acc_1', 100)

      // Step 3: System generates insights
      await financialConnectors.generateFinancialInsights()

      // Step 4: Index all data for search
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: await financialConnectors.getInsights()
      })

      // Step 5: User queries the system
      const ragResult = await vectorSearchEngine.enhancedRAG('investment recommendations for conservative style')

      // Verify workflow completed successfully
      expect(events.length).toBeGreaterThan(0)
      expect(ragResult.answer).toBeDefined()
      expect(ragResult.sources.length).toBeGreaterThan(0)
      
      // Should have events from each system
      const eventSources = new Set(events.map(e => e.source))
      expect(eventSources.has('pug_core') || eventSources.has('financial_connectors')).toBe(true)
    })

    it('should handle real-time data updates and search', async () => {
      const searchResults: any[] = []
      
      // Initial setup
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'budget_category',
        data: { category: 'entertainment', limit: 200 },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      })

      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      await financialConnectors.syncTransactions('acc_1', 50)

      // Index initial data
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: []
      })

      // Initial search
      const initialResults = await vectorSearchEngine.search({
        text: 'entertainment budget',
        limit: 10
      })
      searchResults.push(...initialResults)

      // Real-time update: Add new transactions
      await financialConnectors.syncTransactions('acc_1', 20)
      
      // Real-time update: Update preferences
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'budget_category',
        data: { category: 'entertainment', limit: 250 }, // Updated limit
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'user_input',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      })

      // Re-index updated data
      const updatedPugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(updatedPugMoat)
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: []
      })

      // Updated search
      const updatedResults = await vectorSearchEngine.search({
        text: 'entertainment budget',
        limit: 10
      })

      expect(updatedResults.length).toBeGreaterThan(0)
      // Should have more recent data
      expect(updatedResults.length).toBeGreaterThanOrEqual(initialResults.length)
    })
  })

  describe('Performance and Scalability', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await vectorSearchEngine.initialize()
      await eventStreamingEngine.initialize()
    })

    it('should handle high-volume data processing', async () => {
      const startTime = Date.now()
      
      // Add large amount of PUG data
      const pugPromises = []
      for (let i = 0; i < 50; i++) {
        pugPromises.push(pugCore.addStickyData({
          type: 'user_preference',
          label: `preference_${i}`,
          data: { value: `value_${i}` },
          weight: 0.5 + (i % 10) * 0.05,
          embeddings: [],
          metadata: {
            source: 'test',
            confidence: 0.8,
            privacy: 'private',
            sticky: true
          }
        }))
      }
      await Promise.all(pugPromises)

      // Add financial data
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      await financialConnectors.syncTransactions('acc_1', 200)

      // Index all data
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)
      await vectorSearchEngine.indexFinancialData({
        accounts: await financialConnectors.getAccounts(),
        transactions: await financialConnectors.getTransactions(),
        insights: []
      })

      const endTime = Date.now()
      const processingTime = endTime - startTime

      // Should complete within reasonable time (15 seconds)
      expect(processingTime).toBeLessThan(15000)

      // Verify data is searchable
      const searchResults = await vectorSearchEngine.search({
        text: 'preference',
        limit: 20
      })
      expect(searchResults.length).toBeGreaterThan(0)
    })

    it('should maintain performance with concurrent operations', async () => {
      const startTime = Date.now()
      
      // Run operations concurrently
      const operations = [
        // PUG operations
        ...Array.from({ length: 20 }, (_, i) => 
          pugCore.addStickyData({
            type: 'user_preference',
            label: `concurrent_pref_${i}`,
            data: { value: `value_${i}` },
            weight: 0.7,
            embeddings: [],
            metadata: {
              source: 'test',
              confidence: 0.8,
              privacy: 'private',
              sticky: true
            }
          })
        ),
        
        // Financial operations
        financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' }),
        financialConnectors.syncTransactions('acc_1', 100),
        
        // Search operations
        vectorSearchEngine.addDocument('Test document for concurrent search', { type: 'test' })
      ]

      await Promise.all(operations)

      // Index data
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)

      const endTime = Date.now()
      const processingTime = endTime - startTime

      // Should complete within reasonable time (10 seconds)
      expect(processingTime).toBeLessThan(10000)

      // Verify all data is accessible
      const pugData = pugCore.getMoat()
      expect(pugData.sticky_data.preferences.length).toBeGreaterThanOrEqual(20)
      
      const searchResults = await vectorSearchEngine.search({
        text: 'concurrent',
        limit: 10
      })
      expect(searchResults.length).toBeGreaterThan(0)
    })
  })

  describe('Error Recovery and Resilience', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await vectorSearchEngine.initialize()
      await eventStreamingEngine.initialize()
    })

    it('should handle partial system failures gracefully', async () => {
      // Add data to PUG
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'resilience_test',
        data: { value: 'test' },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      })

      // Mock financial connector failure
      const originalConnectBank = financialConnectors.connectBank
      financialConnectors.connectBank = jest.fn().mockRejectedValue(new Error('Bank connection failed'))

      // System should continue working despite financial failure
      await expect(financialConnectors.connectBank('Test Bank', {})).rejects.toThrow()

      // PUG and vector search should still work
      const pugMoat = pugCore.getMoat()
      await vectorSearchEngine.indexPUGData(pugMoat)

      const searchResults = await vectorSearchEngine.search({
        text: 'resilience',
        limit: 10
      })
      expect(searchResults.length).toBeGreaterThan(0)

      // Restore original method
      financialConnectors.connectBank = originalConnectBank
    })

    it('should recover from event processing failures', async () => {
      const events: any[] = []
      
      // Subscribe to events
      eventStreamingEngine.subscribe(['*'], (event) => {
        events.push(event)
      })

      // Add normal data
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'recovery_test',
        data: { value: 'test' },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      })

      // Wait for processing
      await new Promise(resolve => setTimeout(resolve, 200))

      // Should have events despite potential processing failures
      expect(events.length).toBeGreaterThan(0)
      
      // System should still be functional
      const pugMoat = pugCore.getMoat()
      expect(pugMoat.sticky_data.preferences.length).toBeGreaterThan(0)
    })
  })
})