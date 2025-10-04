// Demo data generation for MVP testing

import { 
  User, 
  Item, 
  Category, 
  Cart, 
  SavedList, 
  Order, 
  AIConversation,
  OnboardingStep,
  UserFlow,
  Goal,
  Address,
  PaymentMethod
} from '../types';

// Helper functions
const generateId = () => Math.random().toString(36).substr(2, 9);
const randomChoice = <T>(array: T[]): T => array[Math.floor(Math.random() * array.length)];
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min: number, max: number) => Math.random() * (max - min) + min;

// Demo user data
export const demoUsers: User[] = [
  {
    id: 'user_1',
    name: 'Sarah Chen',
    email: 'sarah.chen@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    preferences: {
      theme: 'light',
      language: 'en',
      notifications: {
        email: true,
        push: true,
        sms: false,
        frequency: 'daily'
      },
      interests: ['technology', 'finance', 'health', 'travel'],
      goals: [
        {
          id: 'goal_1',
          title: 'Build Emergency Fund',
          description: 'Save 6 months of expenses',
          category: 'finance',
          target: 30000,
          current: 12000,
          deadline: '2024-12-31',
          priority: 'high'
        },
        {
          id: 'goal_2',
          title: 'Learn New Skills',
          description: 'Complete 3 online courses',
          category: 'personal',
          target: 3,
          current: 1,
          deadline: '2024-09-30',
          priority: 'medium'
        }
      ],
      privacy: {
        dataSharing: false,
        analytics: true,
        marketing: false,
        profileVisibility: 'private'
      }
    },
    onboardingCompleted: true,
    joinDate: '2024-01-15',
    subscriptionTier: 'premium'
  },
  {
    id: 'user_2',
    name: 'Marcus Johnson',
    email: 'marcus.j@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    preferences: {
      theme: 'dark',
      language: 'en',
      notifications: {
        email: false,
        push: true,
        sms: true,
        frequency: 'real-time'
      },
      interests: ['sports', 'gaming', 'music', 'food'],
      goals: [
        {
          id: 'goal_3',
          title: 'Fitness Journey',
          description: 'Lose 20 pounds and run 5K',
          category: 'health',
          target: 20,
          current: 8,
          deadline: '2024-08-31',
          priority: 'high'
        }
      ],
      privacy: {
        dataSharing: true,
        analytics: true,
        marketing: true,
        profileVisibility: 'public'
      }
    },
    onboardingCompleted: false,
    joinDate: '2024-03-10',
    subscriptionTier: 'free'
  }
];

// Demo categories
export const demoCategories: Category[] = [
  {
    id: 'cat_1',
    name: 'Electronics',
    description: 'Latest gadgets and technology',
    icon: '💻',
    subcategories: [
      { id: 'sub_1_1', name: 'Smartphones', description: 'Mobile devices', itemCount: 245 },
      { id: 'sub_1_2', name: 'Laptops', description: 'Portable computers', itemCount: 189 },
      { id: 'sub_1_3', name: 'Audio', description: 'Headphones and speakers', itemCount: 156 },
      { id: 'sub_1_4', name: 'Smart Home', description: 'IoT devices', itemCount: 98 }
    ],
    itemCount: 688,
    featured: true
  },
  {
    id: 'cat_2',
    name: 'Home & Garden',
    description: 'Furniture and home improvement',
    icon: '🏠',
    subcategories: [
      { id: 'sub_2_1', name: 'Furniture', description: 'Tables, chairs, and more', itemCount: 412 },
      { id: 'sub_2_2', name: 'Decor', description: 'Home decorations', itemCount: 287 },
      { id: 'sub_2_3', name: 'Kitchen', description: 'Cooking and dining', itemCount: 334 },
      { id: 'sub_2_4', name: 'Garden', description: 'Outdoor and garden tools', itemCount: 156 }
    ],
    itemCount: 1189,
    featured: true
  },
  {
    id: 'cat_3',
    name: 'Fashion',
    description: 'Clothing and accessories',
    icon: '👕',
    subcategories: [
      { id: 'sub_3_1', name: "Men's Clothing", description: "Men's apparel", itemCount: 567 },
      { id: 'sub_3_2', name: "Women's Clothing", description: "Women's apparel", itemCount: 723 },
      { id: 'sub_3_3', name: 'Shoes', description: 'Footwear for all', itemCount: 445 },
      { id: 'sub_3_4', name: 'Accessories', description: 'Bags, watches, and more', itemCount: 234 }
    ],
    itemCount: 1969,
    featured: false
  },
  {
    id: 'cat_4',
    name: 'Sports & Outdoors',
    description: 'Equipment for active lifestyle',
    icon: '⚽',
    subcategories: [
      { id: 'sub_4_1', name: 'Fitness', description: 'Exercise equipment', itemCount: 289 },
      { id: 'sub_4_2', name: 'Outdoor Gear', description: 'Camping and hiking', itemCount: 198 },
      { id: 'sub_4_3', name: 'Team Sports', description: 'Equipment for team sports', itemCount: 145 },
      { id: 'sub_4_4', name: 'Water Sports', description: 'Swimming and water activities', itemCount: 87 }
    ],
    itemCount: 719,
    featured: false
  }
];

