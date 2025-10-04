/**
 * Cross-Product Portability - Export PUG to other tools
 * Enables seamless data migration and integration across platforms
 */

import { pugCore, type PersonalizationMoat, type PUGNode } from './pug-core'

export interface ExportFormat {
  format: 'json' | 'csv' | 'xml' | 'yaml' | 'rdf'
  version: string
  timestamp: number
  data: any
}

export interface PlatformIntegration {
  id: string
  name: string
  type: 'productivity' | 'health' | 'finance' | 'communication' | 'development'
  supported_formats: string[]
  api_available: boolean
  oauth_required: boolean
  mapping_rules: {
    [key: string]: string // Map PUG fields to platform fields
  }
}

export interface ImportResult {
  success: boolean
  imported_nodes: number
  imported_relationships: number
  errors: string[]
  warnings: string[]
}

class PUGPortability {
  private platforms: PlatformIntegration[] = [
    {
      id: 'notion',
      name: 'Notion',
      type: 'productivity',
      supported_formats: ['json', 'csv'],
      api_available: true,
      oauth_required: true,
      mapping_rules: {
        'user_preference': 'Property',
        'behavior_pattern': 'Database Entry',
        'goal': 'Task',
        'context': 'Page'
      }
    },
    {
      id: 'obsidian',
      name: 'Obsidian',
      type: 'productivity',
      supported_formats: ['json', 'markdown'],
      api_available: false,
      oauth_required: false,
      mapping_rules: {
        'user_preference': 'Tag',
        'behavior_pattern': 'Note',
        'goal': 'Todo',
        'context': 'Folder'
      }
    },
    {
      id: 'roam',
      name: 'Roam Research',
      type: 'productivity',
      supported_formats: ['json', 'edn'],
      api_available: true,
      oauth_required: true,
      mapping_rules: {
        'user_preference': 'Attribute',
        'behavior_pattern': 'Block',
        'goal': 'Todo',
        'context': 'Page'
      }
    },
    {
      id: 'apple_health',
      name: 'Apple Health',
      type: 'health',
      supported_formats: ['json', 'xml'],
      api_available: true,
      oauth_required: true,
      mapping_rules: {
        'behavior_pattern': 'Health Data',
        'context': 'Workout',
        'user_preference': 'Health Preference'
      }
    },
    {
      id: 'google_fit',
      name: 'Google Fit',
      type: 'health',
      supported_formats: ['json'],
      api_available: true,
      oauth_required: true,
      mapping_rules: {
        'behavior_pattern': 'Session',
        'context': 'Activity',
        'user_preference': 'Goal'
      }
    },
    {
      id: 'slack',
      name: 'Slack',
      type: 'communication',
      supported_formats: ['json'],
      api_available: true,
      oauth_required: true,
      mapping_rules: {
        'behavior_pattern': 'Message Pattern',
        'context': 'Channel',
        'user_preference': 'User Preference'
      }
    },
    {
      id: 'discord',
      name: 'Discord',
      type: 'communication',
      supported_formats: ['json'],
      api_available: true,
      oauth_required: true,
      mapping_rules: {
        'behavior_pattern': 'Activity Pattern',
        'context': 'Server/Channel',
        'user_preference': 'User Setting'
      }
    }
  ]

  // Export Methods

