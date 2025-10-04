'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Search, 
  ShoppingCart, 
  MessageSquare, 
  TrendingUp, 
  Star,
  Users,
  Package,
  ArrowRight,
  Sparkles,
  Clock,
  Heart
} from 'lucide-react'
import { useNavigation } from '@/lib/useNavigation'

// Sample data
const categories = [
  { id: 1, name: 'Electronics', icon: '💻', count: 156 },
  { id: 2, name: 'Clothing', icon: '👕', count: 89 },
  { id: 3, name: 'Home & Garden', icon: '🏠', count: 234 },
  { id: 4, name: 'Sports', icon: '⚽', count: 67 },
  { id: 5, name: 'Books', icon: '📚', count: 145 },
  { id: 6, name: 'Toys', icon: '🎮', count: 78 }
]

const featuredProducts = [
  { id: 1, name: 'Wireless Headphones', price: 79.99, rating: 4.5, category: 'Electronics', image: '🎧' },
  { id: 2, name: 'Smart Watch', price: 299.99, rating: 4.8, category: 'Electronics', image: '⌚' },
  { id: 3, name: 'Yoga Mat', price: 29.99, rating: 4.3, category: 'Sports', image: '🧘' },
  { id: 4, name: 'Coffee Maker', price: 89.99, rating: 4.6, category: 'Home', image: '☕' },
  { id: 5, name: 'Running Shoes', price: 129.99, rating: 4.7, category: 'Sports', image: '👟' },
  { id: 6, name: 'Backpack', price: 49.99, rating: 4.4, category: 'Clothing', image: '🎒' }
]

const recentActivity = [
  { id: 1, action: 'Viewed product', item: 'Wireless Headphones', time: '2 minutes ago' },
  { id: 2, action: 'Added to cart', item: 'Smart Watch', time: '5 minutes ago' },
  { id: 3, action: 'Searched for', item: 'Running shoes', time: '10 minutes ago' },
  { id: 4, action: 'Viewed category', item: 'Electronics', time: '15 minutes ago' }
]

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const { navigateTo } = useNavigation()

  const handleProductClick = (productId: number) => {
    navigateTo('item-detail')
  }

  const handleCategoryClick = (categoryName: string) => {
    navigateTo('item-detail')
  }

  const handleAIAssistant = () => {
    navigateTo('ai-assistant')
  }

  const handleViewCart = () => {
    navigateTo('item-detail')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
          </div>
          <div className="flex space-x-2">
            <Button onClick={handleAIAssistant} className="flex items-center space-x-2">
              <MessageSquare className="w-4 h-4" />
              <span>AI Assistant</span>
            </Button>
            <Button onClick={handleViewCart} variant="outline" className="flex items-center space-x-2">
              <ShoppingCart className="w-4 h-4" />
              <span>Cart</span>
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search for products, categories, or anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Package className="w-8 h-8 text-blue-500" />
                <div>
                  <p className="text-2xl font-bold">769</p>
                  <p className="text-sm text-muted-foreground">Total Products</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="w-8 h-8 text-green-500" />
                <div>
                  <p className="text-2xl font-bold">12.5K</p>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-8 h-8 text-purple-500" />
                <div>
                  <p className="text-2xl font-bold">+23%</p>
                  <p className="text-sm text-muted-foreground">Growth Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Star className="w-8 h-8 text-yellow-500" />
                <div>
                  <p className="text-2xl font-bold">4.8</p>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="products" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Featured Products</h2>
              <Button variant="outline" size="sm">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="text-3xl">{product.image}</div>
                      <Badge variant="secondary">{product.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-green-600">${product.price}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm">{product.rating}</span>
                      </div>
                    </div>
                    <Button 
                      onClick={() => handleProductClick(product.id)}
                      className="w-full"
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Browse Categories</h2>
              <Button variant="outline" size="sm">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Card 
                  key={category.id} 
                  className="hover:shadow-lg transition-shadow cursor-pointer text-center"
                  onClick={() => handleCategoryClick(category.name)}
                >
                  <CardContent className="p-4">
                    <div className="text-3xl mb-2">{category.icon}</div>
                    <CardTitle className="text-sm mb-1">{category.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{category.count} items</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Recent Activity</h2>
              <Button variant="outline" size="sm">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <Card>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <Clock className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{activity.action}</p>
                          <p className="text-sm text-muted-foreground">{activity.item}</p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              <span>Quick Actions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" onClick={handleAIAssistant} className="h-16 flex flex-col space-y-1">
                <MessageSquare className="w-5 h-5" />
                <span className="text-xs">Get Help</span>
              </Button>
              <Button variant="outline" onClick={handleViewCart} className="h-16 flex flex-col space-y-1">
                <ShoppingCart className="w-5 h-5" />
                <span className="text-xs">View Cart</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col space-y-1">
                <Heart className="w-5 h-5" />
                <span className="text-xs">Favorites</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col space-y-1">
                <TrendingUp className="w-5 h-5" />
                <span className="text-xs">Analytics</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}