// Demo items
export const generateDemoItems = (count: number): Item[] => {
  const itemTemplates = [
    {
      title: 'Wireless Noise-Canceling Headphones',
      description: 'Premium sound quality with active noise cancellation',
      category: 'Electronics',
      subcategory: 'Audio',
      basePrice: 299.99,
      features: ['Active Noise Cancellation', '30-hour battery life', 'Premium sound', 'Comfortable fit']
    },
    {
      title: 'Smart Home Security Camera',
      description: '1080p HD video with night vision and motion detection',
      category: 'Electronics',
      subcategory: 'Smart Home',
      basePrice: 149.99,
      features: ['1080p HD video', 'Night vision', 'Motion detection', 'Two-way audio']
    },
    {
      title: 'Ergonomic Office Chair',
      description: 'Comfortable lumbar support for long work sessions',
      category: 'Home & Garden',
      subcategory: 'Furniture',
      basePrice: 449.99,
      features: ['Lumbar support', 'Adjustable height', 'Breathable mesh', '5-year warranty']
    },
    {
      title: 'Professional Yoga Mat',
      description: 'Non-slip surface with extra cushioning',
      category: 'Sports & Outdoors',
      subcategory: 'Fitness',
      basePrice: 79.99,
      features: ['Non-slip surface', 'Extra cushioning', 'Eco-friendly materials', 'Carrying strap']
    },
    {
      title: 'Designer Leather Wallet',
      description: 'Genuine leather with RFID protection',
      category: 'Fashion',
      subcategory: 'Accessories',
      basePrice: 89.99,
      features: ['Genuine leather', 'RFID protection', 'Multiple card slots', 'Slim design']
    }
  ];

  const items: Item[] = [];
  
  for (let i = 0; i < count; i++) {
    const template = randomChoice(itemTemplates);
    const category = demoCategories.find(cat => cat.name === template.category);
    const subcategory = category?.subcategories.find(sub => sub.name === template.subcategory);
    
    items.push({
      id: `item_${i + 1}`,
      title: template.title,
      description: template.description,
      category: template.category,
      subcategory: template.subcategory,
      price: template.basePrice + randomFloat(-20, 50),
      currency: 'USD',
      images: [
        `https://images.unsplash.com/photo-${randomInt(1500000000, 1600000000)}?w=400&h=400&fit=crop`,
        `https://images.unsplash.com/photo-${randomInt(1500000000, 1600000000)}?w=400&h=400&fit=crop`,
        `https://images.unsplash.com/photo-${randomInt(1500000000, 1600000000)}?w=400&h=400&fit=crop`
      ],
      tags: template.features.slice(0, 3),
      rating: randomFloat(3.5, 5.0),
      reviewCount: randomInt(10, 500),
      inStock: Math.random() > 0.1,
      featured: Math.random() > 0.7,
      recommendations: [],
      details: {
        specifications: {
          'Brand': randomChoice(['TechPro', 'SmartHome', 'ComfortPlus', 'FitLife', 'StyleCo']),
          'Model': `Model-${randomInt(100, 999)}`,
          'Color': randomChoice(['Black', 'White', 'Blue', 'Red', 'Green']),
          'Weight': `${randomInt(1, 10)} lbs`,
          'Dimensions': `${randomInt(10, 30)} x ${randomInt(10, 30)} x ${randomInt(5, 15)} inches`
        },
        features: template.features,
        dimensions: {
          width: randomInt(10, 30),
          height: randomInt(10, 30),
          depth: randomInt(5, 15),
          weight: randomInt(1, 10)
        },
        materials: randomChoice(['Plastic', 'Metal', 'Wood', 'Fabric', 'Leather', 'Glass']),
        warranty: `${randomInt(1, 5)} year warranty`,
        shipping: {
          free: Math.random() > 0.5,
          cost: Math.random() > 0.5 ? 0 : randomFloat(5.99, 15.99),
          estimatedDelivery: `${randomInt(3, 7)} business days`,
          methods: ['Standard Shipping', 'Express Shipping', 'Overnight']
        }
      },
      seller: {
        id: `seller_${randomInt(1, 10)}`,
        name: randomChoice(['TechStore', 'HomeDepot', 'FashionHub', 'SportsWorld', 'GadgetShop']),
        avatar: `https://images.unsplash.com/photo-${randomInt(1500000000, 1600000000)}?w=50&h=50&fit=crop&crop=face`,
        rating: randomFloat(4.0, 5.0),
        reviewCount: randomInt(50, 1000),
        verified: Math.random() > 0.3,
        responseTime: `${randomInt(1, 24)} hours`
      }
    });
  }
  
  return items;
};

