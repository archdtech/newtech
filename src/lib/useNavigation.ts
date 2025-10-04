'use client'

import { useState, useCallback } from 'react'

export type PageType = 'welcome' | 'features' | 'dashboard' | 'item-detail' | 'ai-assistant'

interface NavigationState {
  currentPage: PageType
  navigationHistory: Array<{ page: PageType; timestamp: number }>
  canGoBack: boolean
  canGoForward: boolean
}

export function useNavigation() {
  const [navigationState, setNavigationState] = useState<NavigationState>(() => ({
    currentPage: 'welcome',
    navigationHistory: [{ page: 'welcome', timestamp: Date.now() }],
    canGoBack: false,
    canGoForward: false
  }))

  const navigateTo = useCallback((page: PageType) => {
    setNavigationState(prev => {
      const newHistory = [...prev.navigationHistory, { page, timestamp: Date.now() }]
      
      return {
        ...prev,
        currentPage: page,
        navigationHistory: newHistory,
        canGoBack: newHistory.length > 1,
        canGoForward: false
      }
    })
  }, [])

  const goBack = useCallback(() => {
    setNavigationState(prev => {
      if (prev.navigationHistory.length <= 1) return prev
      
      const newHistory = prev.navigationHistory.slice(0, -1)
      const previousPage = newHistory[newHistory.length - 1].page
      
      return {
        ...prev,
        currentPage: previousPage,
        navigationHistory: newHistory,
        canGoBack: newHistory.length > 1,
        canGoForward: true
      }
    })
  }, [])

  const goForward = useCallback(() => {
    // This would require maintaining a forward stack
    // For simplicity, we'll implement basic navigation
    setNavigationState(prev => ({
      ...prev,
      canGoForward: false
    }))
  }, [])

  const resetNavigation = useCallback(() => {
    setNavigationState({
      currentPage: 'welcome',
      navigationHistory: [{ page: 'welcome', timestamp: Date.now() }],
      canGoBack: false,
      canGoForward: false
    })
  }, [])

  const getNavigationStats = useCallback(() => {
    const pageVisits = navigationState.navigationHistory.reduce((acc, entry) => {
      acc[entry.page] = (acc[entry.page] || 0) + 1
      return acc
    }, {} as Record<PageType, number>)

    const totalTime = Date.now() - navigationState.navigationHistory[0]?.timestamp || 0

    return {
      pageVisits,
      totalNavigationEvents: navigationState.navigationHistory.length,
      totalTimeSpent: totalTime,
      uniquePagesVisited: Object.keys(pageVisits).length
    }
  }, [navigationState.navigationHistory])

  return {
    currentPage: navigationState.currentPage,
    navigationHistory: navigationState.navigationHistory,
    canGoBack: navigationState.canGoBack,
    canGoForward: navigationState.canGoForward,
    navigateTo,
    goBack,
    goForward,
    resetNavigation,
    getNavigationStats
  }
}