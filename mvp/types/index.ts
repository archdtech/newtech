// Core types for MVP user flow testing

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  preferences: UserPreferences;
  onboardingCompleted: boolean;
  joinDate: string;
  subscriptionTier: 'free' | 'premium' | 'enterprise';
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  notifications: NotificationSettings;
  interests: string[];
  goals: Goal[];
  privacy: PrivacySettings;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  frequency: 'real-time' | 'daily' | 'weekly';
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  target: number;
  current: number;
  deadline: string;
  priority: 'low' | 'medium' | 'high';
}

export interface PrivacySettings {
  dataSharing: boolean;
  analytics: boolean;
  marketing: boolean;
  profileVisibility: 'public' | 'friends' | 'private';
}

export interface Item {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory: string;
  price: number;
  currency: string;
  images: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  recommendations: string[];
  details: ItemDetails;
  seller: Seller;
}

export interface ItemDetails {
  specifications: Record<string, string>;
  features: string[];
  dimensions: {
    width: number;
    height: number;
    depth: number;
    weight: number;
  };
  materials: string[];
  warranty: string;
  shipping: ShippingInfo;
}

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  responseTime: string;
}

export interface ShippingInfo {
  free: boolean;
  cost: number;
  estimatedDelivery: string;
  methods: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  subcategories: Subcategory[];
  itemCount: number;
  featured: boolean;
}

export interface Subcategory {
  id: string;
  name: string;
  description: string;
  itemCount: number;
}

export interface SearchFilters {
  category?: string;
  subcategory?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  rating?: number;
  inStock?: boolean;
  featured?: boolean;
  tags?: string[];
  sortBy?: 'relevance' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface SearchResult {
  items: Item[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  filters: SearchFilters;
  suggestions: string[];
}

export interface CartItem extends Item {
  quantity: number;
  addedAt: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
  total: number;
  currency: string;
  updatedAt: string;
}

export interface SavedList {
  id: string;
  name: string;
  description: string;
  items: Item[];
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  currency: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber?: string;
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'bank';
  lastFour?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

export interface AIConversation {
  id: string;
  messages: AIMessage[];
  context: AIContext;
  suggestions: AISuggestion[];
  createdAt: string;
  updatedAt: string;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  attachments?: string[];
  actions?: AIAction[];
}

export interface AIContext {
  currentFlow: string;
  userPreferences: UserPreferences;
  recentActivity: string[];
  currentItems: Item[];
}

export interface AISuggestion {
  id: string;
  type: 'item' | 'action' | 'information';
  title: string;
  description: string;
  data?: any;
  priority: number;
}

export interface AIAction {
  id: string;
  type: 'search' | 'filter' | 'save' | 'share' | 'navigate';
  label: string;
  data?: any;
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  type: 'welcome' | 'features' | 'preferences' | 'goals' | 'completion';
  component: string;
  required: boolean;
  completed: boolean;
}

export interface UserFlow {
  id: string;
  name: string;
  description: string;
  steps: FlowStep[];
  entryPoints: string[];
  exitPoints: string[];
  estimatedTime: number;
}

export interface FlowStep {
  id: string;
  name: string;
  type: 'screen' | 'action' | 'decision';
  component: string;
  nextSteps: string[];
  conditions?: FlowCondition[];
  data?: any;
}

export interface FlowCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than';
  value: any;
  nextStep: string;
}

export interface NavigationState {
  currentFlow: string;
  currentStep: string;
  history: NavigationEntry[];
  canGoBack: boolean;
  canGoForward: boolean;
}

export interface NavigationEntry {
  path: string;
  timestamp: string;
  data?: any;
}

export interface UIState {
  loading: boolean;
  error: string | null;
  sidebarOpen: boolean;
  modalOpen: boolean;
  toast: Toast | null;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration: number;
  action?: ToastAction;
}

export interface ToastAction {
  label: string;
  action: () => void;
}

export interface AnalyticsEvent {
  name: string;
  properties: Record<string, any>;
  timestamp: string;
  userId?: string;
  sessionId: string;
}

export interface TestSession {
  id: string;
  userId: string;
  startTime: string;
  endTime?: string;
  flows: string[];
  events: AnalyticsEvent[];
  feedback: TestFeedback;
}

export interface TestFeedback {
  overallRating: number;
  easeOfUse: number;
  navigationClarity: number;
  contentRelevance: number;
  comments: string;
  wouldRecommend: boolean;
}