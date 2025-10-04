'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Link,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react'

interface Account {
  id: string
  name: string
  type: 'checking' | 'savings' | 'investment' | 'credit'
  balance: number
  currency: string
  lastUpdated: string
  status: 'connected' | 'syncing' | 'error'
  institution: string
}

interface Transaction {
  id: string
  accountId: string
  description: string
  amount: number
  type: 'credit' | 'debit'
  date: string
  category: string
  pending: boolean
}

interface Investment {
  id: string
  symbol: string
  name: string
  shares: number
  currentPrice: number
  change: number
  changePercent: number
  value: number
}

export default function FinanceHub() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [investments, setInvestments] = useState<Investment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    fetchFinancialData()
  }, [])

  const fetchFinancialData = async () => {
    try {
      setIsLoading(true)
      
      // Simulate API calls - in real implementation, these would be actual API calls
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data
      setAccounts([
        {
          id: '1',
          name: 'Primary Checking',
          type: 'checking',
          balance: 15420.50,
          currency: 'USD',
          lastUpdated: new Date().toISOString(),
          status: 'connected',
          institution: 'Chase Bank'
        },
        {
          id: '2',
          name: 'Emergency Savings',
          type: 'savings',
          balance: 25000.00,
          currency: 'USD',
          lastUpdated: new Date().toISOString(),
          status: 'connected',
          institution: 'Bank of America'
        },
        {
          id: '3',
          name: 'Investment Portfolio',
          type: 'investment',
          balance: 125000.00,
          currency: 'USD',
          lastUpdated: new Date().toISOString(),
          status: 'connected',
          institution: 'Fidelity'
        }
      ])

      setTransactions([
        {
          id: '1',
          accountId: '1',
          description: 'Grocery Store',
          amount: -125.50,
          type: 'debit',
          date: new Date(Date.now() - 86400000).toISOString(),
          category: 'Food & Dining',
          pending: false
        },
        {
          id: '2',
          accountId: '1',
          description: 'Salary Deposit',
          amount: 3500.00,
          type: 'credit',
          date: new Date(Date.now() - 172800000).toISOString(),
          category: 'Income',
          pending: false
        },
        {
          id: '3',
          accountId: '2',
          description: 'Monthly Interest',
          amount: 45.20,
          type: 'credit',
          date: new Date(Date.now() - 259200000).toISOString(),
          category: 'Interest',
          pending: false
        }
      ])

      setInvestments([
        {
          id: '1',
          symbol: 'AAPL',
          name: 'Apple Inc.',
          shares: 50,
          currentPrice: 175.50,
          change: 2.30,
          changePercent: 1.33,
          value: 8775.00
        },
        {
          id: '2',
          symbol: 'GOOGL',
          name: 'Alphabet Inc.',
          shares: 20,
          currentPrice: 142.80,
          change: -1.20,
          changePercent: -0.83,
          value: 2856.00
        },
        {
          id: '3',
          symbol: 'MSFT',
          name: 'Microsoft Corporation',
          shares: 35,
          currentPrice: 380.20,
          change: 5.60,
          changePercent: 1.49,
          value: 13307.00
        }
      ])
    } catch (error) {
      console.error('Error fetching financial data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await fetchFinancialData()
    setIsRefreshing(false)
  }

  const handleConnectAccount = () => {
    // In real implementation, this would open Plaid Link or similar
    console.log('Connect new account')
  }

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0)
  const totalInvestmentValue = investments.reduce((sum, investment) => sum + investment.value, 0)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'syncing':
        return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading financial data...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Finance Hub</h1>
          <p className="text-muted-foreground">Manage your financial life in one place</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={handleConnectAccount}>
            <Link className="h-4 w-4 mr-2" />
            Connect Account
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalBalance)}</div>
            <p className="text-xs text-muted-foreground">
              +2.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Investments</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalInvestmentValue)}</div>
            <p className="text-xs text-muted-foreground">
              +5.2% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Savings</CardTitle>
            <PiggyBank className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,250</div>
            <p className="text-xs text-muted-foreground">
              On track for goal
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="accounts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="investments">Investments</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="space-y-4">
          <div className="grid gap-4">
            {accounts.map((account) => (
              <Card key={account.id}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      {account.type === 'checking' && <CreditCard className="h-5 w-5 text-blue-600" />}
                      {account.type === 'savings' && <PiggyBank className="h-5 w-5 text-blue-600" />}
                      {account.type === 'investment' && <TrendingUp className="h-5 w-5 text-blue-600" />}
                      {account.type === 'credit' && <DollarSign className="h-5 w-5 text-blue-600" />}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{account.name}</CardTitle>
                      <CardDescription>{account.institution}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-lg font-semibold">{formatCurrency(account.balance)}</div>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        {getStatusIcon(account.status)}
                        <span>{account.status}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {account.type}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest financial activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        transaction.type === 'credit' 
                          ? 'bg-green-100 dark:bg-green-900' 
                          : 'bg-red-100 dark:bg-red-900'
                      }`}>
                        {transaction.type === 'credit' ? (
                          <ArrowDownRight className="h-5 w-5 text-green-600" />
                        ) : (
                          <ArrowUpRight className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${
                        transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'credit' ? '+' : ''}{formatCurrency(transaction.amount)}
                      </div>
                      {transaction.pending && (
                        <Badge variant="outline" className="text-xs">Pending</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="investments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Investment Portfolio</CardTitle>
              <CardDescription>Track your investment performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {investments.map((investment) => (
                  <div key={investment.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">{investment.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {investment.shares} shares • {investment.symbol}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{formatCurrency(investment.value)}</div>
                      <div className={`flex items-center space-x-1 text-sm ${
                        investment.change >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {investment.change >= 0 ? (
                          <ArrowUpRight className="h-3 w-3" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3" />
                        )}
                        <span>
                          {investment.change >= 0 ? '+' : ''}{investment.changePercent.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between items-center">
                <span className="font-medium">Total Portfolio Value</span>
                <span className="text-xl font-bold">{formatCurrency(totalInvestmentValue)}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}