/**
 * Personalization Moat - PUG Core System
 * Creates sticky user data that persists across sessions and contexts
 */

export interface PUGNode {
  id: string
  type: 'user_preference' | 'behavior_pattern' | 'knowledge_entity' | 'skill' | 'goal' | 'context'
  label: string
  data: any
  weight: number // Importance score (0-1)
  timestamp: number
  accessCount: number
  lastAccessed: number
  embeddings?: number[] // For semantic similarity
  metadata: {
    source: 'user_input' | 'inferred' | 'agent_created' | 'imported'
    confidence: number
    privacy: 'public' | 'private' | 'sensitive'
    sticky: boolean // Whether this data should persist
  }
}

export interface PUGRelationship {
  id: string
  source: string
  target: string
  type: 'similar_to' | 'part_of' | 'leads_to' | 'strengthens' | 'conflicts_with'
  weight: number
  timestamp: number
  metadata: {
    source: 'user_input' | 'inferred' | 'agent_created'
    confidence: number
  }
}

export interface PersonalizationMoat {
  user_id: string
  created_at: number
  updated_at: number
  sticky_data: {
    preferences: PUGNode[]
    patterns: PUGNode[]
    contexts: PUGNode[]
  }
  relationships: PUGRelationship[]
  access_patterns: {
    [node_id: string]: {
      frequency: number
      contexts: string[]
      time_patterns: number[]
    }
  }
  privacy_settings: {
    data_retention: number // days
    encryption_level: 'basic' | 'enhanced' | 'maximum'
    sharing_permissions: string[]
  }
}

class PUGCore {
  private moat: PersonalizationMoat | null = null
  private encryptionKey: string | null = null

  constructor() {
    this.initializeMoat()
  }

  private async initializeMoat() {
    // Initialize or load user's personalization moat
    const userId = this.getUserId()
    this.moat = await this.loadMoat(userId)
    this.encryptionKey = await this.getEncryptionKey()
  }

  private getUserId(): string {
    // Get or generate user identifier
    if (typeof window !== 'undefined') {
      let userId = localStorage.getItem('pug_user_id')
      if (!userId) {
        userId = this.generateId()
        localStorage.setItem('pug_user_id', userId)
      }
      return userId
    }
    return 'anonymous'
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }

  private async loadMoat(userId: string): Promise<PersonalizationMoat> {
    // Load from localStorage or create new
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(`pug_moat_${userId}`)
      if (stored) {
        return JSON.parse(stored)
      }
    }

    // Create new moat
    const newMoat: PersonalizationMoat = {
      user_id: userId,
      created_at: Date.now(),
      updated_at: Date.now(),
      sticky_data: {
        preferences: [],
        patterns: [],
        contexts: []
      },
      relationships: [],
      access_patterns: {},
      privacy_settings: {
        data_retention: 365, // 1 year
        encryption_level: 'enhanced',
        sharing_permissions: []
      }
    }

