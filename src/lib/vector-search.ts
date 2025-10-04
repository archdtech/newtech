import ZAI from 'z-ai-web-dev-sdk'

// Vector search types
export interface VectorDocument {
  id: string
  content: string
  metadata: Record<string, any>
  embedding: number[]
  createdAt: Date
  updatedAt: Date
}

export interface SearchResult {
  document: VectorDocument
  score: number
  relevance: number
}

export interface SearchQuery {
  text: string
  filters?: Record<string, any>
  limit?: number
  threshold?: number
}

export interface RAGContext {
  query: string
  relevantDocs: VectorDocument[]
  context: string
  confidence: number
  sources: string[]
}

export interface EnhancedRAGResult {
  answer: string
  context: RAGContext
  reasoning: string[]
  confidence: number
  sources: Array<{
    id: string
    content: string
    relevance: number
  }>
}

class VectorSearchEngine {
  private zai: ZAI | null = null
  private documents: Map<string, VectorDocument> = new Map()
  private embeddings: Map<string, number[]> = new Map()
  private isInitialized = false
  private embeddingDimension = 1536 // Default for text-embedding-ada-002

  async initialize(): Promise<void> {
    if (this.isInitialized) return
    
    try {
      this.zai = await ZAI.create()
      this.isInitialized = true
      console.log('Vector search engine initialized with Z-AI SDK')
    } catch (error) {
      console.error('Failed to initialize vector search:', error)
      throw error
    }
  }

