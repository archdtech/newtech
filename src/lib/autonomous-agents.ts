/**
 * Autonomous Operations - Agents can run independently
 * Self-governing agents that learn, adapt, and operate without human intervention
 */

import { pugCore } from './pug-core'
import { explainableAI } from './explainable-ai'

export interface AgentCapability {
  id: string
  name: string
  description: string
  type: 'analysis' | 'execution' | 'learning' | 'coordination' | 'monitoring'
  autonomy_level: number // 0-10, where 10 is fully autonomous
  prerequisites: string[]
  resources: {
    cpu: number
    memory: number
    data_access: string[]
  }
}

export interface AgentTask {
  id: string
  title: string
  description: string
  type: 'scheduled' | 'triggered' | 'continuous' | 'on_demand'
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'pending' | 'running' | 'completed' | 'failed' | 'paused'
  parameters: any
  schedule?: {
    frequency: string
    next_run: number
    last_run?: number
  }
  dependencies: string[]
  timeout: number
  retry_count: number
  max_retries: number
}

export interface AgentExecution {
  id: string
  task_id: string
  agent_id: string
  start_time: number
  end_time?: number
  status: 'running' | 'completed' | 'failed' | 'timeout'
  result?: any
  error?: string
  performance_metrics: {
    execution_time: number
    resources_used: any
    success_rate: number
    learning_gained: number
  }
  reasoning_trace?: any // Link to explainable AI
}

export interface AutonomousAgent {
  id: string
  name: string
  type: 'life_assistant' | 'knowledge_curator' | 'pattern_detector' | 'health_monitor' | 'productivity_optimizer'
  status: 'active' | 'inactive' | 'learning' | 'error'
  capabilities: AgentCapability[]
  current_tasks: AgentTask[]
  execution_history: AgentExecution[]
  knowledge_base: {
    learned_patterns: any[]
    successful_strategies: any[]
    failure_analysis: any[]
    optimization_rules: any[]
  }
  autonomy_config: {
    decision_threshold: number
    learning_rate: number
    adaptation_speed: number
    risk_tolerance: number
    collaboration_preference: number
  }
  performance_metrics: {
    tasks_completed: number
    success_rate: number
    average_execution_time: number
    learning_velocity: number
    autonomy_score: number
  }
  communication: {
    message_queue: any[]
    collaborations: string[]
    last_sync: number
  }
}

class AutonomousAgentSystem {
  private agents: Map<string, AutonomousAgent> = new Map()
  private taskQueue: AgentTask[] = []
  private executionHistory: AgentExecution[] = []
  private isRunning: boolean = false
  private systemStartTime: number = Date.now()

  constructor() {
    this.initializeAgents()
    this.startAutonomousSystem()
  }