  async exportPUG(format: 'json' | 'csv' | 'xml' | 'yaml' = 'json'): Promise<ExportFormat> {
    const moat = pugCore.getMoat()
    if (!moat) throw new Error('PUG not initialized')

    const exportData = {
      user_id: moat.user_id,
      export_date: new Date().toISOString(),
      version: '1.0.0',
      sticky_data: moat.sticky_data,
      relationships: moat.relationships,
      access_patterns: moat.access_patterns,
      insights: await pugCore.getPersonalizationInsights(),
      metadata: {
        total_nodes: this.countNodes(moat),
        total_relationships: moat.relationships.length,
        data_types: this.getDataTypes(moat),
        privacy_summary: this.getPrivacySummary(moat)
      }
    }

    let formattedData: any

    switch (format) {
      case 'json':
        formattedData = JSON.stringify(exportData, null, 2)
        break
      case 'csv':
        formattedData = this.convertToCSV(exportData)
        break
      case 'xml':
        formattedData = this.convertToXML(exportData)
        break
      case 'yaml':
        formattedData = this.convertToYAML(exportData)
        break
      default:
        formattedData = exportData
    }

    return {
      format,
      version: '1.0.0',
      timestamp: Date.now(),
      data: formattedData
    }
  }

  async exportToPlatform(platformId: string, format?: string): Promise<ExportFormat> {
    const platform = this.platforms.find(p => p.id === platformId)
    if (!platform) throw new Error(`Platform ${platformId} not supported`)

    const exportFormat = (format as any) || platform.supported_formats[0]
    const exportData = await this.exportPUG(exportFormat)

    // Apply platform-specific transformations
    const transformedData = await this.transformForPlatform(exportData, platform)

    return {
      ...exportData,
      data: transformedData
    }
  }

  private async transformForPlatform(exportData: ExportFormat, platform: PlatformIntegration): Promise<any> {
    const data = typeof exportData.data === 'string' ? JSON.parse(exportData.data) : exportData.data

    // Apply platform-specific mapping rules
    const transformed = {
      platform: platform.name,
      export_date: data.export_date,
      mapped_data: {}
    }

    // Map PUG nodes to platform-specific format
    Object.entries(platform.mapping_rules).forEach(([pugType, platformType]) => {
      const nodes = this.getNodesByType(data.sticky_data, pugType as any)
      if (nodes.length > 0) {
        transformed.mapped_data[platformType] = nodes.map(node => ({
          id: node.id,
          type: platformType,
          title: node.label,
          content: node.data,
          metadata: {
            weight: node.weight,
            created: node.timestamp,
            accessed: node.lastAccessed,
            privacy: node.metadata.privacy
          }
        }))
      }
    })

    return transformed
  }

  // Import Methods

  async importPUG(data: any, format: 'json' | 'csv' | 'xml' | 'yaml' = 'json'): Promise<ImportResult> {
    try {
      let parsedData: any

      switch (format) {
        case 'json':
          parsedData = typeof data === 'string' ? JSON.parse(data) : data
          break
        case 'csv':
          parsedData = this.parseCSV(data)
          break
        case 'xml':
          parsedData = this.parseXML(data)
          break
        case 'yaml':
          parsedData = this.parseYAML(data)
          break
        default:
          parsedData = data
      }

      const result: ImportResult = {
        success: true,
        imported_nodes: 0,
        imported_relationships: 0,
        errors: [],
        warnings: []
      }

      // Import sticky data
      if (parsedData.sticky_data) {
        for (const [category, nodes] of Object.entries(parsedData.sticky_data)) {
          if (Array.isArray(nodes)) {
            for (const node of nodes) {
              try {
                await pugCore.addStickyData({
                  type: node.type,
                  label: node.label,
                  data: node.data,
                  weight: node.weight,
                  embeddings: node.embeddings || [],
                  metadata: {
                    ...node.metadata,
                    source: 'imported',
                    sticky: true
                  }
                })
                result.imported_nodes++
              } catch (error) {
                result.errors.push(`Failed to import node ${node.id}: ${error}`)
              }
            }
          }
        }
      }

      // Import relationships if available
      if (parsedData.relationships && Array.isArray(parsedData.relationships)) {
        // Note: Relationship import would need to be implemented in PUG core
        result.warnings.push('Relationship import not yet implemented')
      }

      return result
    } catch (error) {
      return {
        success: false,
        imported_nodes: 0,
        imported_relationships: 0,
        errors: [`Import failed: ${error}`],
        warnings: []
      }
    }
  }

