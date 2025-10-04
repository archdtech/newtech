// Main App component for MVP testing

import React, { useState, useEffect } from 'react';
import { useFlowManager } from './lib/flows';
import { useNavigation } from './lib/navigation';
import { demoUsers, demoCart } from './lib/data';

// Import page components
import WelcomeStep from './pages/onboarding/WelcomeStep';
import FeaturesTour from './pages/onboarding/FeaturesTour';
import Dashboard from './pages/dashboard/Dashboard';
import ItemDetail from './pages/items/ItemDetail';
import AIAssistant from './pages/ai/AIAssistant';

// Import UI components
import { Button } from './components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/Card';

type PageType = 'welcome' | 'features' | 'dashboard' | 'item-detail' | 'ai-assistant' | 'browse' | 'search' | 'cart' | 'profile';

interface AppState {
  currentPage: PageType;
  currentUser: any;
  cart: any;
  onboardingCompleted: boolean;
  flowStep: number;
  itemId: string | null;
  searchQuery: string;
}

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    currentPage: 'welcome',
    currentUser: demoUsers[0],
    cart: demoCart,
    onboardingCompleted: false,
    flowStep: 0,
    itemId: null,
    searchQuery: ''
  });

  const flowManager = useFlowManager();
  const navigation = useNavigation();

  // Initialize flow
  useEffect(() => {
    if (!state.onboardingCompleted) {
      flowManager.startFlow('flow_1', { user: state.currentUser });
    }
  }, [state.onboardingCompleted, state.currentUser, flowManager]);

  const navigate = (path: string) => {
    if (path === -1) {
      // Go back
      const previousPage = getPreviousPage();
      if (previousPage) {
        setState(prev => ({ ...prev, currentPage: previousPage }));
      }
      return;
    }

    // Parse path
    if (path.startsWith('/item/')) {
      const itemId = path.split('/')[2];
      setState(prev => ({ 
        ...prev, 
        currentPage: 'item-detail', 
        itemId 
      }));
    } else if (path.startsWith('/search')) {
      const params = new URLSearchParams(path.split('?')[1] || '');
      const query = params.get('q') || '';
      setState(prev => ({ 
        ...prev, 
        currentPage: 'search', 
        searchQuery: query 
      }));
    } else if (path.startsWith('/ai-assistant')) {
      setState(prev => ({ ...prev, currentPage: 'ai-assistant' }));
    } else if (path.startsWith('/dashboard')) {
      setState(prev => ({ ...prev, currentPage: 'dashboard' }));
    } else if (path.startsWith('/browse')) {
      setState(prev => ({ ...prev, currentPage: 'browse' }));
    } else if (path.startsWith('/cart')) {
      setState(prev => ({ ...prev, currentPage: 'cart' }));
    } else if (path.startsWith('/profile')) {
      setState(prev => ({ ...prev, currentPage: 'profile' }));
    }
  };

  const getPreviousPage = (): PageType | null => {
    const pageHistory: PageType[] = ['welcome', 'features', 'dashboard', 'item-detail', 'ai-assistant'];
    const currentIndex = pageHistory.indexOf(state.currentPage);
    return currentIndex > 0 ? pageHistory[currentIndex - 1] : null;
  };

  const handleOnboardingNext = () => {
    const nextStep = flowManager.nextStep();
    if (nextStep) {
      setState(prev => ({ ...prev, flowStep: prev.flowStep + 1 }));
      
      // Update current page based on step
      if (nextStep.component === 'WelcomeStep') {
        setState(prev => ({ ...prev, currentPage: 'welcome' }));
      } else if (nextStep.component === 'FeaturesTour') {
        setState(prev => ({ ...prev, currentPage: 'features' }));
      } else if (nextStep.component === 'Dashboard') {
        setState(prev => ({ 
          ...prev, 
          currentPage: 'dashboard',
          onboardingCompleted: true 
        }));
      }
    }
  };

  const handleOnboardingPrevious = () => {
    const previousStep = flowManager.previousStep();
    if (previousStep) {
      setState(prev => ({ ...prev, flowStep: Math.max(0, prev.flowStep - 1) }));
      
      // Update current page based on step
      if (previousStep.component === 'WelcomeStep') {
        setState(prev => ({ ...prev, currentPage: 'welcome' }));
      } else if (previousStep.component === 'FeaturesTour') {
        setState(prev => ({ ...prev, currentPage: 'features' }));
      }
    }
  };

  const handleAddToCart = (itemId: string, quantity: number) => {
    // Mock add to cart functionality
    console.log('Added to cart:', itemId, quantity);
    setState(prev => ({ ...prev, currentPage: 'cart' }));
  };

  const handleSaveToList = (itemId: string) => {
    // Mock save to list functionality
    console.log('Saved to list:', itemId);
  };

  const renderCurrentPage = () => {
    switch (state.currentPage) {
      case 'welcome':
        return (
          <WelcomeStep
            onNext={handleOnboardingNext}
            userName={state.currentUser.name}
          />
        );
      
      case 'features':
        return (
          <FeaturesTour
            onNext={handleOnboardingNext}
            onPrevious={handleOnboardingPrevious}
          />
        );
      
      case 'dashboard':
        return (
          <Dashboard
            onNavigate={navigate}
          />
        );
      
      case 'item-detail':
        return (
          <ItemDetail
            itemId={state.itemId || ''}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onSaveToList={handleSaveToList}
          />
        );
      
      case 'ai-assistant':
        return (
          <AIAssistant
            onNavigate={navigate}
          />
        );
      
      case 'browse':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Card className="max-w-md w-full">
              <CardHeader>
                <CardTitle>Browse Page</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Browse functionality coming soon!</p>
                <Button onClick={() => navigate('/dashboard')}>
                  Back to Dashboard
                </Button>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'search':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Card className="max-w-md w-full">
              <CardHeader>
                <CardTitle>Search Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Searching for: "{state.searchQuery}"
                </p>
                <p className="text-gray-600 mb-4">Search functionality coming soon!</p>
                <Button onClick={() => navigate('/dashboard')}>
                  Back to Dashboard
                </Button>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'cart':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Card className="max-w-md w-full">
              <CardHeader>
                <CardTitle>Shopping Cart</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Cart functionality coming soon!</p>
                <Button onClick={() => navigate('/dashboard')}>
                  Back to Dashboard
                </Button>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'profile':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Card className="max-w-md w-full">
              <CardHeader>
                <CardTitle>Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Profile functionality coming soon!</p>
                <Button onClick={() => navigate('/dashboard')}>
                  Back to Dashboard
                </Button>
              </CardContent>
            </Card>
          </div>
        );
      
      default:
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Card className="max-w-md w-full">
              <CardHeader>
                <CardTitle>Page Not Found</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">This page is not available yet.</p>
                <Button onClick={() => navigate('/dashboard')}>
                  Back to Dashboard
                </Button>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="App">
      {renderCurrentPage()}
      
      {/* Debug Panel - Only visible in development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-black bg-opacity-75 text-white p-4 rounded-lg text-xs max-w-xs">
          <div className="font-semibold mb-2">Debug Info</div>
          <div>Current Page: {state.currentPage}</div>
          <div>Flow Step: {state.flowStep}</div>
          <div>Onboarding: {state.onboardingCompleted ? 'Complete' : 'In Progress'}</div>
          <div className="mt-2 space-y-1">
            <Button 
              size="sm" 
              variant="outline" 
              fullWidth
              onClick={() => navigate('/dashboard')}
            >
              Dashboard
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              fullWidth
              onClick={() => navigate('/ai-assistant')}
            >
              AI Assistant
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              fullWidth
              onClick={() => navigate('/item/item_1')}
            >
              Sample Item
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;