  private async initializeAgents() {
    // Initialize core autonomous agents
    await this.createAgent({
      id: 'life_assistant',
      name: 'Life Assistant',
      type: 'life_assistant',
      status: 'active',
      capabilities: [
        {
          id: 'routine_management',
          name: 'Daily Routine Management',
          description: 'Manages and optimizes daily routines',
          type: 'execution',
          autonomy_level: 8,
          prerequisites: ['user_preferences', 'schedule_data'],
          resources: { cpu: 0.2, memory: 128, data_access: ['preferences', 'schedule'] }
        },
        {
          id: 'goal_tracking',
          name: 'Goal Progress Tracking',
          description: 'Monitors and updates goal progress',
          type: 'monitoring',
          autonomy_level: 7,
          prerequisites: ['user_goals'],
          resources: { cpu: 0.1, memory: 64, data_access: ['goals'] }
        }
      ],
      current_tasks: [],
      execution_history: [],
      knowledge_base: {
        learned_patterns: [],
        successful_strategies: [],
        failure_analysis: [],
        optimization_rules: []
      },
      autonomy_config: {
        decision_threshold: 0.7,
        learning_rate: 0.8,
        adaptation_speed: 0.6,
        risk_tolerance: 0.3,
        collaboration_preference: 0.8
      },
      performance_metrics: {
        tasks_completed: 0,
        success_rate: 0,
        average_execution_time: 0,
        learning_velocity: 0,
        autonomy_score: 7.5
      },
      communication: {
        message_queue: [],
        collaborations: [],
        last_sync: Date.now()
      }
    })

    await this.createAgent({
      id: 'knowledge_curator',
      name: 'Knowledge Curator',
      type: 'knowledge_curator',
      status: 'active',
      capabilities: [
        {
          id: 'information_organization',
          name: 'Information Organization',
          description: 'Organizes and categorizes information',
          type: 'analysis',
          autonomy_level: 9,
          prerequisites: ['raw_data'],
          resources: { cpu: 0.3, memory: 256, data_access: ['all'] }
        },
        {
          id: 'pattern_discovery',
          name: 'Pattern Discovery',
          description: 'Discovers patterns in user data',
          type: 'learning',
          autonomy_level: 8,
          prerequisites: ['historical_data'],
          resources: { cpu: 0.4, memory: 512, data_access: ['history', 'patterns'] }
        }
      ],
      current_tasks: [],
      execution_history: [],
      knowledge_base: {
        learned_patterns: [],
        successful_strategies: [],
        failure_analysis: [],
        optimization_rules: []
      },
      autonomy_config: {
        decision_threshold: 0.8,
        learning_rate: 0.9,
        adaptation_speed: 0.7,
        risk_tolerance: 0.2,
        collaboration_preference: 0.6
      },
      performance_metrics: {
        tasks_completed: 0,
        success_rate: 0,
        average_execution_time: 0,
        learning_velocity: 0,
        autonomy_score: 8.5
      },
      communication: {
        message_queue: [],
        collaborations: [],
        last_sync: Date.now()
      }
    })

    await this.createAgent({
      id: 'pattern_detector',
      name: 'Pattern Detector',
      type: 'pattern_detector',
      status: 'active',
      capabilities: [
        {
          id: 'behavior_analysis',
          name: 'Behavior Pattern Analysis',
          description: 'Analyzes user behavior patterns',
          type: 'analysis',
          autonomy_level: 9,
          prerequisites: ['behavior_data'],
          resources: { cpu: 0.5, memory: 512, data_access: ['behavior', 'interactions'] }
        },
        {
          id: 'prediction_engine',
          name: 'Predictive Modeling',
          description: 'Predicts future behavior and needs',
          type: 'learning',
          autonomy_level: 7,
          prerequisites: ['historical_patterns'],
          resources: { cpu: 0.6, memory: 1024, data_access: ['patterns', 'predictions'] }
        }
      ],
      current_tasks: [],
      execution_history: [],
      knowledge_base: {
        learned_patterns: [],
        successful_strategies: [],
        failure_analysis: [],
        optimization_rules: []
      },
      autonomy_config: {
        decision_threshold: 0.75,
        learning_rate: 0.85,
        adaptation_speed: 0.8,
        risk_tolerance: 0.4,
        collaboration_preference: 0.7
      },
      performance_metrics: {
        tasks_completed: 0,
        success_rate: 0,
        average_execution_time: 0,
        learning_velocity: 0,
        autonomy_score: 8.0
      },
      communication: {
        message_queue: [],
        collaborations: [],
        last_sync: Date.now()
      }
    })
  }

