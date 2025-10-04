// Navigation logic for MVP testing

import { NavigationState, NavigationEntry } from '../types';

export interface NavigationOptions {
  replace?: boolean;
  state?: any;
  preserveScroll?: boolean;
}

class NavigationManager {
  private navigationHistory: NavigationEntry[] = [];
  private currentIndex: number = -1;
  private currentState: NavigationState = {
    currentFlow: '',
    currentStep: '',
    history: [],
    canGoBack: false,
    canGoForward: false
  };

  navigate(path: string, options: NavigationOptions = {}): void {
    const entry: NavigationEntry = {
      path,
      timestamp: new Date().toISOString(),
      data: options.state
    };

    if (options.replace && this.currentIndex >= 0) {
      // Replace current entry
      this.navigationHistory[this.currentIndex] = entry;
    } else {
      // Add new entry
      if (options.replace === false) {
        // Remove any entries after current index
        this.navigationHistory = this.navigationHistory.slice(0, this.currentIndex + 1);
      }
      
      this.navigationHistory.push(entry);
      this.currentIndex++;
    }

    this.updateState();
  }

  goBack(): boolean {
    if (this.canGoBack()) {
      this.currentIndex--;
      this.updateState();
      return true;
    }
    return false;
  }

  goForward(): boolean {
    if (this.canGoForward()) {
      this.currentIndex++;
      this.updateState();
      return true;
    }
    return false;
  }

  canGoBack(): boolean {
    return this.currentIndex > 0;
  }

  canGoForward(): boolean {
    return this.currentIndex < this.navigationHistory.length - 1;
  }

  getCurrentPath(): string {
    if (this.currentIndex >= 0 && this.currentIndex < this.navigationHistory.length) {
      return this.navigationHistory[this.currentIndex].path;
    }
    return '/';
  }

  getCurrentEntry(): NavigationEntry | null {
    if (this.currentIndex >= 0 && this.currentIndex < this.navigationHistory.length) {
      return this.navigationHistory[this.currentIndex];
    }
    return null;
  }

  getNavigationState(): NavigationState {
    return { ...this.currentState };
  }

  getHistory(): NavigationEntry[] {
    return [...this.navigationHistory];
  }

  clearHistory(): void {
    this.navigationHistory = [];
    this.currentIndex = -1;
    this.updateState();
  }

  reset(): void {
    this.clearHistory();
    this.navigate('/');
  }

  private updateState(): void {
    this.currentState = {
      currentFlow: this.getCurrentFlow(),
      currentStep: this.getCurrentStep(),
      history: this.navigationHistory.slice(0, this.currentIndex + 1),
      canGoBack: this.canGoBack(),
      canGoForward: this.canGoForward()
    };
  }

  private getCurrentFlow(): string {
    const entry = this.getCurrentEntry();
    return entry?.data?.flowId || '';
  }

  private getCurrentStep(): string {
    const entry = this.getCurrentEntry();
    return entry?.data?.stepId || '';
  }
}

// Navigation utilities
export const createNavigationPath = (component: string, params?: Record<string, any>): string => {
  const queryString = params ? new URLSearchParams(params).toString() : '';
  return queryString ? `/${component}?${queryString}` : `/${component}`;
};

export const parseNavigationPath = (path: string): { component: string; params: Record<string, any> } => {
  const [component, queryString] = path.split('?');
  const params: Record<string, any> = {};
  
  if (queryString) {
    const urlParams = new URLSearchParams(queryString);
    urlParams.forEach((value, key) => {
      params[key] = value;
    });
  }
  
  return { component: component.replace(/^\//, ''), params };
};

export const getBreadcrumbs = (navigationHistory: NavigationEntry[]): Array<{ label: string; path: string }> => {
  return navigationHistory.map((entry, index) => ({
    label: entry.data?.title || entry.path,
    path: entry.path
  }));
};

export const isNavigationAllowed = (fromPath: string, toPath: string, userPermissions?: string[]): boolean => {
  // Define protected routes
  const protectedRoutes = ['/admin', '/settings', '/profile'];
  const adminRoutes = ['/admin'];
  
  // Check if destination is protected
  if (protectedRoutes.some(route => toPath.startsWith(route))) {
    // Check if user has admin permissions for admin routes
    if (adminRoutes.some(route => toPath.startsWith(route))) {
      return userPermissions?.includes('admin') || false;
    }
    
    // Check if user is authenticated for other protected routes
    return userPermissions?.includes('authenticated') || false;
  }
  
  return true;
};

// React hook for navigation
export const useNavigation = () => {
  const navigationManager = new NavigationManager();

  return {
    navigate: navigationManager.navigate.bind(navigationManager),
    goBack: navigationManager.goBack.bind(navigationManager),
    goForward: navigationManager.goForward.bind(navigationManager),
    canGoBack: navigationManager.canGoBack.bind(navigationManager),
    canGoForward: navigationManager.canGoForward.bind(navigationManager),
    getCurrentPath: navigationManager.getCurrentPath.bind(navigationManager),
    getCurrentEntry: navigationManager.getCurrentEntry.bind(navigationManager),
    getNavigationState: navigationManager.getNavigationState.bind(navigationManager),
    getHistory: navigationManager.getHistory.bind(navigationManager),
    clearHistory: navigationManager.clearHistory.bind(navigationManager),
    reset: navigationManager.reset.bind(navigationManager)
  };
};

// Route definitions for the MVP
export const ROUTES = {
  LANDING: '/',
  SIGNUP: '/signup',
  SIGNIN: '/signin',
  ONBOARDING: '/onboarding',
  DASHBOARD: '/dashboard',
  BROWSE: '/browse',
  SEARCH: '/search',
  ITEM_DETAIL: '/item/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  SAVED_LISTS: '/saved-lists',
  ORDERS: '/orders',
  AI_ASSISTANT: '/ai-assistant',
  HELP: '/help',
  ABOUT: '/about'
} as const;

// Route helpers
export const getItemDetailPath = (itemId: string): string => {
  return `/item/${itemId}`;
};

export const getSearchPath = (query: string, filters?: Record<string, any>): string => {
  const params = new URLSearchParams({ q: query });
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value));
      }
    });
  }
  return `/search?${params.toString()}`;
};

export const getBrowsePath = (category?: string, subcategory?: string): string => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (subcategory) params.append('subcategory', subcategory);
  const queryString = params.toString();
  return queryString ? `/browse?${queryString}` : '/browse';
};

export default NavigationManager;