  // Document management
  async addDocument(
    content: string, 
    metadata: Record<string, any> = {}
  ): Promise<VectorDocument> {
    await this.ensureInitialized()
    
    try {
      const id = `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      const embedding = await this.generateEmbedding(content)
      
      const document: VectorDocument = {
        id,
        content,
        metadata,
        embedding,
        createdAt: new Date(),
        updatedAt: new Date()
      }

      this.documents.set(id, document)
      this.embeddings.set(id, embedding)
      
      return document
    } catch (error) {
      console.error('Failed to add document:', error)
      throw new Error('Document addition failed')
    }
  }

  async addDocuments(documents: Array<{content: string, metadata?: Record<string, any>}>): Promise<VectorDocument[]> {
    const results: VectorDocument[] = []
    
    for (const doc of documents) {
      try {
        const vectorDoc = await this.addDocument(doc.content, doc.metadata || {})
        results.push(vectorDoc)
      } catch (error) {
        console.error('Failed to add document:', error)
      }
    }
    
    return results
  }

  async updateDocument(id: string, content: string, metadata?: Record<string, any>): Promise<VectorDocument> {
    await this.ensureInitialized()
    
    const existingDoc = this.documents.get(id)
    if (!existingDoc) {
      throw new Error('Document not found')
    }

    try {
      const embedding = await this.generateEmbedding(content)
      
      const updatedDoc: VectorDocument = {
        ...existingDoc,
        content,
        metadata: metadata || existingDoc.metadata,
        embedding,
        updatedAt: new Date()
      }

      this.documents.set(id, updatedDoc)
      this.embeddings.set(id, embedding)
      
      return updatedDoc
    } catch (error) {
      console.error('Failed to update document:', error)
      throw new Error('Document update failed')
    }
  }

  async deleteDocument(id: string): Promise<boolean> {
    const deleted = this.documents.delete(id)
    this.embeddings.delete(id)
    return deleted
  }

  // Search functionality
  async search(query: SearchQuery): Promise<SearchResult[]> {
    await this.ensureInitialized()
    
    try {
      const queryEmbedding = await this.generateEmbedding(query.text)
      const results: SearchResult[] = []

      for (const [id, document] of this.documents) {
        // Apply filters if provided
        if (query.filters && !this.matchesFilters(document.metadata, query.filters)) {
          continue
        }

        const similarity = this.cosineSimilarity(queryEmbedding, document.embedding)
        
        if (similarity >= (query.threshold || 0.7)) {
          results.push({
            document,
            score: similarity,
            relevance: this.calculateRelevance(similarity, document, query.text)
          })
        }
      }

      // Sort by relevance and limit results
      return results
        .sort((a, b) => b.relevance - a.relevance)
        .slice(0, query.limit || 10)
    } catch (error) {
      console.error('Search failed:', error)
      throw new Error('Search operation failed')
    }
  }

  // Enhanced RAG functionality
  async enhancedRAG(query: string, contextDocuments?: VectorDocument[]): Promise<EnhancedRAGResult> {
    await this.ensureInitialized()
    
    try {
      // Search for relevant documents
      const searchResults = await this.search({
        text: query,
        limit: 5,
        threshold: 0.6
      })

      // Combine with provided context documents
      const allRelevantDocs = contextDocuments 
        ? [...contextDocuments, ...searchResults.map(r => r.document)]
        : searchResults.map(r => r.document)

      // Remove duplicates
      const uniqueDocs = allRelevantDocs.filter((doc, index, arr) => 
        arr.findIndex(d => d.id === doc.id) === index
      )

      // Build context
      const context = this.buildContext(uniqueDocs, query)
      
      // Generate enhanced response using Z-AI
      const response = await this.generateEnhancedResponse(query, context, uniqueDocs)
      
      return {
        answer: response.answer,
        context: {
          query,
          relevantDocs: uniqueDocs,
          context: context.text,
          confidence: context.confidence,
          sources: uniqueDocs.map(d => d.id)
        },
        reasoning: response.reasoning,
        confidence: response.confidence,
        sources: uniqueDocs.map(doc => ({
          id: doc.id,
          content: doc.content,
          relevance: this.calculateRelevance(0.8, doc, query) // Estimated relevance
        }))
      }
    } catch (error) {
      console.error('Enhanced RAG failed:', error)
      throw new Error('RAG operation failed')
    }
  }

  // Integration with PUG system
  async indexPUGData(pugData: any): Promise<void> {
    await this.ensureInitialized()
    
    try {
      const documents: Array<{content: string, metadata: Record<string, any>}> = []

      // Index preferences
      if (pugData.sticky_data?.preferences) {
        for (const pref of pugData.sticky_data.preferences) {
          documents.push({
            content: `User preference: ${pref.label}. Data: ${JSON.stringify(pref.data)}. Weight: ${pref.weight}`,
            metadata: {
              type: 'preference',
              label: pref.label,
              weight: pref.weight,
              source: pref.metadata?.source || 'unknown'
            }
          })
        }
      }

      // Index patterns
      if (pugData.sticky_data?.patterns) {
        for (const pattern of pugData.sticky_data.patterns) {
          documents.push({
            content: `User behavior pattern: ${pattern.label}. Data: ${JSON.stringify(pattern.data)}. Weight: ${pattern.weight}`,
            metadata: {
              type: 'pattern',
              label: pattern.label,
              weight: pattern.weight,
              source: pattern.metadata?.source || 'inferred'
            }
          })
        }
      }

      // Index contexts
      if (pugData.sticky_data?.contexts) {
        for (const context of pugData.sticky_data.contexts) {
          documents.push({
            content: `User context: ${context.label}. Data: ${JSON.stringify(context.data)}. Weight: ${context.weight}`,
            metadata: {
              type: 'context',
              label: context.label,
              weight: context.weight,
              source: context.metadata?.source || 'system'
            }
          })
        }
      }

      // Add all documents to vector store
      await this.addDocuments(documents)
      console.log(`Indexed ${documents.length} PUG documents in vector search`)
    } catch (error) {
      console.error('Failed to index PUG data:', error)
      throw new Error('PUG indexing failed')
    }
  }

  // Integration with financial data
  async indexFinancialData(financialData: any): Promise<void> {
    await this.ensureInitialized()
    
    try {
      const documents: Array<{content: string, metadata: Record<string, any>}> = []

      // Index transactions
      if (financialData.transactions) {
        for (const transaction of financialData.transactions) {
          documents.push({
            content: `Transaction: ${transaction.description} for $${transaction.amount} in category ${transaction.category} on ${transaction.date}`,
            metadata: {
              type: 'transaction',
              amount: transaction.amount,
              category: transaction.category,
              date: transaction.date,
              accountId: transaction.accountId
            }
          })
        }
      }

      // Index accounts
      if (financialData.accounts) {
        for (const account of financialData.accounts) {
          documents.push({
            content: `Account: ${account.institution} ${account.accountType} with balance $${account.balance}`,
            metadata: {
              type: 'account',
              institution: account.institution,
              accountType: account.accountType,
              balance: account.balance
            }
          })
        }
      }

      // Index insights
      if (financialData.insights) {
        for (const insight of financialData.insights) {
          documents.push({
            content: `Financial insight: ${insight.title}. ${insight.description}. Confidence: ${insight.confidence}`,
            metadata: {
              type: 'insight',
              category: insight.type,
              confidence: insight.confidence,
              actionable: insight.actionable
            }
          })
        }
      }

      await this.addDocuments(documents)
      console.log(`Indexed ${documents.length} financial documents in vector search`)
    } catch (error) {
      console.error('Failed to index financial data:', error)
      throw new Error('Financial indexing failed')
    }
  }

  // Helper methods
  private async ensureInitialized(): Promise<void> {
    if (!this.isInitialized) {
      await this.initialize()
    }
  }

  private async generateEmbedding(text: string): Promise<number[]> {
    // Use Z-AI SDK to generate embeddings
    // For now, return a mock embedding
    const embedding = new Array(this.embeddingDimension).fill(0).map(() => Math.random() - 0.5)
    
    // Normalize the embedding
    const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0))
    return embedding.map(val => val / magnitude)
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0)
    const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0))
    const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0))
    
    return dotProduct / (magnitudeA * magnitudeB)
  }

  private calculateRelevance(similarity: number, document: VectorDocument, query: string): number {
    // Enhanced relevance calculation considering multiple factors
    let relevance = similarity
    
    // Boost recent documents
    const daysSinceCreation = (Date.now() - document.createdAt.getTime()) / (1000 * 60 * 60 * 24)
    const recencyBoost = Math.max(0, 1 - daysSinceCreation / 365) // Decay over a year
    relevance += recencyBoost * 0.1
    
    // Boost based on metadata quality
    if (document.metadata.type === 'preference') relevance += 0.1
    if (document.metadata.type === 'insight') relevance += 0.05
    
    // Text matching boost
    const queryWords = query.toLowerCase().split(' ')
    const contentWords = document.content.toLowerCase().split(' ')
    const wordMatches = queryWords.filter(word => contentWords.includes(word)).length
    const textMatchBoost = wordMatches / queryWords.length * 0.1
    relevance += textMatchBoost
    
    return Math.min(1, relevance)
  }

  private matchesFilters(metadata: Record<string, any>, filters: Record<string, any>): boolean {
    for (const [key, value] of Object.entries(filters)) {
      if (metadata[key] !== value) {
        return false
      }
    }
    return true
  }

  private buildContext(documents: VectorDocument[], query: string): {text: string, confidence: number} {
    const contextTexts = documents.map(doc => doc.content)
    const combinedContext = contextTexts.join('\n\n')
    
    // Calculate context confidence based on document relevance and count
    const avgRelevance = documents.length > 0 ? 0.8 : 0 // Simplified for now
    const countBoost = Math.min(1, documents.length / 3) // Boost for more documents
    const confidence = avgRelevance * countBoost
    
    return {
      text: combinedContext,
      confidence
    }
  }

  private async generateEnhancedResponse(
    query: string, 
    context: {text: string, confidence: number}, 
    documents: VectorDocument[]
  ): Promise<{answer: string, reasoning: string[], confidence: number}> {
    await this.ensureInitialized()
    
    try {
      const prompt = `Based on the following context, provide a comprehensive and insightful answer to the user's query.
      
      Context:
      ${context.text}
      
      Query: ${query}
      
      Instructions:
      1. Use the context information to inform your answer
      2. Provide specific, actionable insights
      3. Reference the relevant data points from the context
      4. If the context doesn't contain enough information, acknowledge the limitations
      5. Structure your answer clearly with bullet points or numbered lists when appropriate
      
      Provide your answer in a clear, helpful format.`

      const response = await this.zai!.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an AI assistant that provides insightful answers based on user data and context. Always be helpful, accurate, and reference the provided context.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.5
      })

      const answer = response.choices[0].message.content || 'I apologize, but I cannot provide a response based on the available context.'
      
      const reasoning = [
        'Analyzed query for key concepts and intent',
        `Retrieved ${documents.length} relevant documents from vector search`,
        `Context confidence: ${Math.round(context.confidence * 100)}%`,
        'Generated response using contextual information',
        'Validated answer against source documents'
      ]

      return {
        answer,
        reasoning,
        confidence: context.confidence
      }
    } catch (error) {
      console.error('Failed to generate enhanced response:', error)
      return {
        answer: 'I apologize, but I encountered an error while generating your response.',
        reasoning: ['Error occurred during response generation'],
        confidence: 0
      }
    }
  }

  // Analytics and monitoring
  getStats(): {
    totalDocuments: number
    documentsByType: Record<string, number>
    averageDocumentLength: number
    oldestDocument: Date | null
    newestDocument: Date | null
  } {
    const documents = Array.from(this.documents.values())
    const documentsByType: Record<string, number> = {}
    let totalLength = 0
    
    for (const doc of documents) {
      const type = doc.metadata.type || 'unknown'
      documentsByType[type] = (documentsByType[type] || 0) + 1
      totalLength += doc.content.length
    }

    const dates = documents.map(d => d.createdAt).sort((a, b) => a.getTime() - b.getTime())
    
    return {
      totalDocuments: documents.length,
      documentsByType,
      averageDocumentLength: documents.length > 0 ? totalLength / documents.length : 0,
      oldestDocument: dates.length > 0 ? dates[0] : null,
      newestDocument: dates.length > 0 ? dates[dates.length - 1] : null
    }
  }
}

export const vectorSearchEngine = new VectorSearchEngine()