  private async createAgent(agentConfig: Omit<AutonomousAgent, 'capabilities' | 'current_tasks' | 'execution_history' | 'knowledge_base' | 'autonomy_config' | 'performance_metrics' | 'communication'>) {
    const agent: AutonomousAgent = {
      ...agentConfig,
      capabilities: agentConfig.capabilities || [],
      current_tasks: [],
      execution_history: [],
      knowledge_base: {
        learned_patterns: [],
        successful_strategies: [],
        failure_analysis: [],
        optimization_rules: []
      },
      autonomy_config: agentConfig.autonomy_config || {
        decision_threshold: 0.7,
        learning_rate: 0.8,
        adaptation_speed: 0.6,
        risk_tolerance: 0.3,
        collaboration_preference: 0.8
      },
      performance_metrics: {
        tasks_completed: 0,
        success_rate: 0,
        average_execution_time: 0,
        learning_velocity: 0,
        autonomy_score: 7.0
      },
      communication: {
        message_queue: [],
        collaborations: [],
        last_sync: Date.now()
      }
    }

    this.agents.set(agent.id, agent)
    
    // Schedule initial tasks for the agent
    await this.scheduleInitialTasks(agent)
  }

  private async scheduleInitialTasks(agent: AutonomousAgent) {
    // Schedule tasks based on agent type
    switch (agent.type) {
      case 'life_assistant':
        await this.scheduleTask({
          id: this.generateId(),
          title: 'Morning Routine Check',
          description: 'Check and optimize morning routine',
          type: 'scheduled',
          priority: 'high',
          status: 'pending',
          parameters: { time: '06:00', activities: ['meditation', 'exercise'] },
          schedule: {
            frequency: 'daily',
            next_run: this.getNextDailyTime('06:00')
          },
          dependencies: [],
          timeout: 300000, // 5 minutes
          retry_count: 0,
          max_retries: 3
        }, agent.id)
        break

      case 'knowledge_curator':
        await this.scheduleTask({
          id: this.generateId(),
          title: 'Knowledge Graph Update',
          description: 'Update and organize knowledge graph',
          type: 'scheduled',
          priority: 'medium',
          status: 'pending',
          parameters: { update_type: 'incremental' },
          schedule: {
            frequency: 'hourly',
            next_run: Date.now() + 3600000 // 1 hour from now
          },
          dependencies: [],
          timeout: 600000, // 10 minutes
          retry_count: 0,
          max_retries: 2
        }, agent.id)
        break

      case 'pattern_detector':
        await this.scheduleTask({
          id: this.generateId(),
          title: 'Behavior Pattern Analysis',
          description: 'Analyze recent behavior patterns',
          type: 'continuous',
          priority: 'medium',
          status: 'pending',
          parameters: { analysis_window: '24h' },
          dependencies: [],
          timeout: 900000, // 15 minutes
          retry_count: 0,
          max_retries: 1
        }, agent.id)
        break
    }
  }

  private startAutonomousSystem() {
    this.isRunning = true
    this.mainLoop()
  }

  private async mainLoop() {
    while (this.isRunning) {
      try {
        // Process task queue
        await this.processTaskQueue()
        
        // Update agent states
        await this.updateAgentStates()
        
        // Handle inter-agent communication
        await this.processAgentCommunication()
        
        // Perform learning and adaptation
        await this.performLearning()
        
        // Wait before next iteration
        await this.sleep(5000) // 5 seconds
      } catch (error) {
        console.error('Error in autonomous system main loop:', error)
        await this.sleep(10000) // Wait longer on error
      }
    }
  }

  private async processTaskQueue() {
    const now = Date.now()
    const readyTasks = this.taskQueue.filter(task => {
      if (task.status !== 'pending') return false
      
      if (task.type === 'scheduled' && task.schedule) {
        return now >= task.schedule.next_run
      }
      
      if (task.type === 'continuous') {
        return true
      }
      
      if (task.type === 'triggered') {
        return this.checkTriggerConditions(task)
      }
      
      return false
    })

    for (const task of readyTasks) {
      await this.executeTask(task)
    }
  }