  async importFromPlatform(platformId: string, authData?: any): Promise<ImportResult> {
    const platform = this.platforms.find(p => p.id === platformId)
    if (!platform) throw new Error(`Platform ${platformId} not supported`)

    if (!platform.api_available) {
      return {
        success: false,
        imported_nodes: 0,
        imported_relationships: 0,
        errors: [`Platform ${platform.name} does not support API import`],
        warnings: []
      }
    }

    try {
      // Simulate platform API call
      const platformData = await this.fetchFromPlatform(platform, authData)
      return await this.importPUG(platformData, 'json')
    } catch (error) {
      return {
        success: false,
        imported_nodes: 0,
        imported_relationships: 0,
        errors: [`Failed to import from ${platform.name}: ${error}`],
        warnings: []
      }
    }
  }

  private async fetchFromPlatform(platform: PlatformIntegration, authData?: any): Promise<any> {
    // Simulate API call to platform
    // In production, this would make actual API calls
    return {
      sticky_data: {
        preferences: [
          {
            id: 'imported_1',
            type: 'user_preference',
            label: 'imported_preference',
            data: { source: platform.name },
            weight: 0.7,
            metadata: {
              source: 'imported',
              confidence: 0.8,
              privacy: 'private',
              sticky: true
            }
          }
        ]
      }
    }
  }

  // Utility Methods

  private countNodes(moat: PersonalizationMoat): number {
    return moat.sticky_data.preferences.length +
           moat.sticky_data.patterns.length +
           moat.sticky_data.contexts.length
  }

  private getDataTypes(moat: PersonalizationMoat): string[] {
    const types = new Set<string>()
    moat.sticky_data.preferences.forEach(node => types.add(node.type))
    moat.sticky_data.patterns.forEach(node => types.add(node.type))
    moat.sticky_data.contexts.forEach(node => types.add(node.type))
    return Array.from(types)
  }

  private getPrivacySummary(moat: PersonalizationMoat): { [key: string]: number } {
    const summary: { [key: string]: number } = {}
    const allNodes = [
      ...moat.sticky_data.preferences,
      ...moat.sticky_data.patterns,
      ...moat.sticky_data.contexts
    ]

    allNodes.forEach(node => {
      summary[node.metadata.privacy] = (summary[node.metadata.privacy] || 0) + 1
    })

    return summary
  }

  private getNodesByType(sticky_data: any, type: string): any[] {
    const nodes: any[] = []
    
    if (sticky_data.preferences) {
      nodes.push(...sticky_data.preferences.filter((node: any) => node.type === type))
    }
    if (sticky_data.patterns) {
      nodes.push(...sticky_data.patterns.filter((node: any) => node.type === type))
    }
    if (sticky_data.contexts) {
      nodes.push(...sticky_data.contexts.filter((node: any) => node.type === type))
    }

    return nodes
  }

  // Format conversion methods

  private convertToCSV(data: any): string {
    const headers = ['id', 'type', 'label', 'weight', 'privacy', 'source', 'created']
    const rows: string[] = [headers.join(',')]

    const allNodes = [
      ...(data.sticky_data?.preferences || []),
      ...(data.sticky_data?.patterns || []),
      ...(data.sticky_data?.contexts || [])
    ]

    allNodes.forEach(node => {
      const row = [
        node.id,
        node.type,
        `"${node.label}"`,
        node.weight,
        node.metadata.privacy,
        node.metadata.source,
        new Date(node.timestamp).toISOString()
      ]
      rows.push(row.join(','))
    })

    return rows.join('\n')
  }