export const demoItems = generateDemoItems(50);

// Demo cart
export const demoCart: Cart = {
  id: 'cart_1',
  items: [
    {
      ...demoItems[0],
      quantity: 1,
      addedAt: '2024-06-17T10:30:00Z'
    },
    {
      ...demoItems[1],
      quantity: 2,
      addedAt: '2024-06-17T11:15:00Z'
    }
  ],
  total: 599.97,
  currency: 'USD',
  updatedAt: '2024-06-17T11:15:00Z'
};

// Demo saved lists
export const demoSavedLists: SavedList[] = [
  {
    id: 'list_1',
    name: 'Wishlist',
    description: 'Items I want to buy later',
    items: demoItems.slice(0, 5),
    isPublic: false,
    createdAt: '2024-06-01T10:00:00Z',
    updatedAt: '2024-06-15T14:30:00Z'
  },
  {
    id: 'list_2',
    name: 'Gift Ideas',
    description: 'Potential gifts for friends and family',
    items: demoItems.slice(5, 10),
    isPublic: true,
    createdAt: '2024-05-20T09:00:00Z',
    updatedAt: '2024-06-10T16:45:00Z'
  }
];

// Demo orders
export const demoOrders: Order[] = [
  {
    id: 'order_1',
    items: [
      {
        ...demoItems[2],
        quantity: 1,
        addedAt: '2024-06-10T09:00:00Z'
      }
    ],
    total: 449.99,
    currency: 'USD',
    status: 'delivered',
    shippingAddress: {
      id: 'addr_1',
      type: 'home',
      street: '123 Main St',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA',
      isDefault: true
    },
    paymentMethod: {
      id: 'pm_1',
      type: 'card',
      lastFour: '4242',
      brand: 'Visa',
      expiryMonth: 12,
      expiryYear: 2025,
      isDefault: true
    },
    createdAt: '2024-06-10T09:00:00Z',
    estimatedDelivery: '2024-06-15T18:00:00Z',
    trackingNumber: '1Z999AA10123456784'
  }
];