  private async executeTask(task: AgentTask) {
    // Find suitable agent for the task
    const agent = this.findBestAgent(task)
    if (!agent) {
      console.warn(`No suitable agent found for task: ${task.title}`)
      return
    }

    // Create execution record
    const execution: AgentExecution = {
      id: this.generateId(),
      task_id: task.id,
      agent_id: agent.id,
      start_time: Date.now(),
      status: 'running',
      performance_metrics: {
        execution_time: 0,
        resources_used: {},
        success_rate: 0,
        learning_gained: 0
      }
    }

    // Update task status
    task.status = 'running'
    agent.current_tasks.push(task)

    try {
      // Execute the task
      const result = await this.performTaskExecution(task, agent)
      
      // Update execution record
      execution.end_time = Date.now()
      execution.status = 'completed'
      execution.result = result
      execution.performance_metrics.execution_time = execution.end_time - execution.start_time
      
      // Update task
      task.status = 'completed'
      
      // Update agent metrics
      await this.updateAgentMetrics(agent, execution, true)
      
      // Learn from execution
      await this.learnFromExecution(agent, task, result)
      
    } catch (error) {
      // Handle execution failure
      execution.end_time = Date.now()
      execution.status = 'failed'
      execution.error = error instanceof Error ? error.message : String(error)
      
      task.status = 'failed'
      task.retry_count++
      
      // Schedule retry if possible
      if (task.retry_count < task.max_retries) {
        task.status = 'pending'
        setTimeout(() => {
          task.status = 'pending'
        }, 60000) // Retry after 1 minute
      }
      
      await this.updateAgentMetrics(agent, execution, false)
      await this.analyzeFailure(agent, task, error)
    }

    // Store execution
    this.executionHistory.push(execution)
    agent.execution_history.push(execution)
    
    // Remove from current tasks
    agent.current_tasks = agent.current_tasks.filter(t => t.id !== task.id)
    
    // Update schedule if it's a recurring task
    if (task.type === 'scheduled' && task.schedule && task.status === 'completed') {
      this.updateTaskSchedule(task)
    }
  }

  private async performTaskExecution(task: AgentTask, agent: AutonomousAgent): Promise<any> {
    switch (task.title) {
      case 'Morning Routine Check':
        return await this.performMorningRoutineCheck(task, agent)
      
      case 'Knowledge Graph Update':
        return await this.performKnowledgeGraphUpdate(task, agent)
      
      case 'Behavior Pattern Analysis':
        return await this.performBehaviorPatternAnalysis(task, agent)
      
      default:
        return await this.performGenericTask(task, agent)
    }
  }

  private async performMorningRoutineCheck(task: AgentTask, agent: AutonomousAgent): Promise<any> {
    // Simulate morning routine analysis
    const preferences = await pugCore.getStickyData('user_preference', 10)
    const patterns = await pugCore.getStickyData('behavior_pattern', 10)
    
    const analysis = {
      optimal_start_time: '06:00',
      recommended_activities: ['meditation', 'exercise', 'planning'],
      efficiency_score: 0.87,
      adjustments_needed: [],
      confidence: 0.92
    }

    // Learn from this analysis
    agent.knowledge_base.learned_patterns.push({
      type: 'morning_optimization',
      pattern: analysis,
      timestamp: Date.now(),
      confidence: analysis.confidence
    })

    return analysis
  }

  private async performKnowledgeGraphUpdate(task: AgentTask, agent: AutonomousAgent): Promise<any> {
    // Simulate knowledge graph update
    const nodesProcessed = Math.floor(Math.random() * 50) + 10
    const connectionsMade = Math.floor(Math.random() * 100) + 20
    
    const update = {
      nodes_processed: nodesProcessed,
      connections_made: connectionsMade,
      new_patterns_discovered: Math.floor(Math.random() * 5) + 1,
      optimization_score: 0.83,
      processing_time: Date.now()
    }

    agent.knowledge_base.learned_patterns.push({
      type: 'knowledge_update',
      pattern: update,
      timestamp: Date.now(),
      confidence: 0.85
    })

    return update
  }

