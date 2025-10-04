// AI Assistant page for MVP testing

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Lightbulb, 
  Target, 
  TrendingUp,
  Calendar,
  DollarSign,
  Heart,
  ArrowRight,
  Mic,
  Paperclip
} from 'lucide-react';
import { demoAIConversation, demoUsers } from '../../lib/data';

interface AIAssistantProps {
  onNavigate: (path: string) => void;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  actions?: AIAction[];
}

interface AIAction {
  id: string;
  type: 'search' | 'filter' | 'save' | 'share' | 'navigate';
  label: string;
  data?: any;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onNavigate }) => {
  const [messages, setMessages] = useState<Message[]>(demoAIConversation.messages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState(demoAIConversation.suggestions);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const user = demoUsers[0];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      
      // Update suggestions based on context
      updateSuggestions(inputValue);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): Message => {
    const responses = [
      {
        content: "Based on your recent activity, I notice you've been looking at productivity tools. Would you like me to show you some AI-powered recommendations that could save you time?",
        actions: [
          { id: '1', type: 'search', label: 'Show Productivity Tools', data: { category: 'Electronics', subcategory: 'Smart Home' } },
          { id: '2', type: 'navigate', label: 'View Dashboard', data: { path: '/dashboard' } }
        ]
      },
      {
        content: "I see you're interested in optimizing your daily routine. I've analyzed your patterns and found 3 opportunities for improvement. Shall I share them?",
        actions: [
          { id: '3', type: 'navigate', label: 'View Insights', data: { path: '/insights' } },
          { id: '4', type: 'navigate', label: 'Update Goals', data: { path: '/goals' } }
        ]
      },
      {
        content: "Great question! Based on your preferences, I recommend focusing on automation tools that align with your goal of building an emergency fund. Would you like specific recommendations?",
        actions: [
          { id: '5', type: 'search', label: 'Finance Tools', data: { category: 'Finance' } },
          { id: '6', type: 'navigate', label: 'Track Progress', data: { path: '/goals' } }
        ]
      }
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    return {
      id: `msg_${Date.now()}`,
      role: 'assistant',
      content: randomResponse.content,
      timestamp: new Date().toISOString(),
      actions: randomResponse.actions
    };
  };

  const updateSuggestions = (userInput: string) => {
    const newSuggestions = [
      {
        id: `sugg_${Date.now()}`,
        type: 'item' as const,
        title: 'Smart Schedule Assistant',
        description: 'Optimize your daily routine',
        data: { itemId: 'item_1' },
        priority: 1
      },
      {
        id: `sugg_${Date.now() + 1}`,
        type: 'action' as const,
        title: 'Review Weekly Progress',
        description: 'Check your goal achievements',
        priority: 2
      }
    ];
    setSuggestions(newSuggestions);
  };

  const handleActionClick = (action: AIAction) => {
    switch (action.type) {
      case 'navigate':
        onNavigate(action.data?.path || '/dashboard');
        break;
      case 'search':
        onNavigate(`/search?q=${encodeURIComponent(action.data?.category || '')}`);
        break;
      case 'filter':
        onNavigate(`/browse?category=${action.data?.category}`);
        break;
      default:
        console.log('Action clicked:', action);
    }
  };

  const handleSuggestionClick = (suggestion: any) => {
    if (suggestion.type === 'item') {
      onNavigate(`/item/${suggestion.data.itemId}`);
    } else {
      setInputValue(`Tell me more about ${suggestion.title.toLowerCase()}`);
    }
  };

  const quickActions = [
    {
      icon: <Target className="h-4 w-4" />,
      label: 'Review Goals',
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      icon: <TrendingUp className="h-4 w-4" />,
      label: 'Get Insights',
      color: 'bg-green-50 text-green-600 border-green-200'
    },
    {
      icon: <Calendar className="h-4 w-4" />,
      label: 'Schedule',
      color: 'bg-purple-50 text-purple-600 border-purple-200'
    },
    {
      icon: <DollarSign className="h-4 w-4" />,
      label: 'Budget Help',
      color: 'bg-yellow-50 text-yellow-600 border-yellow-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate('/dashboard')}
              >
                Back to Dashboard
              </Button>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-blue-500" />
                <h1 className="text-xl font-semibold">AI Assistant</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Powered by advanced AI</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    fullWidth
                    className={`justify-start ${action.color}`}
                    icon={action.icon}
                  >
                    {action.label}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    <span>Suggestions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {suggestions.map((suggestion) => (
                    <div
                      key={suggestion.id}
                      className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      <h4 className="font-medium text-sm mb-1">{suggestion.title}</h4>
                      <p className="text-xs text-gray-600">{suggestion.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-semibold">AI Assistant</h2>
                    <p className="text-sm text-gray-500">Always here to help</p>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto pb-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex items-start space-x-2 max-w-[80%] ${
                        message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                      }`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.role === 'user' 
                            ? 'bg-blue-500' 
                            : 'bg-gray-200'
                        }`}>
                          {message.role === 'user' ? (
                            <User className="h-4 w-4 text-white" />
                          ) : (
                            <Bot className="h-4 w-4 text-gray-600" />
                          )}
                        </div>
                        <div className={`rounded-lg p-3 ${
                          message.role === 'user'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}>
                          <p className="text-sm">{message.content}</p>
                          {message.actions && (
                            <div className="mt-3 space-y-2">
                              {message.actions.map((action) => (
                                <Button
                                  key={action.id}
                                  size="sm"
                                  variant={message.role === 'user' ? 'secondary' : 'outline'}
                                  onClick={() => handleActionClick(action)}
                                >
                                  {action.label}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-start space-x-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <Bot className="h-4 w-4 text-gray-600" />
                        </div>
                        <div className="bg-gray-100 rounded-lg p-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Input */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="icon">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Mic className="h-4 w-4" />
                  </Button>
                  <Input
                    type="text"
                    placeholder="Ask me anything..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    fullWidth
                  />
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    icon={<Send className="h-4 w-4" />}
                  >
                    Send
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;