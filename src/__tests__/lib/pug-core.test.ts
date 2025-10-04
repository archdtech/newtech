import { describe, it, expect, beforeEach, afterEach } from '@jest/globals'
import { pugCore } from '@/lib/pug-core'

describe('PUG Core System', () => {
  beforeEach(() => {
    // Reset PUG state before each test
    pugCore.clearMoat()
  })

  afterEach(() => {
    // Clean up after each test
    pugCore.clearMoat()
  })

  describe('Sticky Data Management', () => {
    it('should add sticky data with correct structure', async () => {
      const testData = {
        type: 'user_preference',
        label: 'test_preference',
        data: { value: 'test_value' },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      }

      const result = await pugCore.addStickyData(testData)

      expect(result).toBeDefined()
      expect(result.id).toBeDefined()
      expect(result.type).toBe(testData.type)
      expect(result.label).toBe(testData.label)
      expect(result.weight).toBe(testData.weight)
      expect(result.createdAt).toBeInstanceOf(Date)
    })

    it('should retrieve sticky data correctly', async () => {
      const testData = {
        type: 'user_preference',
        label: 'test_preference',
        data: { value: 'test_value' },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      }

      await pugCore.addStickyData(testData)
      const moat = pugCore.getMoat()

      expect(moat.sticky_data.preferences).toHaveLength(1)
      expect(moat.sticky_data.preferences[0].label).toBe(testData.label)
      expect(moat.sticky_data.preferences[0].data.value).toBe('test_value')
    })

    it('should handle multiple data types correctly', async () => {
      const preferenceData = {
        type: 'user_preference' as const,
        label: 'pref_1',
        data: { value: 'pref_value' },
        weight: 0.9,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      }

      const patternData = {
        type: 'behavior_pattern' as const,
        label: 'pattern_1',
        data: { frequency: 'daily' },
        weight: 0.7,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.8,
          privacy: 'private',
          sticky: true
        }
      }

      await pugCore.addStickyData(preferenceData)
      await pugCore.addStickyData(patternData)

      const moat = pugCore.getMoat()
      expect(moat.sticky_data.preferences).toHaveLength(1)
      expect(moat.sticky_data.patterns).toHaveLength(1)
      expect(moat.sticky_data.contexts).toHaveLength(0)
    })

    it('should validate weight bounds', async () => {
      const testData = {
        type: 'user_preference',
        label: 'test_preference',
        data: { value: 'test_value' },
        weight: 1.5, // Invalid weight > 1.0
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      }

      await expect(pugCore.addStickyData(testData)).rejects.toThrow()
    })
  })

  describe('Learning System', () => {
    it('should learn from positive interactions', async () => {
      // Add some initial data
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'test_preference',
        data: { value: 'initial' },
        weight: 0.5,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.5,
          privacy: 'private',
          sticky: true
        }
      })

      // Learn from positive interaction
      await pugCore.learnFromInteraction({
        action: 'used_feature',
        context: 'test_preference',
        outcome: 'positive'
      })

      const insights = await pugCore.getPersonalizationInsights()
      expect(insights.engagement_score).toBeGreaterThan(0)
    })

    it('should adjust weights based on interactions', async () => {
      const testData = {
        type: 'user_preference',
        label: 'test_preference',
        data: { value: 'test_value' },
        weight: 0.5,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.5,
          privacy: 'private',
          sticky: true
        }
      }

      const result = await pugCore.addStickyData(testData)
      const initialWeight = result.weight

      // Learn from positive interaction
      await pugCore.learnFromInteraction({
        action: 'used_feature',
        context: 'test_preference',
        outcome: 'positive'
      })

      const moat = pugCore.getMoat()
      const updatedPreference = moat.sticky_data.preferences.find(p => p.id === result.id)
      expect(updatedPreference?.weight).toBeGreaterThan(initialWeight)
    })
  })

  describe('Personalization Insights', () => {
    it('should generate personalization insights', async () => {
      // Add test data
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'morning_routine',
        data: { time: '06:00' },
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
        label: 'deep_work',
        data: { duration: 120 },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'inferred',
          confidence: 0.8,
          privacy: 'private',
          sticky: true
        }
      })

      const insights = await pugCore.getPersonalizationInsights()

      expect(insights).toBeDefined()
      expect(insights.engagement_score).toBeGreaterThanOrEqual(0)
      expect(insights.engagement_score).toBeLessThanOrEqual(100)
      expect(insights.top_preferences).toBeDefined()
      expect(insights.top_preferences.length).toBeGreaterThan(0)
    })

    it('should return empty insights for no data', async () => {
      const insights = await pugCore.getPersonalizationInsights()

      expect(insights.engagement_score).toBe(0)
      expect(insights.top_preferences).toHaveLength(0)
    })
  })

  describe('Moat Export/Import', () => {
    it('should export moat data correctly', async () => {
      // Add test data
      await pugCore.addStickyData({
        type: 'user_preference',
        label: 'test_preference',
        data: { value: 'test_value' },
        weight: 0.8,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      })

      const exportedData = pugCore.exportMoat()

      expect(exportedData).toBeDefined()
      expect(typeof exportedData).toBe('string')
      
      const parsedData = JSON.parse(exportedData)
      expect(parsedData.sticky_data).toBeDefined()
      expect(parsedData.sticky_data.preferences).toHaveLength(1)
    })

    it('should handle empty moat export', () => {
      const exportedData = pugCore.exportMoat()

      expect(exportedData).toBeDefined()
      const parsedData = JSON.parse(exportedData)
      expect(parsedData.sticky_data.preferences).toHaveLength(0)
      expect(parsedData.sticky_data.patterns).toHaveLength(0)
      expect(parsedData.sticky_data.contexts).toHaveLength(0)
    })
  })

  describe('Data Validation', () => {
    it('should validate required fields', async () => {
      const invalidData = {
        type: 'user_preference',
        // Missing required fields
      }

      await expect(pugCore.addStickyData(invalidData as any)).rejects.toThrow()
    })

    it('should validate metadata structure', async () => {
      const invalidData = {
        type: 'user_preference',
        label: 'test',
        data: { value: 'test' },
        weight: 0.5,
        embeddings: [],
        metadata: {
          // Missing required metadata fields
        }
      }

      await expect(pugCore.addStickyData(invalidData as any)).rejects.toThrow()
    })

    it('should handle invalid data types gracefully', async () => {
      const invalidData = {
        type: 'invalid_type',
        label: 'test',
        data: { value: 'test' },
        weight: 0.5,
        embeddings: [],
        metadata: {
          source: 'test',
          confidence: 0.9,
          privacy: 'private',
          sticky: true
        }
      }

      await expect(pugCore.addStickyData(invalidData as any)).rejects.toThrow()
    })
  })

  describe('Performance', () => {
    it('should handle large numbers of entries efficiently', async () => {
      const startTime = Date.now()

      // Add 100 entries
      const promises = []
      for (let i = 0; i < 100; i++) {
        promises.push(pugCore.addStickyData({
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

      await Promise.all(promises)
      const endTime = Date.now()

      // Should complete within reasonable time (5 seconds)
      expect(endTime - startTime).toBeLessThan(5000)

      const moat = pugCore.getMoat()
      expect(moat.sticky_data.preferences).toHaveLength(100)
    })

    it('should generate insights efficiently', async () => {
      // Add test data
      for (let i = 0; i < 50; i++) {
        await pugCore.addStickyData({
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
        })
      }

      const startTime = Date.now()
      const insights = await pugCore.getPersonalizationInsights()
      const endTime = Date.now()

      expect(endTime - startTime).toBeLessThan(1000) // Should complete within 1 second
      expect(insights.top_preferences.length).toBeGreaterThan(0)
    })
  })
})