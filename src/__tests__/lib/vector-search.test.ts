import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals'
import { vectorSearchEngine } from '@/lib/vector-search'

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
                  content: 'Based on the context, here is a comprehensive answer to your query.'
                }
              }]
            })
          }
        }
      }
    }
  }
}))

describe('Vector Search Engine', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterEach(() => {
    // Clean up test data
  })

  describe('Initialization', () => {
    it('should initialize successfully', async () => {
      await expect(vectorSearchEngine.initialize()).resolves.not.toThrow()
    })

    it('should handle multiple initialization calls', async () => {
      await vectorSearchEngine.initialize()
      await expect(vectorSearchEngine.initialize()).resolves.not.toThrow()
    })
  })

  describe('Document Management', () => {
    beforeEach(async () => {
      await vectorSearchEngine.initialize()
    })

    it('should add document successfully', async () => {
      const content = 'Test document content'
      const metadata = { type: 'test', category: 'sample' }
      
      const document = await vectorSearchEngine.addDocument(content, metadata)
      
      expect(document).toBeDefined()
      expect(document.id).toBeDefined()
      expect(document.content).toBe(content)
      expect(document.metadata).toEqual(metadata)
      expect(document.embedding).toBeDefined()
      expect(Array.isArray(document.embedding)).toBe(true)
      expect(document.createdAt).toBeInstanceOf(Date)
    })

    it('should add multiple documents', async () => {
      const documents = [
        { content: 'First document', metadata: { type: 'test' } },
        { content: 'Second document', metadata: { type: 'test' } },
        { content: 'Third document', metadata: { type: 'sample' } }
      ]
      
      const results = await vectorSearchEngine.addDocuments(documents)
      
      expect(results).toHaveLength(3)
      results.forEach(doc => {
        expect(doc.id).toBeDefined()
        expect(doc.embedding).toBeDefined()
      })
    })

    it('should update document successfully', async () => {
      const originalContent = 'Original content'
      const updatedContent = 'Updated content'
      const metadata = { type: 'test' }
      
      const document = await vectorSearchEngine.addDocument(originalContent, metadata)
      const updatedDocument = await vectorSearchEngine.updateDocument(document.id, updatedContent, { ...metadata, updated: true })
      
      expect(updatedDocument.id).toBe(document.id)
      expect(updatedDocument.content).toBe(updatedContent)
      expect(updatedDocument.metadata.updated).toBe(true)
      expect(updatedDocument.updatedAt).not.toEqual(document.updatedAt)
    })

    it('should handle update of non-existent document', async () => {
      await expect(vectorSearchEngine.updateDocument('non-existent', 'content', {})).rejects.toThrow()
    })

    it('should delete document successfully', async () => {
      const document = await vectorSearchEngine.addDocument('Test content', { type: 'test' })
      const deleted = await vectorSearchEngine.deleteDocument(document.id)
      
      expect(deleted).toBe(true)
    })

    it('should handle deletion of non-existent document', async () => {
      const deleted = await vectorSearchEngine.deleteDocument('non-existent')
      expect(deleted).toBe(false)
    })
  })

  describe('Search Functionality', () => {
    beforeEach(async () => {
      await vectorSearchEngine.initialize()
      
      // Add test documents
      await vectorSearchEngine.addDocuments([
        { content: 'Financial planning and budgeting strategies', metadata: { type: 'financial' } },
        { content: 'Investment portfolio diversification tips', metadata: { type: 'investment' } },
        { content: 'Personal productivity and time management', metadata: { type: 'productivity' } },
        { content: 'Retirement savings and early planning', metadata: { type: 'retirement' } }
      ])
    })

    it('should search documents successfully', async () => {
      const results = await vectorSearchEngine.search({
        text: 'financial planning',
        limit: 5
      })
      
      expect(results).toBeDefined()
      expect(Array.isArray(results)).toBe(true)
      expect(results.length).toBeGreaterThan(0)
      expect(results[0]).toHaveProperty('document')
      expect(results[0]).toHaveProperty('score')
      expect(results[0]).toHaveProperty('relevance')
      expect(results[0].score).toBeGreaterThanOrEqual(0)
      expect(results[0].score).toBeLessThanOrEqual(1)
    })

    it('should apply search filters', async () => {
      const results = await vectorSearchEngine.search({
        text: 'planning',
        filters: { type: 'financial' },
        limit: 10
      })
      
      results.forEach(result => {
        expect(result.document.metadata.type).toBe('financial')
      })
    })

    it('should respect search limit', async () => {
      const results = await vectorSearchEngine.search({
        text: 'planning',
        limit: 2
      })
      
      expect(results.length).toBeLessThanOrEqual(2)
    })

    it('should apply similarity threshold', async () => {
      const results = await vectorSearchEngine.search({
        text: 'completely unrelated query',
        threshold: 0.9,
        limit: 10
      })
      
      // High threshold should return few or no results
      expect(results.length).toBeLessThanOrEqual(1)
    })

    it('should return empty results for no matches', async () => {
      const results = await vectorSearchEngine.search({
        text: 'xyz123nonexistent',
        threshold: 0.9,
        limit: 10
      })
      
      expect(results).toHaveLength(0)
    })
  })

  describe('Enhanced RAG', () => {
    beforeEach(async () => {
      await vectorSearchEngine.initialize()
      
      // Add test documents with context
      await vectorSearchEngine.addDocuments([
        { content: 'User prefers morning workout routines at 6 AM', metadata: { type: 'preference' } },
        { content: 'Monthly spending on groceries averages $500', metadata: { type: 'financial' } },
        { content: 'Investment portfolio shows 15% annual growth', metadata: { type: 'investment' } }
      ])
    })

    it('should generate enhanced RAG response', async () => {
      const result = await vectorSearchEngine.enhancedRAG('What are my financial habits?')
      
      expect(result).toBeDefined()
      expect(result.answer).toBeDefined()
      expect(result.context).toBeDefined()
      expect(result.reasoning).toBeDefined()
      expect(result.confidence).toBeDefined()
      expect(result.sources).toBeDefined()
      
      expect(typeof result.answer).toBe('string')
      expect(Array.isArray(result.reasoning)).toBe(true)
      expect(result.confidence).toBeGreaterThanOrEqual(0)
      expect(result.confidence).toBeLessThanOrEqual(1)
      expect(Array.isArray(result.sources)).toBe(true)
    })

    it('should include relevant sources in RAG response', async () => {
      const result = await vectorSearchEngine.enhancedRAG('financial information')
      
      expect(result.sources.length).toBeGreaterThan(0)
      result.sources.forEach(source => {
        expect(source).toHaveProperty('id')
        expect(source).toHaveProperty('content')
        expect(source).toHaveProperty('relevance')
      })
    })

    it('should provide reasoning steps', async () => {
      const result = await vectorSearchEngine.enhancedRAG('user preferences')
      
      expect(result.reasoning.length).toBeGreaterThan(0)
      result.reasoning.forEach(step => {
        expect(typeof step).toBe('string')
        expect(step.length).toBeGreaterThan(0)
      })
    })

    it('should handle context documents', async () => {
      const contextDoc = await vectorSearchEngine.addDocument('Additional context information', { type: 'context' })
      
      const result = await vectorSearchEngine.enhancedRAG('query', [contextDoc])
      
      expect(result.context.relevantDocs).toContain(contextDoc)
    })
  })

  describe('PUG Data Integration', () => {
    beforeEach(async () => {
      await vectorSearchEngine.initialize()
    })

    it('should index PUG data successfully', async () => {
      const pugData = {
        sticky_data: {
          preferences: [
            {
              id: 'pref_1',
              label: 'morning_routine',
              data: { time: '06:00' },
              weight: 0.9,
              metadata: { source: 'user_input', confidence: 0.95 }
            }
          ],
          patterns: [
            {
              id: 'pattern_1',
              label: 'deep_work',
              data: { duration: 120 },
              weight: 0.8,
              metadata: { source: 'inferred', confidence: 0.8 }
            }
          ],
          contexts: []
        }
      }
      
      await expect(vectorSearchEngine.indexPUGData(pugData)).resolves.not.toThrow()
      
      const stats = vectorSearchEngine.getStats()
      expect(stats.totalDocuments).toBeGreaterThan(0)
      expect(stats.documentsByType.preference).toBeGreaterThan(0)
      expect(stats.documentsByType.pattern).toBeGreaterThan(0)
    })

    it('should handle empty PUG data', async () => {
      const emptyPugData = {
        sticky_data: {
          preferences: [],
          patterns: [],
          contexts: []
        }
      }
      
      await expect(vectorSearchEngine.indexPUGData(emptyPugData)).resolves.not.toThrow()
    })
  })

  describe('Financial Data Integration', () => {
    beforeEach(async () => {
      await vectorSearchEngine.initialize()
    })

    it('should index financial data successfully', async () => {
      const financialData = {
        accounts: [
          {
            id: 'acc_1',
            institution: 'Test Bank',
            accountType: 'checking',
            balance: 5000
          }
        ],
        transactions: [
          {
            id: 'txn_1',
            amount: 100,
            description: 'Grocery shopping',
            category: 'food',
            date: new Date()
          }
        ],
        insights: [
          {
            id: 'insight_1',
            type: 'spending_pattern',
            title: 'High grocery spending',
            confidence: 0.8
          }
        ]
      }
      
      await expect(vectorSearchEngine.indexFinancialData(financialData)).resolves.not.toThrow()
      
      const stats = vectorSearchEngine.getStats()
      expect(stats.totalDocuments).toBeGreaterThan(0)
      expect(stats.documentsByType.account).toBeGreaterThan(0)
      expect(stats.documentsByType.transaction).toBeGreaterThan(0)
      expect(stats.documentsByType.insight).toBeGreaterThan(0)
    })

    it('should handle empty financial data', async () => {
      const emptyFinancialData = {
        accounts: [],
        transactions: [],
        insights: []
      }
      
      await expect(vectorSearchEngine.indexFinancialData(emptyFinancialData)).resolves.not.toThrow()
    })
  })

  describe('Analytics and Monitoring', () => {
    beforeEach(async () => {
      await vectorSearchEngine.initialize()
      
      // Add test documents
      await vectorSearchEngine.addDocuments([
        { content: 'Document 1', metadata: { type: 'test' } },
        { content: 'Document 2', metadata: { type: 'sample' } },
        { content: 'Document 3', metadata: { type: 'test' } }
      ])
    })

    it('should provide accurate statistics', async () => {
      const stats = vectorSearchEngine.getStats()
      
      expect(stats).toBeDefined()
      expect(stats.totalDocuments).toBe(3)
      expect(stats.documentsByType.test).toBe(2)
      expect(stats.documentsByType.sample).toBe(1)
      expect(stats.averageDocumentLength).toBeGreaterThan(0)
      expect(stats.oldestDocument).toBeInstanceOf(Date)
      expect(stats.newestDocument).toBeInstanceOf(Date)
    })

    it('should handle empty statistics', async () => {
      // Clear all documents
      const stats = vectorSearchEngine.getStats()
      const documents = await vectorSearchEngine.search({ text: 'test', limit: 100 })
      
      for (const result of documents) {
        await vectorSearchEngine.deleteDocument(result.document.id)
      }
      
      const emptyStats = vectorSearchEngine.getStats()
      expect(emptyStats.totalDocuments).toBe(0)
      expect(emptyStats.averageDocumentLength).toBe(0)
    })
  })

  describe('Error Handling', () => {
    beforeEach(async () => {
      await vectorSearchEngine.initialize()
    })

    it('should handle search errors gracefully', async () => {
      // Mock embedding generation failure
      const originalGenerateEmbedding = (vectorSearchEngine as any).generateEmbedding
      ;(vectorSearchEngine as any).generateEmbedding = jest.fn().mockRejectedValue(new Error('Embedding failed'))
      
      await expect(vectorSearchEngine.search({ text: 'test' })).rejects.toThrow()
      
      // Restore original method
      ;(vectorSearchEngine as any).generateEmbedding = originalGenerateEmbedding
    })

    it('should handle RAG errors gracefully', async () => {
      // Mock search failure
      const originalSearch = vectorSearchEngine.search
      vectorSearchEngine.search = jest.fn().mockRejectedValue(new Error('Search failed'))
      
      await expect(vectorSearchEngine.enhancedRAG('test query')).rejects.toThrow()
      
      // Restore original method
      vectorSearchEngine.search = originalSearch
    })
  })

  describe('Performance', () => {
    beforeEach(async () => {
      await vectorSearchEngine.initialize()
    })

    it('should handle large document sets efficiently', async () => {
      const documents = Array.from({ length: 100 }, (_, i) => ({
        content: `Document ${i} content for testing performance`,
        metadata: { type: 'test', index: i }
      }))
      
      const startTime = Date.now()
      await vectorSearchEngine.addDocuments(documents)
      const endTime = Date.now()
      
      // Should complete within reasonable time (10 seconds)
      expect(endTime - startTime).toBeLessThan(10000)
      
      const stats = vectorSearchEngine.getStats()
      expect(stats.totalDocuments).toBe(100)
    })

    it('should perform search efficiently', async () => {
      // Add documents
      await vectorSearchEngine.addDocuments(
        Array.from({ length: 50 }, (_, i) => ({
          content: `Test document ${i} with various content for search testing`,
          metadata: { type: 'test' }
        }))
      )
      
      const startTime = Date.now()
      const results = await vectorSearchEngine.search({
        text: 'test document',
        limit: 10
      })
      const endTime = Date.now()
      
      // Should complete within reasonable time (2 seconds)
      expect(endTime - startTime).toBeLessThan(2000)
      expect(results.length).toBeGreaterThan(0)
    })

    it('should perform RAG efficiently', async () => {
      // Add documents
      await vectorSearchEngine.addDocuments([
        { content: 'Financial planning helps achieve long term goals', metadata: { type: 'financial' } },
        { content: 'Investment diversification reduces portfolio risk', metadata: { type: 'investment' } },
        { content: 'Regular savings build wealth over time', metadata: { type: 'savings' } }
      ])
      
      const startTime = Date.now()
      const result = await vectorSearchEngine.enhancedRAG('How can I improve my financial situation?')
      const endTime = Date.now()
      
      // Should complete within reasonable time (5 seconds)
      expect(endTime - startTime).toBeLessThan(5000)
      expect(result.answer).toBeDefined()
      expect(result.answer.length).toBeGreaterThan(0)
    })
  })
})