  private convertToXML(data: any): string {
    // Simple XML conversion
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<pug_export>\n'
    xml += `  <user_id>${data.user_id}</user_id>\n`
    xml += `  <export_date>${data.export_date}</export_date>\n`
    
    xml += '  <sticky_data>\n'
    const allNodes = [
      ...(data.sticky_data?.preferences || []),
      ...(data.sticky_data?.patterns || []),
      ...(data.sticky_data?.contexts || [])
    ]

    allNodes.forEach(node => {
      xml += '    <node>\n'
      xml += `      <id>${node.id}</id>\n`
      xml += `      <type>${node.type}</type>\n`
      xml += `      <label>${node.label}</label>\n`
      xml += `      <weight>${node.weight}</weight>\n`
      xml += `      <privacy>${node.metadata.privacy}</privacy>\n`
      xml += '    </node>\n'
    })

    xml += '  </sticky_data>\n'
    xml += '</pug_export>'
    
    return xml
  }

  private convertToYAML(data: any): string {
    // Simple YAML conversion
    let yaml = `user_id: ${data.user_id}\n`
    yaml += `export_date: ${data.export_date}\n`
    yaml += `version: ${data.version}\n`
    yaml += 'sticky_data:\n'

    const allNodes = [
      ...(data.sticky_data?.preferences || []),
      ...(data.sticky_data?.patterns || []),
      ...(data.sticky_data?.contexts || [])
    ]

    allNodes.forEach(node => {
      yaml += `  - id: ${node.id}\n`
      yaml += `    type: ${node.type}\n`
      yaml += `    label: ${node.label}\n`
      yaml += `    weight: ${node.weight}\n`
      yaml += `    privacy: ${node.metadata.privacy}\n`
    })

    return yaml
  }

  private parseCSV(csvData: string): any {
    // Simple CSV parsing
    const lines = csvData.split('\n')
    const headers = lines[0].split(',')
    
    const nodes = lines.slice(1).map(line => {
      const values = line.split(',')
      return {
        id: values[0],
        type: values[1],
        label: values[2].replace(/"/g, ''),
        weight: parseFloat(values[3]),
        metadata: {
          privacy: values[4],
          source: values[5]
        },
        timestamp: new Date(values[6]).getTime()
      }
    })

    return {
      sticky_data: {
        preferences: nodes.filter(node => node.type === 'user_preference'),
        patterns: nodes.filter(node => node.type === 'behavior_pattern'),
        contexts: nodes.filter(node => node.type === 'context')
      }
    }
  }

  private parseXML(xmlData: string): any {
    // Simple XML parsing - in production, use proper XML parser
    return { sticky_data: { preferences: [], patterns: [], contexts: [] } }
  }

  private parseYAML(yamlData: string): any {
    // Simple YAML parsing - in production, use proper YAML parser
    return { sticky_data: { preferences: [], patterns: [], contexts: [] } }
  }

  // Public methods for platform management

  getSupportedPlatforms(): PlatformIntegration[] {
    return this.platforms
  }

  getPlatformById(id: string): PlatformIntegration | undefined {
    return this.platforms.find(p => p.id === id)
  }

  async validateExportFormat(format: string): Promise<boolean> {
    return ['json', 'csv', 'xml', 'yaml'].includes(format)
  }

  async generateExportSummary(format: string): Promise<{
    format: string
    estimated_size: number
    node_count: number
    relationship_count: number
    platforms_compatible: string[]
  }> {
    const moat = pugCore.getMoat()
    if (!moat) throw new Error('PUG not initialized')

    const nodeCount = this.countNodes(moat)
    const relationshipCount = moat.relationships.length
    
    // Estimate size based on format
    let estimatedSize = nodeCount * 500 // Rough estimate in bytes
    if (format === 'xml') estimatedSize *= 1.5
    if (format === 'csv') estimatedSize *= 0.7

    const compatiblePlatforms = this.platforms
      .filter(p => p.supported_formats.includes(format))
      .map(p => p.name)

    return {
      format,
      estimated_size: estimatedSize,
      node_count: nodeCount,
      relationship_count: relationshipCount,
      platforms_compatible: compatiblePlatforms
    }
  }
}

export const pugPortability = new PUGPortability()
export default PUGPortability