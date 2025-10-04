// Main dashboard page for MVP testing

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { 
  Search, 
  Brain, 
  TrendingUp, 
  Target, 
  Calendar,
  ShoppingBag,
  Heart,
  Star,
  ArrowRight,
  Bell,
  User,
  Settings,
  Sparkles
} from 'lucide-react';
import { demoItems, demoCategories, demoUsers } from '../../lib/data';

interface DashboardProps {
  onNavigate: (path: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const user = demoUsers[0];

  // Mock data for dashboard
  const stats = [
    {
      title: 'Active Goals',
      value: '3',
      change: '+1 this week',
      icon: <Target className="h-5 w-5 text-blue-500" />,
      color: 'bg-blue-50 border-blue-200'
    },
    {
      title: 'Saved Items',
      value: '12',
      change: '+4 this week',
      icon: <Heart className="h-5 w-5 text-red-500" />,
      color: 'bg-red-50 border-red-200'
    },
    {
      title: 'AI Insights',
      value: '8',
      change: 'New recommendations',
      icon: <Brain className="h-5 w-5 text-purple-500" />,
      color: 'bg-purple-50 border-purple-200'
    },
    {
      title: 'This Month',
      value: '$2,450',
      change: '+12% vs last month',
      icon: <TrendingUp className="h-5 w-5 text-green-500" />,
      color: 'bg-green-50 border-green-200'
    }
  ];

  const recentItems = demoItems.slice(0, 4);
  const featuredCategories = demoCategories.filter(cat => cat.featured).slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-8 w-8 text-blue-500" />
                <span className="text-xl font-bold text-gray-900">Life OS</span>
              </div>
            </div>
            
            <div className="flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="Search for anything..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  leftIcon={<Search className="h-4 w-4" />}
                  fullWidth
                />
              </form>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => onNavigate('/profile')}>
                <User className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            Here's what's happening with your life today. Your AI has 3 new insights for you.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className={`${stat.color} border`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.change}</p>
                  </div>
                  <div className="p-3 bg-white rounded-full">
                    {stat.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Assistant Card */}
        <Card className="mb-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <Brain className="h-6 w-6" />
                  <h3 className="text-lg font-semibold">AI Assistant</h3>
                </div>
                <p className="text-blue-100 mb-4">
                  I've analyzed your recent activity and found 3 opportunities to optimize your week. 
                  Would you like to see my recommendations?
                </p>
                <div className="flex space-x-3">
                  <Button 
                    variant="secondary" 
                    size="sm"
                    onClick={() => onNavigate('/ai-assistant')}
                  >
                    View Recommendations
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-white border-white hover:bg-white hover:text-blue-600"
                  >
                    Start Conversation
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Categories */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Browse Categories</h2>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate('/browse')}
                icon={<ArrowRight className="h-4 w-4" />}
                iconPosition="right"
              >
                View All
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {featuredCategories.map((category) => (
                <Card 
                  key={category.id}
                  clickable
                  onClick={() => onNavigate(`/browse?category=${category.name}`)}
                  className="hover:shadow-lg transition-all duration-200"
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.itemCount} items</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Items */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recommended for You</h2>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate('/search')}
                icon={<ArrowRight className="h-4 w-4" />}
                iconPosition="right"
              >
                See More
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentItems.map((item) => (
                <Card 
                  key={item.id}
                  clickable
                  onClick={() => onNavigate(`/item/${item.id}`)}
                  className="hover:shadow-lg transition-all duration-200"
                >
                  <CardContent className="p-4">
                    <div className="flex space-x-4">
                      <img 
                        src={item.images[0]} 
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-blue-600">
                            ${item.price}
                          </span>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600">{item.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Goals Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Goals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {user.preferences.goals.map((goal) => (
                  <div key={goal.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{goal.title}</span>
                      <span className="text-sm text-gray-500">
                        {Math.round((goal.current / goal.target) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(goal.current / goal.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  fullWidth
                  icon={<ShoppingBag className="h-4 w-4" />}
                  onClick={() => onNavigate('/cart')}
                >
                  View Cart
                </Button>
                <Button 
                  variant="outline" 
                  fullWidth
                  icon={<Heart className="h-4 w-4" />}
                  onClick={() => onNavigate('/saved-lists')}
                >
                  Saved Items
                </Button>
                <Button 
                  variant="outline" 
                  fullWidth
                  icon={<Calendar className="h-4 w-4" />}
                  onClick={() => onNavigate('/calendar')}
                >
                  Schedule
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;