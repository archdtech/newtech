'use client'

import { useState, useCallback } from 'react'

export type FlowStep = 'welcome' | 'features' | 'dashboard' | 'item-detail' | 'ai-assistant'

interface FlowState {
  currentStep: FlowStep
  completedSteps: Set<FlowStep>
  isDebugMode: boolean
  startTime: number
  stepHistory: Array<{ step: FlowStep; timestamp: number }>
}

export function useFlowManager() {
  const [flowState, setFlowState] = useState<FlowState>(() => ({
    currentStep: 'welcome',
    completedSteps: new Set(),
    isDebugMode: false,
    startTime: Date.now(),
    stepHistory: []
  }))

  const completeStep = useCallback((step: FlowStep) => {
    setFlowState(prev => {
      const newCompleted = new Set(prev.completedSteps)
      newCompleted.add(step)
      
      return {
        ...prev,
        completedSteps: newCompleted,
        stepHistory: [...prev.stepHistory, { step, timestamp: Date.now() }]
      }
    })
  }, [])

  const goToStep = useCallback((step: FlowStep) => {
    setFlowState(prev => ({
      ...prev,
      currentStep: step,
      stepHistory: [...prev.stepHistory, { step, timestamp: Date.now() }]
    }))
  }, [])

  const toggleDebug = useCallback(() => {
    setFlowState(prev => ({
      ...prev,
      isDebugMode: !prev.isDebugMode
    }))
  }, [])

  const resetFlow = useCallback(() => {
    setFlowState({
      currentStep: 'welcome',
      completedSteps: new Set(),
      isDebugMode: false,
      startTime: Date.now(),
      stepHistory: []
    })
  }, [])

  const getFlowProgress = useCallback(() => {
    const totalSteps = 5 // Total number of steps in the flow
    const completedCount = flowState.completedSteps.size
    return {
      completed: completedCount,
      total: totalSteps,
      percentage: Math.round((completedCount / totalSteps) * 100)
    }
  }, [flowState.completedSteps])

  const getTimeSpent = useCallback(() => {
    return Date.now() - flowState.startTime
  }, [flowState.startTime])

  return {
    currentStep: flowState.currentStep,
    completedSteps: flowState.completedSteps,
    isDebugMode: flowState.isDebugMode,
    stepHistory: flowState.stepHistory,
    completeStep,
    goToStep,
    toggleDebug,
    resetFlow,
    getFlowProgress,
    getTimeSpent
  }
}