// Demo addresses
export const demoAddresses: Address[] = [
  {
    id: 'addr_1',
    type: 'home',
    street: '123 Main St',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94102',
    country: 'USA',
    isDefault: true
  },
  {
    id: 'addr_2',
    type: 'work',
    street: '456 Tech Blvd',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    country: 'USA',
    isDefault: false
  }
];

// Demo payment methods
export const demoPaymentMethods: PaymentMethod[] = [
  {
    id: 'pm_1',
    type: 'card',
    lastFour: '4242',
    brand: 'Visa',
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true
  },
  {
    id: 'pm_2',
    type: 'paypal',
    isDefault: false
  }
];

// Demo AI conversation
export const demoAIConversation: AIConversation = {
  id: 'conv_1',
  messages: [
    {
      id: 'msg_1',
      role: 'assistant',
      content: 'Hi Sarah! I\'m here to help you find exactly what you\'re looking for. What can I assist you with today?',
      timestamp: '2024-06-17T10:00:00Z'
    },
    {
      id: 'msg_2',
      role: 'user',
      content: 'I\'m looking for a good pair of noise-canceling headphones for my daily commute.',
      timestamp: '2024-06-17T10:01:00Z'
    },
    {
      id: 'msg_3',
      role: 'assistant',
      content: 'Based on your preferences and budget, I\'d recommend the Wireless Noise-Canceling Headphones. They have excellent sound quality and 30-hour battery life, perfect for long commutes. Would you like to see the details?',
      timestamp: '2024-06-17T10:01:30Z',
      actions: [
        {
          id: 'action_1',
          type: 'navigate',
          label: 'View Details',
          data: { itemId: 'item_1' }
        },
        {
          id: 'action_2',
          type: 'search',
          label: 'See Similar',
          data: { category: 'Audio', features: ['noise-canceling'] }
        }
      ]
    }
  ],
  context: {
    currentFlow: 'product_discovery',
    userPreferences: demoUsers[0].preferences,
    recentActivity: ['viewed_headphones', 'searched_audio'],
    currentItems: [demoItems[0]]
  },
  suggestions: [
    {
      id: 'sugg_1',
      type: 'item',
      title: 'Premium Earbuds',
      description: 'Compact alternative with great sound',
      data: { itemId: 'item_45' },
      priority: 1
    },
    {
      id: 'sugg_2',
      type: 'action',
      title: 'Compare Products',
      description: 'See side-by-side comparison',
      priority: 2
    }
  ],
  createdAt: '2024-06-17T10:00:00Z',
  updatedAt: '2024-06-17T10:01:30Z'
};

// Demo onboarding steps
export const demoOnboardingSteps: OnboardingStep[] = [
  {
    id: 'step_1',
    title: 'Welcome to Life OS',
    description: 'Your intelligent personal assistant is ready to help you organize your life',
    type: 'welcome',
    component: 'WelcomeStep',
    required: true,
    completed: false
  },
  {
    id: 'step_2',
    title: 'Discover Features',
    description: 'Learn how our AI can help you make better decisions',
    type: 'features',
    component: 'FeaturesTour',
    required: true,
    completed: false
  },
  {
    id: 'step_3',
    title: 'Personalize Your Experience',
    description: 'Tell us about your interests and preferences',
    type: 'preferences',
    component: 'PreferencesSetup',
    required: true,
    completed: false
  },
  {
    id: 'step_4',
    title: 'Set Your Goals',
    description: 'What would you like to achieve?',
    type: 'goals',
    component: 'GoalsSetup',
    required: false,
    completed: false
  },
  {
    id: 'step_5',
    title: 'You\'re All Set!',
    description: 'Start exploring your personalized dashboard',
    type: 'completion',
    component: 'CompletionStep',
    required: true,
    completed: false
  }
];