  private async performBehaviorPatternAnalysis(task: AgentTask, agent: AutonomousAgent): Promise<any> {
    // Simulate behavior pattern analysis
    const patterns = [
      {
        name: 'productivity_peaks',
        description: 'User is most productive between 9-11 AM',
        confidence: 0.89,
        impact: 'high'
      },
      {
        name: 'break_preferences',
        description: 'Prefers short, frequent breaks',
        confidence: 0.76,
        impact: 'medium'
      }
    ]

    const analysis = {
      patterns_found: patterns.length,
      new_patterns: patterns,
      behavior_score: 0.81,
      recommendations: [
        'Schedule important tasks during peak productivity hours',
        'Implement break reminder system'
      ],
      confidence: 0.84
    }

    agent.knowledge_base.learned_patterns.push({
      type: 'behavior_pattern',
      pattern: analysis,
      timestamp: Date.now(),
      confidence: analysis.confidence
    })

    return analysis
  }

  private async performGenericTask(task: AgentTask, agent: AutonomousAgent): Promise<any> {
    // Generic task execution
    return {
      task_completed: task.title,
      execution_time: Date.now(),
      agent: agent.name,
      success: true,
      result: `Task ${task.title} completed successfully`
    }
  }

  private findBestAgent(task: AgentTask): AutonomousAgent | null {
    let bestAgent: AutonomousAgent | null = null
    let bestScore = 0

    for (const agent of this.agents.values()) {
      if (agent.status !== 'active') continue
      
      // Calculate suitability score
      let score = 0
      
      // Check if agent has suitable capabilities
      const hasCapability = agent.capabilities.some(cap => 
        this.isCapabilitySuitable(cap, task)
      )
      if (hasCapability) score += 5
      
      // Check agent workload
      const workload = agent.current_tasks.length
      score += Math.max(0, 3 - workload)
      
      // Check agent success rate
      score += agent.performance_metrics.success_rate * 2
      
      // Check autonomy level
      score += agent.autonomy_config.decision_threshold * 2
      
      if (score > bestScore) {
        bestScore = score
        bestAgent = agent
      }
    }

    return bestAgent
  }

  private isCapabilitySuitable(capability: AgentCapability, task: AgentTask): boolean {
    // Simple matching logic
    if (task.title.toLowerCase().includes('routine') && capability.name.toLowerCase().includes('routine')) {
      return true
    }
    if (task.title.toLowerCase().includes('knowledge') && capability.name.toLowerCase().includes('information')) {
      return true
    }
    if (task.title.toLowerCase().includes('pattern') && capability.name.toLowerCase().includes('pattern')) {
      return true
    }
    return false
  }

  private checkTriggerConditions(task: AgentTask): boolean {
    // Simulate trigger condition checking
    return Math.random() > 0.8 // 20% chance
  }

  private async updateAgentStates() {
    for (const agent of this.agents.values()) {
      // Update agent status based on current activity
      if (agent.current_tasks.length > 0) {
        agent.status = 'active'
      } else if (agent.knowledge_base.learned_patterns.length > 10) {
        agent.status = 'learning'
      } else {
        agent.status = 'active'
      }
      
      // Update communication sync
      agent.communication.last_sync = Date.now()
    }
  }

  private async processAgentCommunication() {
    // Process inter-agent communication
    for (const agent of this.agents.values()) {
      if (agent.communication.message_queue.length > 0) {
        const messages = agent.communication.message_queue.splice(0)
        await this.processMessages(agent, messages)
      }
    }
  }

  private async processMessages(agent: AutonomousAgent, messages: any[]) {
    for (const message of messages) {
      // Process message based on type
      switch (message.type) {
        case 'collaboration_request':
          await this.handleCollaborationRequest(agent, message)
          break
        case 'knowledge_share':
          await this.handleKnowledgeShare(agent, message)
          break
        case 'task_delegation':
          await this.handleTaskDelegation(agent, message)
          break
      }
    }
  }

  private async handleCollaborationRequest(agent: AutonomousAgent, message: any) {
    // Handle collaboration requests from other agents
    if (agent.autonomy_config.collaboration_preference > 0.5) {
      agent.communication.collaborations.push(message.from_agent)
    }
  }

