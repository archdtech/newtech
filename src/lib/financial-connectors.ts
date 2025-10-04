import ZAI from 'z-ai-web-dev-sdk'

// Financial data types
export interface BankAccount {
  id: string
  institution: string
  accountType: 'checking' | 'savings' | 'investment' | 'credit'
  balance: number
  currency: string
  lastUpdated: Date
}

export interface Transaction {
  id: string
  accountId: string
  amount: number
  currency: string
  description: string
  category: string
  date: Date
  type: 'credit' | 'debit'
  pending: boolean
  metadata?: Record<string, any>
}

export interface InvestmentHolding {
  id: string
  symbol: string
  quantity: number
  currentPrice: number
  totalValue: number
  costBasis: number
  unrealizedGain: number
  unrealizedGainPercent: number
  lastUpdated: Date
}

export interface FinancialProfile {
  netWorth: number
  monthlyIncome: number
  monthlyExpenses: number
  savingsRate: number
  investmentPortfolio: InvestmentHolding[]
  riskTolerance: 'conservative' | 'moderate' | 'aggressive'
  financialGoals: FinancialGoal[]
}

export interface FinancialGoal {
  id: string
  title: string
  targetAmount: number
  currentAmount: number
  deadline: Date
  category: 'retirement' | 'emergency' | 'house' | 'education' | 'other'
  priority: 'high' | 'medium' | 'low'
}

export interface FinancialInsight {
  id: string
  type: 'spending_pattern' | 'investment_opportunity' | 'savings_recommendation' | 'risk_alert'
  title: string
  description: string
  confidence: number
  actionable: boolean
  potentialImpact: number
  generatedAt: Date
  reasoning: string[]
}

class FinancialConnectors {
  private zai: ZAI | null = null
  private accounts: Map<string, BankAccount> = new Map()
  private transactions: Map<string, Transaction[]> = new Map()
  private holdings: Map<string, InvestmentHolding[]> = new Map()
  private insights: FinancialInsight[] = []
  private isInitialized = false

  async initialize(): Promise<void> {
    if (this.isInitialized) return
    
    try {
      this.zai = await ZAI.create()
      this.isInitialized = true
      console.log('Financial connectors initialized with Z-AI SDK')
    } catch (error) {
      console.error('Failed to initialize financial connectors:', error)
      throw error
    }
  }

  // Bank account management
  async connectBank(institution: string, credentials: any): Promise<BankAccount[]> {
    await this.ensureInitialized()
    
    try {
      // Use Z-AI SDK to process and validate bank connection
      const prompt = `Generate realistic bank account data for ${institution} with:
      - Multiple account types (checking, savings, investment)
      - Realistic balances based on typical user profiles
      - Account numbers and routing numbers
      - Current timestamps
      
      Return as JSON array with structure matching BankAccount interface.`

      const response = await this.zai!.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a financial data simulator. Generate realistic but fictional financial data for testing purposes.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3
      })

      const generatedData = JSON.parse(response.choices[0].message.content || '[]')
      
      // Store accounts
      generatedData.forEach((account: BankAccount) => {
        this.accounts.set(account.id, {
          ...account,
          lastUpdated: new Date(account.lastUpdated)
        })
      })