// Demo user flows
export const demoUserFlows: UserFlow[] = [
  {
    id: 'flow_1',
    name: 'First-Time User Journey',
    description: 'Complete onboarding and first interaction',
    steps: [
      {
        id: 'flow1_step1',
        name: 'Landing Page',
        type: 'screen',
        component: 'LandingPage',
        nextSteps: ['flow1_step2']
      },
      {
        id: 'flow1_step2',
        name: 'Sign Up',
        type: 'action',
        component: 'SignUp',
        nextSteps: ['flow1_step3']
      },
      {
        id: 'flow1_step3',
        name: 'Onboarding',
        type: 'screen',
        component: 'OnboardingFlow',
        nextSteps: ['flow1_step4']
      },
      {
        id: 'flow1_step4',
        name: 'Dashboard',
        type: 'screen',
        component: 'Dashboard',
        nextSteps: ['flow1_step5']
      },
      {
        id: 'flow1_step5',
        name: 'AI Assistant',
        type: 'screen',
        component: 'AIAssistant',
        nextSteps: []
      }
    ],
    entryPoints: ['LandingPage'],
    exitPoints: ['AIAssistant'],
    estimatedTime: 10
  },
  {
    id: 'flow_2',
    name: 'Product Discovery',
    description: 'Browse and find products',
    steps: [
      {
        id: 'flow2_step1',
        name: 'Dashboard',
        type: 'screen',
        component: 'Dashboard',
        nextSteps: ['flow2_step2']
      },
      {
        id: 'flow2_step2',
        name: 'Browse Categories',
        type: 'screen',
        component: 'CategoryBrowse',
        nextSteps: ['flow2_step3', 'flow2_step4']
      },
      {
        id: 'flow2_step3',
        name: 'Search Results',
        type: 'screen',
        component: 'SearchResults',
        nextSteps: ['flow2_step5']
      },
      {
        id: 'flow2_step4',
        name: 'Product Details',
        type: 'screen',
        component: 'ProductDetail',
        nextSteps: ['flow2_step6']
      },
      {
        id: 'flow2_step5',
        name: 'Add to Cart',
        type: 'action',
        component: 'AddToCart',
        nextSteps: ['flow2_step7']
      },
      {
        id: 'flow2_step6',
        name: 'Save to List',
        type: 'action',
        component: 'SaveToList',
        nextSteps: []
      },
      {
        id: 'flow2_step7',
        name: 'Checkout',
        type: 'screen',
        component: 'Checkout',
        nextSteps: []
      }
    ],
    entryPoints: ['Dashboard'],
    exitPoints: ['Checkout', 'SaveToList'],
    estimatedTime: 15
  }
];

// Helper functions for data manipulation
export const getItemById = (id: string): Item | undefined => {
  return demoItems.find(item => item.id === id);
};

export const getItemsByCategory = (category: string): Item[] => {
  return demoItems.filter(item => item.category === category);
};

export const getItemsBySubcategory = (subcategory: string): Item[] => {
  return demoItems.filter(item => item.subcategory === subcategory);
};

export const searchItems = (query: string, filters?: any): Item[] => {
  let results = demoItems.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  );
  
  if (filters?.category) {
    results = results.filter(item => item.category === filters.category);
  }
  
  if (filters?.subcategory) {
    results = results.filter(item => item.subcategory === filters.subcategory);
  }
  
  if (filters?.priceRange) {
    results = results.filter(item => 
      item.price >= filters.priceRange.min && 
      item.price <= filters.priceRange.max
    );
  }
  
  if (filters?.rating) {
    results = results.filter(item => item.rating >= filters.rating);
  }
  
  if (filters?.inStock) {
    results = results.filter(item => item.inStock);
  }
  
  if (filters?.featured) {
    results = results.filter(item => item.featured);
  }
  
  return results;
};

export const getRecommendations = (itemId: string, count: number = 5): Item[] => {
  const item = getItemById(itemId);
  if (!item) return [];
  
  return demoItems
    .filter(i => i.id !== itemId)
    .filter(i => i.category === item.category)
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
};