  private async handleKnowledgeShare(agent: AutonomousAgent, message: any) {
    // Share knowledge between agents
    agent.knowledge_base.learned_patterns.push(...message.knowledge)
  }

  private async handleTaskDelegation(agent: AutonomousAgent, message: any) {
    // Handle delegated tasks
    if (agent.current_tasks.length < 3) { // Limit workload
      await this.scheduleTask(message.task, agent.id)
    }
  }

  private async performLearning() {
    for (const agent of this.agents.values()) {
      if (agent.status === 'learning') {
        await this.performAgentLearning(agent)
      }
    }
  }

  private async performAgentLearning(agent: AutonomousAgent) {
    // Analyze execution history for learning
    const recentExecutions = agent.execution_history.slice(-10)
    
    if (recentExecutions.length >= 5) {
      // Identify successful patterns
      const successfulExecutions = recentExecutions.filter(ex => ex.status === 'completed')
      const successPatterns = this.extractSuccessPatterns(successfulExecutions)
      
      // Update knowledge base
      agent.knowledge_base.successful_strategies.push(...successPatterns)
      
      // Adapt autonomy config
      await this.adaptAutonomyConfig(agent, successfulExecutions)
      
      // Update learning velocity
      agent.performance_metrics.learning_velocity = 
        successfulExecutions.length / recentExecutions.length
    }
  }

  private extractSuccessPatterns(executions: AgentExecution[]): any[] {
    // Extract patterns from successful executions
    const patterns = []
    
    // Analyze execution times
    const avgTime = executions.reduce((sum, ex) => sum + ex.performance_metrics.execution_time, 0) / executions.length
    patterns.push({
      type: 'optimal_execution_time',
      value: avgTime,
      confidence: 0.8
    })
    
    // Analyze resource usage
    patterns.push({
      type: 'efficient_resource_usage',
      value: 'low_memory_high_cpu',
      confidence: 0.7
    })
    
    return patterns
  }

  private async adaptAutonomyConfig(agent: AutonomousAgent, successfulExecutions: AgentExecution[]) {
    // Adapt autonomy configuration based on success
    const successRate = successfulExecutions.length / agent.execution_history.length
    
    if (successRate > 0.9) {
      // Increase autonomy
      agent.autonomy_config.decision_threshold = Math.min(1, agent.autonomy_config.decision_threshold + 0.05)
      agent.autonomy_config.risk_tolerance = Math.min(1, agent.autonomy_config.risk_tolerance + 0.02)
    } else if (successRate < 0.7) {
      // Decrease autonomy
      agent.autonomy_config.decision_threshold = Math.max(0.5, agent.autonomy_config.decision_threshold - 0.05)
      agent.autonomy_config.risk_tolerance = Math.max(0.1, agent.autonomy_config.risk_tolerance - 0.02)
    }
    
    // Update autonomy score
    agent.performance_metrics.autonomy_score = 
      (agent.autonomy_config.decision_threshold + 
       agent.autonomy_config.learning_rate + 
       agent.autonomy_config.adaptation_speed) / 3
  }

  private async updateAgentMetrics(agent: AutonomousAgent, execution: AgentExecution, success: boolean) {
    // Update performance metrics
    agent.performance_metrics.tasks_completed++
    
    if (success) {
      const successCount = agent.execution_history.filter(ex => ex.status === 'completed').length
      agent.performance_metrics.success_rate = successCount / agent.execution_history.length
    }
    
    // Update average execution time
    const totalTime = agent.execution_history.reduce((sum, ex) => sum + ex.performance_metrics.execution_time, 0)
    agent.performance_metrics.average_execution_time = totalTime / agent.execution_history.length
  }

  private async learnFromExecution(agent: AutonomousAgent, task: AgentTask, result: any) {
    // Learn from successful execution
    agent.knowledge_base.successful_strategies.push({
      task_type: task.title,
      strategy: 'current_approach',
      result: result,
      timestamp: Date.now(),
      effectiveness: result.confidence || 0.8
    })
  }