    await this.saveMoat(newMoat)
    return newMoat
  }

  private async saveMoat(moat: PersonalizationMoat) {
    moat.updated_at = Date.now()
    if (typeof window !== 'undefined') {
      localStorage.setItem(`pug_moat_${moat.user_id}`, JSON.stringify(moat))
    }
  }

  private async getEncryptionKey(): Promise<string> {
    // Generate or retrieve encryption key
    if (typeof window !== 'undefined') {
      let key = localStorage.getItem('pug_encryption_key')
      if (!key) {
        key = this.generateId() + Date.now().toString()
        localStorage.setItem('pug_encryption_key', key)
      }
      return key
    }
    return 'default_key'
  }

  // Personalization Moat Methods

  async addStickyData(node: Omit<PUGNode, 'id' | 'timestamp' | 'accessCount' | 'lastAccessed'>): Promise<string> {
    if (!this.moat) throw new Error('PUG not initialized')

    const stickyNode: PUGNode = {
      ...node,
      id: this.generateId(),
      timestamp: Date.now(),
      accessCount: 0,
      lastAccessed: Date.now(),
      metadata: {
        ...node.metadata,
        sticky: true // Mark as sticky data
      }
    }

    // Add to appropriate category
    switch (node.type) {
      case 'user_preference':
        this.moat.sticky_data.preferences.push(stickyNode)
        break
      case 'behavior_pattern':
        this.moat.sticky_data.patterns.push(stickyNode)
        break
      case 'context':
        this.moat.sticky_data.contexts.push(stickyNode)
        break
      default:
        this.moat.sticky_data.preferences.push(stickyNode)
    }

    await this.saveMoat(this.moat)
    return stickyNode.id
  }

  async getStickyData(type?: PUGNode['type'], limit: number = 50): Promise<PUGNode[]> {
    if (!this.moat) return []

    let data: PUGNode[] = []
    
    if (type) {
      switch (type) {
        case 'user_preference':
          data = this.moat.sticky_data.preferences
          break
        case 'behavior_pattern':
          data = this.moat.sticky_data.patterns
          break
        case 'context':
          data = this.moat.sticky_data.contexts
          break
      }
    } else {
      data = [
        ...this.moat.sticky_data.preferences,
        ...this.moat.sticky_data.patterns,
        ...this.moat.sticky_data.contexts
      ]
    }

    // Sort by weight and last accessed
    return data
      .sort((a, b) => (b.weight * 0.7 + b.lastAccessed * 0.3) - (a.weight * 0.7 + a.lastAccessed * 0.3))
      .slice(0, limit)
  }

  async updateAccessPattern(nodeId: string, context: string = 'general') {
    if (!this.moat) return

    if (!this.moat.access_patterns[nodeId]) {
      this.moat.access_patterns[nodeId] = {
        frequency: 0,
        contexts: [],
        time_patterns: []
      }
    }

    const pattern = this.moat.access_patterns[nodeId]
    pattern.frequency++
    pattern.contexts.push(context)
    pattern.time_patterns.push(Date.now())

    // Update node access info
    const allNodes = [
      ...this.moat.sticky_data.preferences,
      ...this.moat.sticky_data.patterns,
      ...this.moat.sticky_data.contexts
    ]

    const node = allNodes.find(n => n.id === nodeId)
    if (node) {
      node.accessCount++
      node.lastAccessed = Date.now()
      // Increase weight based on access frequency
      node.weight = Math.min(1, node.weight + 0.01)
    }

    await this.saveMoat(this.moat)
  }

  async learnFromInteraction(interaction: {
    action: string
    context: string
    outcome: 'positive' | 'negative' | 'neutral'
    timestamp?: number
  }) {
    if (!this.moat) return

    const timestamp = interaction.timestamp || Date.now()
    
    // Create behavior pattern from interaction
    const pattern: Omit<PUGNode, 'id' | 'timestamp' | 'accessCount' | 'lastAccessed'> = {
      type: 'behavior_pattern',
      label: `${interaction.action}_${interaction.context}`,
      data: {
        action: interaction.action,
        context: interaction.context,
        outcome: interaction.outcome
      },
      weight: interaction.outcome === 'positive' ? 0.8 : interaction.outcome === 'negative' ? 0.2 : 0.5,
      embeddings: await this.generateEmbeddings(interaction.action + ' ' + interaction.context),
      metadata: {
        source: 'inferred',
        confidence: 0.7,
        privacy: 'private',
        sticky: true
      }
    }

    await this.addStickyData(pattern)
  }

  private async generateEmbeddings(text: string): Promise<number[]> {
    // Simple embedding generation (in production, use actual embedding model)
    const words = text.toLowerCase().split(' ')
    const embedding = new Array(128).fill(0)
    
    words.forEach((word, index) => {
      const hash = this.hashCode(word)
      embedding[index % 128] = (hash % 100) / 100
    })
    
    return embedding
  }

  private hashCode(str: string): number {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash
    }
    return Math.abs(hash)
  }

  async getPersonalizationInsights(): Promise<{
    top_preferences: PUGNode[]
    behavior_patterns: PUGNode[]
    engagement_score: number
    stickiness_score: number
  }> {
    if (!this.moat) return {
      top_preferences: [],
      behavior_patterns: [],
      engagement_score: 0,
      stickiness_score: 0
    }

    const topPreferences = this.moat.sticky_data.preferences
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 10)

    const behaviorPatterns = this.moat.sticky_data.patterns
      .sort((a, b) => b.accessCount - a.accessCount)
      .slice(0, 10)

    // Calculate scores
    const totalNodes = this.moat.sticky_data.preferences.length + 
                      this.moat.sticky_data.patterns.length + 
                      this.moat.sticky_data.contexts.length

    const avgWeight = totalNodes > 0 ? 
      [...this.moat.sticky_data.preferences, ...this.moat.sticky_data.patterns, ...this.moat.sticky_data.contexts]
        .reduce((sum, node) => sum + node.weight, 0) / totalNodes : 0

    const engagement_score = Math.min(100, Object.keys(this.moat.access_patterns).length * 5)
    const stickiness_score = avgWeight * 100

    return {
      top_preferences,
      behavior_patterns,
      engagement_score,
      stickiness_score
    }
  }

  async exportMoat(): Promise<string> {
    if (!this.moat) throw new Error('PUG not initialized')

    // Create exportable version (excluding sensitive data)
    const exportData = {
      user_id: this.moat.user_id,
      created_at: this.moat.created_at,
      sticky_data: this.moat.sticky_data.filter(node => 
        node.metadata.privacy !== 'sensitive'
      ),
      relationships: this.moat.relationships,
      insights: await this.getPersonalizationInsights()
    }

    return JSON.stringify(exportData, null, 2)
  }

  getMoat(): PersonalizationMoat | null {
    return this.moat
  }
}

export const pugCore = new PUGCore()
export default PUGCore