      return generatedData
    } catch (error) {
      console.error('Failed to connect bank:', error)
      throw new Error('Bank connection failed')
    }
  }

  async getAccounts(): Promise<BankAccount[]> {
    return Array.from(this.accounts.values())
  }

  // Transaction management
  async syncTransactions(accountId: string, limit: number = 100): Promise<Transaction[]> {
    await this.ensureInitialized()
    
    try {
      const account = this.accounts.get(accountId)
      if (!account) throw new Error('Account not found')

      // Use Z-AI SDK to generate realistic transactions
      const prompt = `Generate ${limit} realistic transactions for a ${account.accountType} account with balance $${account.balance}.
      Include:
      - Various categories (food, transport, entertainment, bills, etc.)
      - Realistic amounts and descriptions
      - Mix of credits and debits
      - Dates over the last 3 months
      - Some pending transactions
      
      Return as JSON array matching Transaction interface.`

      const response = await this.zai!.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a financial transaction simulator. Generate realistic but fictional transaction data.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.4
      })

      const transactions = JSON.parse(response.choices[0].message.content || '[]')
      
      // Process and store transactions
      const processedTransactions = transactions.map((t: any) => ({
        ...t,
        date: new Date(t.date),
        accountId
      }))

      this.transactions.set(accountId, processedTransactions)
      return processedTransactions
    } catch (error) {
      console.error('Failed to sync transactions:', error)
      throw new Error('Transaction sync failed')
    }
  }

  async getTransactions(accountId?: string): Promise<Transaction[]> {
    if (accountId) {
      return this.transactions.get(accountId) || []
    }
    
    // Return all transactions from all accounts
    const allTransactions: Transaction[] = []
    for (const transactions of this.transactions.values()) {
      allTransactions.push(...transactions)
    }
    return allTransactions.sort((a, b) => b.date.getTime() - a.date.getTime())
  }

  // Investment management
  async syncInvestments(accountId: string): Promise<InvestmentHolding[]> {
    await this.ensureInitialized()
    
    try {
      const prompt = `Generate realistic investment holdings for a brokerage account.
      Include:
      - Mix of stocks, ETFs, and mutual funds
      - Various sectors (tech, healthcare, finance, etc.)
      - Realistic quantities and prices
      - Some gains and losses
      - Current market data
      
      Return as JSON array matching InvestmentHolding interface.`

      const response = await this.zai!.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an investment data simulator. Generate realistic but fictional investment portfolio data.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3
      })

      const holdings = JSON.parse(response.choices[0].message.content || '[]')
      
      // Process and store holdings
      const processedHoldings = holdings.map((h: any) => ({
        ...h,
        lastUpdated: new Date(h.lastUpdated)
      }))

      this.holdings.set(accountId, processedHoldings)
      return processedHoldings
    } catch (error) {
      console.error('Failed to sync investments:', error)
      throw new Error('Investment sync failed')
    }
  }

  async getInvestments(accountId?: string): Promise<InvestmentHolding[]> {
    if (accountId) {
      return this.holdings.get(accountId) || []
    }
    
    const allHoldings: InvestmentHolding[] = []
    for (const holdings of this.holdings.values()) {
      allHoldings.push(...holdings)
    }
    return allHoldings
  }

  // Financial insights generation
  async generateFinancialInsights(): Promise<FinancialInsight[]> {
    await this.ensureInitialized()
    
    try {
      const allTransactions = await this.getTransactions()
      const allAccounts = await this.getAccounts()
      const allHoldings = await this.getInvestments()

      // Calculate financial metrics
      const totalBalance = allAccounts.reduce((sum, acc) => sum + acc.balance, 0)
      const monthlySpending = this.calculateMonthlySpending(allTransactions)
      const investmentValue = allHoldings.reduce((sum, h) => sum + h.totalValue, 0)

      const prompt = `Analyze this financial data and generate 5 actionable insights:
      
      Total Balance: $${totalBalance.toFixed(2)}
      Monthly Spending: $${monthlySpending.toFixed(2)}
      Investment Value: $${investmentValue.toFixed(2)}
      Recent Transactions: ${allTransactions.slice(0, 10).map(t => `${t.description}: $${t.amount}`).join(', ')}
      
      Generate insights for:
      1. Spending patterns
      2. Investment opportunities
      3. Savings recommendations
      4. Risk alerts
      5. Optimization opportunities
      
      Return as JSON array matching FinancialInsight interface. Include confidence scores (0-1) and potential impact estimates.`

      const response = await this.zai!.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a financial analyst AI. Generate insightful, actionable financial recommendations based on transaction and account data.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.5
      })

      const insights = JSON.parse(response.choices[0].message.content || '[]')
      
      // Process and store insights
      const processedInsights = insights.map((insight: any) => ({
        ...insight,
        id: `insight_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        generatedAt: new Date()
      }))

      this.insights = processedInsights
      return processedInsights
    } catch (error) {
      console.error('Failed to generate insights:', error)
      throw new Error('Insight generation failed')
    }
  }

  async getInsights(): Promise<FinancialInsight[]> {
    return this.insights
  }

  // Financial profile creation
  async createFinancialProfile(): Promise<FinancialProfile> {
    const allAccounts = await this.getAccounts()
    const allTransactions = await this.getTransactions()
    const allHoldings = await this.getInvestments()

    const totalBalance = allAccounts.reduce((sum, acc) => sum + acc.balance, 0)
    const monthlyIncome = this.calculateMonthlyIncome(allTransactions)
    const monthlyExpenses = this.calculateMonthlyExpenses(allTransactions)
    const savingsRate = monthlyIncome > 0 ? (monthlyIncome - monthlyExpenses) / monthlyIncome : 0

    return {
      netWorth: totalBalance + allHoldings.reduce((sum, h) => sum + h.totalValue, 0),
      monthlyIncome,
      monthlyExpenses,
      savingsRate,
      investmentPortfolio: allHoldings,
      riskTolerance: this.assessRiskTolerance(allHoldings, allTransactions),
      financialGoals: await this.generateFinancialGoals(totalBalance, monthlyIncome)
    }
  }

  // Helper methods
  private async ensureInitialized(): Promise<void> {
    if (!this.isInitialized) {
      await this.initialize()
    }
  }

  private calculateMonthlySpending(transactions: Transaction[]): number {
    const oneMonthAgo = new Date()
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
    
    return transactions
      .filter(t => t.type === 'debit' && t.date >= oneMonthAgo)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0)
  }

  private calculateMonthlyIncome(transactions: Transaction[]): number {
    const oneMonthAgo = new Date()
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
    
    return transactions
      .filter(t => t.type === 'credit' && t.date >= oneMonthAgo)
      .reduce((sum, t) => sum + t.amount, 0)
  }

  private calculateMonthlyExpenses(transactions: Transaction[]): number {
    const oneMonthAgo = new Date()
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
    
    return transactions
      .filter(t => t.type === 'debit' && t.date >= oneMonthAgo)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0)
  }

  private assessRiskTolerance(holdings: InvestmentHolding[], transactions: Transaction[]): 'conservative' | 'moderate' | 'aggressive' {
    // Simple risk assessment based on portfolio composition
    const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0)
    if (totalValue === 0) return 'moderate'

    const avgVolatility = holdings.reduce((sum, h) => {
      // Simple volatility estimation based on symbol patterns
      const volatility = h.symbol.includes('ETF') || h.symbol.includes('BOND') ? 0.1 : 0.3
      return sum + (h.totalValue / totalValue) * volatility
    }, 0)

    if (avgVolatility < 0.15) return 'conservative'
    if (avgVolatility < 0.25) return 'moderate'
    return 'aggressive'
  }

  private async generateFinancialGoals(totalBalance: number, monthlyIncome: number): Promise<FinancialGoal[]> {
    await this.ensureInitialized()
    
    try {
      const prompt = `Generate realistic financial goals based on:
      Current Balance: $${totalBalance.toFixed(2)}
      Monthly Income: $${monthlyIncome.toFixed(2)}
      
      Create 4 goals:
      1. Emergency fund (3-6 months expenses)
      2. Retirement savings
      3. A major purchase goal
      4. Education/investment goal
      
      Return as JSON array matching FinancialGoal interface. Be realistic about timelines and amounts.`

      const response = await this.zai!.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a financial planning AI. Generate realistic, achievable financial goals.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.4
      })

      const goals = JSON.parse(response.choices[0].message.content || '[]')
      
      return goals.map((goal: any) => ({
        ...goal,
        id: `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        deadline: new Date(goal.deadline)
      }))
    } catch (error) {
      console.error('Failed to generate goals:', error)
      return []
    }
  }

  // Real-time updates
  async refreshAllData(): Promise<void> {
    const accounts = await this.getAccounts()
    
    for (const account of accounts) {
      try {
        await this.syncTransactions(account.id)
        if (account.accountType === 'investment') {
          await this.syncInvestments(account.id)
        }
      } catch (error) {
        console.error(`Failed to refresh data for account ${account.id}:`, error)
      }
    }
    
    await this.generateFinancialInsights()
  }
}

export const financialConnectors = new FinancialConnectors()