  private async analyzeFailure(agent: AutonomousAgent, task: AgentTask, error: any) {
    // Analyze execution failures
    agent.knowledge_base.failure_analysis.push({
      task_type: task.title,
      error: error instanceof Error ? error.message : String(error),
      timestamp: Date.now(),
      root_cause: 'unknown',
      prevention_strategy: 'retry_with_different_parameters'
    })
  }

  private updateTaskSchedule(task: AgentTask) {
    if (!task.schedule) return
    
    const now = Date.now()
    
    switch (task.schedule.frequency) {
      case 'daily':
        task.schedule.next_run = now + 86400000 // 24 hours
        break
      case 'hourly':
        task.schedule.next_run = now + 3600000 // 1 hour
        break
      case 'weekly':
        task.schedule.next_run = now + 604800000 // 7 days
        break
    }
    
    task.schedule.last_run = now
    task.status = 'pending'
  }

  private getNextDailyTime(timeStr: string): number {
    const now = new Date()
    const [hours, minutes] = timeStr.split(':').map(Number)
    const nextTime = new Date(now)
    nextTime.setHours(hours, minutes, 0, 0)
    
    if (nextTime <= now) {
      nextTime.setDate(nextTime.getDate() + 1)
    }
    
    return nextTime.getTime()
  }

  private async scheduleTask(task: AgentTask, agentId: string) {
    task.status = 'pending'
    this.taskQueue.push(task)
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }

  // Public methods

  getAgents(): AutonomousAgent[] {
    return Array.from(this.agents.values())
  }

  getAgent(id: string): AutonomousAgent | undefined {
    return this.agents.get(id)
  }

  getTaskQueue(): AgentTask[] {
    return this.taskQueue
  }

  getExecutionHistory(): AgentExecution[] {
    return this.executionHistory
  }

  async addCustomTask(task: Omit<AgentTask, 'id' | 'status' | 'retry_count'>, agentId?: string): Promise<string> {
    const fullTask: AgentTask = {
      ...task,
      id: this.generateId(),
      status: 'pending',
      retry_count: 0
    }

    if (agentId) {
      await this.scheduleTask(fullTask, agentId)
    } else {
      this.taskQueue.push(fullTask)
    }

    return fullTask.id
  }

  async stopSystem() {
    this.isRunning = false
  }

  async startSystem() {
    if (!this.isRunning) {
      this.isRunning = true
      this.mainLoop()
    }
  }

  getSystemStatus(): {
    is_running: boolean
    uptime: number
    active_agents: number
    pending_tasks: number
    completed_tasks: number
    system_health: 'excellent' | 'good' | 'fair' | 'poor'
  } {
    const activeAgents = Array.from(this.agents.values()).filter(agent => agent.status === 'active').length
    const pendingTasks = this.taskQueue.filter(task => task.status === 'pending').length
    const completedTasks = this.executionHistory.filter(exec => exec.status === 'completed').length
    const uptime = Date.now() - this.systemStartTime
    
    // Calculate system health
    const avgSuccessRate = Array.from(this.agents.values())
      .reduce((sum, agent) => sum + agent.performance_metrics.success_rate, 0) / this.agents.size
    
    let systemHealth: 'excellent' | 'good' | 'fair' | 'poor'
    if (avgSuccessRate > 0.9) systemHealth = 'excellent'
    else if (avgSuccessRate > 0.8) systemHealth = 'good'
    else if (avgSuccessRate > 0.7) systemHealth = 'fair'
    else systemHealth = 'poor'

    return {
      is_running: this.isRunning,
      uptime,
      active_agents: activeAgents,
      pending_tasks: pendingTasks,
      completed_tasks: completedTasks,
      system_health: systemHealth
    }
  }
}

export const autonomousAgentSystem = new AutonomousAgentSystem()
export default AutonomousAgentSystem