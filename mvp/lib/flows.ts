// Flow management for MVP testing

import { UserFlow, FlowStep, NavigationState, NavigationEntry } from '../types';
import { demoUserFlows } from './data';

class FlowManager {
  private currentFlow: UserFlow | null = null;
  private currentStep: FlowStep | null = null;
  private navigationHistory: NavigationEntry[] = [];
  private flowData: Record<string, any> = {};

  startFlow(flowId: string, initialData?: any): void {
    const flow = demoUserFlows.find(f => f.id === flowId);
    if (!flow) {
      throw new Error(`Flow with id ${flowId} not found`);
    }

    this.currentFlow = flow;
    this.currentStep = flow.steps[0];
    this.flowData = initialData || {};
    
    this.addToHistory(flow.steps[0].component, { flowId, stepId: flow.steps[0].id });
  }

  nextStep(action?: string, data?: any): FlowStep | null {
    if (!this.currentStep || !this.currentFlow) {
      return null;
    }

    let nextStepId: string | undefined;

    if (this.currentStep.conditions && action) {
      // Find next step based on conditions
      const condition = this.currentStep.conditions.find(c => 
        this.evaluateCondition(c, data || {})
      );
      if (condition) {
        nextStepId = condition.nextStep;
      }
    } else if (this.currentStep.nextSteps.length > 0) {
      // Default to first next step
      nextStepId = this.currentStep.nextSteps[0];
    }

    if (!nextStepId) {
      return null; // End of flow
    }

    const nextStep = this.currentFlow.steps.find(s => s.id === nextStepId);
    if (!nextStep) {
      return null;
    }

    // Update flow data
    if (data) {
      this.flowData = { ...this.flowData, ...data };
    }

    this.currentStep = nextStep;
    this.addToHistory(nextStep.component, { 
      flowId: this.currentFlow.id, 
      stepId: nextStep.id,
      action,
      data 
    });

    return nextStep;
  }

  previousStep(): FlowStep | null {
    if (this.navigationHistory.length < 2) {
      return null;
    }

    // Remove current entry
    this.navigationHistory.pop();
    
    // Get previous entry
    const previousEntry = this.navigationHistory[this.navigationHistory.length - 1];
    if (!previousEntry) {
      return null;
    }

    const previousStep = this.currentFlow?.steps.find(s => s.component === previousEntry.path);
    if (previousStep) {
      this.currentStep = previousStep;
    }

    return previousStep || null;
  }

  getCurrentFlow(): UserFlow | null {
    return this.currentFlow;
  }

  getCurrentStep(): FlowStep | null {
    return this.currentStep;
  }

  getNavigationState(): NavigationState {
    return {
      currentFlow: this.currentFlow?.id || '',
      currentStep: this.currentStep?.id || '',
      history: this.navigationHistory,
      canGoBack: this.navigationHistory.length > 1,
      canGoForward: false
    };
  }

  getFlowData(): Record<string, any> {
    return this.flowData;
  }

  updateFlowData(data: Record<string, any>): void {
    this.flowData = { ...this.flowData, ...data };
  }

  resetFlow(): void {
    this.currentFlow = null;
    this.currentStep = null;
    this.navigationHistory = [];
    this.flowData = {};
  }

  private evaluateCondition(condition: any, data: any): boolean {
    const { field, operator, value } = condition;
    const fieldValue = data[field] || this.flowData[field];

    switch (operator) {
      case 'equals':
        return fieldValue === value;
      case 'not_equals':
        return fieldValue !== value;
      case 'contains':
        return String(fieldValue).includes(value);
      case 'greater_than':
        return Number(fieldValue) > Number(value);
      case 'less_than':
        return Number(fieldValue) < Number(value);
      default:
        return false;
    }
  }

  private addToHistory(path: string, data?: any): void {
    const entry: NavigationEntry = {
      path,
      timestamp: new Date().toISOString(),
      data
    };

    this.navigationHistory.push(entry);
  }
}

// React hook for flow management
export const useFlowManager = () => {
  const flowManager = new FlowManager();

  return {
    startFlow: flowManager.startFlow.bind(flowManager),
    nextStep: flowManager.nextStep.bind(flowManager),
    previousStep: flowManager.previousStep.bind(flowManager),
    getCurrentFlow: flowManager.getCurrentFlow.bind(flowManager),
    getCurrentStep: flowManager.getCurrentStep.bind(flowManager),
    getNavigationState: flowManager.getNavigationState.bind(flowManager),
    getFlowData: flowManager.getFlowData.bind(flowManager),
    updateFlowData: flowManager.updateFlowData.bind(flowManager),
    resetFlow: flowManager.resetFlow.bind(flowManager)
  };
};

// Flow utilities
export const getFlowProgress = (flowId: string, currentStepId: string): number => {
  const flow = demoUserFlows.find(f => f.id === flowId);
  if (!flow) return 0;

  const currentStepIndex = flow.steps.findIndex(s => s.id === currentStepId);
  return currentStepIndex >= 0 ? ((currentStepIndex + 1) / flow.steps.length) * 100 : 0;
};

export const getFlowStepById = (flowId: string, stepId: string): FlowStep | null => {
  const flow = demoUserFlows.find(f => f.id === flowId);
  if (!flow) return null;

  return flow.steps.find(s => s.id === stepId) || null;
};

export const getAvailableFlows = (): UserFlow[] => {
  return demoUserFlows;
};

export const getFlowEntryPoints = (flowId: string): string[] => {
  const flow = demoUserFlows.find(f => f.id === flowId);
  return flow?.entryPoints || [];
};

export const getFlowExitPoints = (flowId: string): string[] => {
  const flow = demoUserFlows.find(f => f.id === flowId);
  return flow?.exitPoints || [];
};

export default FlowManager;