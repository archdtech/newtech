import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals'
import { financialConnectors } from '@/lib/financial-connectors'

// Mock Z-AI SDK
jest.mock('z-ai-web-dev-sdk', () => ({
  __esModule: true,
  default: class MockZAI {
    static async create() {
      return {
        chat: {
          completions: {
            create: async ({ messages }: any) => ({
              choices: [{
                message: {
                  content: JSON.stringify([
                    {
                      id: 'acc_1',
                      institution: 'Test Bank',
                      accountType: 'checking',
                      balance: 5000,
                      currency: 'USD',
                      lastUpdated: new Date().toISOString()
                    }
                  ])
            }]
          })
        }
      }
    }
  }
}))

describe('Financial Connectors', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterEach(() => {
    // Clean up any test data
  })

  describe('Initialization', () => {
    it('should initialize successfully', async () => {
      await expect(financialConnectors.initialize()).resolves.not.toThrow()
    })

    it('should handle multiple initialization calls', async () => {
      await financialConnectors.initialize()
      await expect(financialConnectors.initialize()).resolves.not.toThrow()
    })
  })

  describe('Bank Connection', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
    })

    it('should connect to bank and return accounts', async () => {
      const accounts = await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })

      expect(accounts).toBeDefined()
      expect(Array.isArray(accounts)).toBe(true)
      expect(accounts.length).toBeGreaterThan(0)
      expect(accounts[0]).toHaveProperty('id')
      expect(accounts[0]).toHaveProperty('institution')
      expect(accounts[0]).toHaveProperty('accountType')
      expect(accounts[0]).toHaveProperty('balance')
    })

    it('should store accounts after connection', async () => {
      const accounts = await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      const storedAccounts = await financialConnectors.getAccounts()

      expect(storedAccounts).toHaveLength(accounts.length)
      expect(storedAccounts[0].id).toBe(accounts[0].id)
    })

    it('should handle connection errors gracefully', async () => {
      // Mock a failed connection
      jest.doMock('z-ai-web-dev-sdk', () => ({
        __esModule: true,
        default: class MockZAI {
          static async create() {
            return {
              chat: {
                completions: {
                  create: async () => {
                    throw new Error('Connection failed')
                  }
                }
              }
            }
          }
        }
      }))

      await expect(financialConnectors.connectBank('Invalid Bank', {})).rejects.toThrow()
    })
  })

  describe('Transaction Management', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
    })

    it('should sync transactions for an account', async () => {
      const accounts = await financialConnectors.getAccounts()
      const transactions = await financialConnectors.syncTransactions(accounts[0].id, 10)

      expect(transactions).toBeDefined()
      expect(Array.isArray(transactions)).toBe(true)
      expect(transactions.length).toBeGreaterThan(0)
      expect(transactions[0]).toHaveProperty('id')
      expect(transactions[0]).toHaveProperty('amount')
      expect(transactions[0]).toHaveProperty('description')
      expect(transactions[0]).toHaveProperty('category')
    })

    it('should retrieve transactions for specific account', async () => {
      const accounts = await financialConnectors.getAccounts()
      await financialConnectors.syncTransactions(accounts[0].id, 10)
      
      const transactions = await financialConnectors.getTransactions(accounts[0].id)
      expect(transactions.length).toBeGreaterThan(0)
      expect(transactions[0].accountId).toBe(accounts[0].id)
    })

    it('should retrieve all transactions when no account specified', async () => {
      const accounts = await financialConnectors.getAccounts()
      await financialConnectors.syncTransactions(accounts[0].id, 10)
      
      const allTransactions = await financialConnectors.getTransactions()
      expect(allTransactions.length).toBeGreaterThan(0)
    })

    it('should handle invalid account ID', async () => {
      await expect(financialConnectors.syncTransactions('invalid_id', 10)).rejects.toThrow()
    })
  })

  describe('Investment Management', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
    })

    it('should sync investments for investment account', async () => {
      const accounts = await financialConnectors.getAccounts()
      const investmentAccount = accounts.find(acc => acc.accountType === 'investment')
      
      if (investmentAccount) {
        const holdings = await financialConnectors.syncInvestments(investmentAccount.id)
        
        expect(holdings).toBeDefined()
        expect(Array.isArray(holdings)).toBe(true)
        expect(holdings[0]).toHaveProperty('symbol')
        expect(holdings[0]).toHaveProperty('quantity')
        expect(holdings[0]).toHaveProperty('totalValue')
      }
    })

    it('should retrieve investments for specific account', async () => {
      const accounts = await financialConnectors.getAccounts()
      const investmentAccount = accounts.find(acc => acc.accountType === 'investment')
      
      if (investmentAccount) {
        await financialConnectors.syncInvestments(investmentAccount.id)
        const holdings = await financialConnectors.getInvestments(investmentAccount.id)
        
        expect(holdings.length).toBeGreaterThan(0)
      }
    })

    it('should retrieve all investments when no account specified', async () => {
      const accounts = await financialConnectors.getAccounts()
      const investmentAccount = accounts.find(acc => acc.accountType === 'investment')
      
      if (investmentAccount) {
        await financialConnectors.syncInvestments(investmentAccount.id)
        const allHoldings = await financialConnectors.getInvestments()
        
        expect(allHoldings.length).toBeGreaterThan(0)
      }
    })
  })

  describe('Financial Insights', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
    })

    it('should generate financial insights', async () => {
      const accounts = await financialConnectors.getAccounts()
      await financialConnectors.syncTransactions(accounts[0].id, 50)
      
      const insights = await financialConnectors.generateFinancialInsights()
      
      expect(insights).toBeDefined()
      expect(Array.isArray(insights)).toBe(true)
      expect(insights.length).toBeGreaterThan(0)
      expect(insights[0]).toHaveProperty('type')
      expect(insights[0]).toHaveProperty('title')
      expect(insights[0]).toHaveProperty('confidence')
      expect(insights[0]).toHaveProperty('potentialImpact')
    })

    it('should retrieve generated insights', async () => {
      const accounts = await financialConnectors.getAccounts()
      await financialConnectors.syncTransactions(accounts[0].id, 50)
      await financialConnectors.generateFinancialInsights()
      
      const insights = await financialConnectors.getInsights()
      expect(insights.length).toBeGreaterThan(0)
    })
  })

  describe('Financial Profile', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
    })

    it('should create comprehensive financial profile', async () => {
      const accounts = await financialConnectors.getAccounts()
      await financialConnectors.syncTransactions(accounts[0].id, 50)
      
      const profile = await financialConnectors.createFinancialProfile()
      
      expect(profile).toBeDefined()
      expect(profile).toHaveProperty('netWorth')
      expect(profile).toHaveProperty('monthlyIncome')
      expect(profile).toHaveProperty('monthlyExpenses')
      expect(profile).toHaveProperty('savingsRate')
      expect(profile).toHaveProperty('riskTolerance')
      expect(profile).toHaveProperty('financialGoals')
      expect(Array.isArray(profile.financialGoals)).toBe(true)
    })

    it('should calculate net worth correctly', async () => {
      const accounts = await financialConnectors.getAccounts()
      const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0)
      
      const profile = await financialConnectors.createFinancialProfile()
      expect(profile.netWorth).toBeGreaterThanOrEqual(totalBalance)
    })

    it('should assess risk tolerance', async () => {
      const profile = await financialConnectors.createFinancialProfile()
      expect(['conservative', 'moderate', 'aggressive']).toContain(profile.riskTolerance)
    })
  })

  describe('Data Refresh', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
      await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
    })

    it('should refresh all financial data', async () => {
      await expect(financialConnectors.refreshAllData()).resolves.not.toThrow()
    })

    it('should handle refresh errors gracefully', async () => {
      // Mock a refresh failure
      const originalSyncTransactions = financialConnectors.syncTransactions
      financialConnectors.syncTransactions = jest.fn().mockRejectedValue(new Error('Sync failed'))
      
      // Should not throw, but handle errors internally
      await expect(financialConnectors.refreshAllData()).resolves.not.toThrow()
      
      // Restore original method
      financialConnectors.syncTransactions = originalSyncTransactions
    })
  })

  describe('Data Validation', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
    })

    it('should validate account data structure', async () => {
      const accounts = await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      
      accounts.forEach(account => {
        expect(account).toHaveProperty('id')
        expect(account).toHaveProperty('institution')
        expect(account).toHaveProperty('accountType')
        expect(account).toHaveProperty('balance')
        expect(account).toHaveProperty('currency')
        expect(account).toHaveProperty('lastUpdated')
        expect(['checking', 'savings', 'investment', 'credit']).toContain(account.accountType)
        expect(typeof account.balance).toBe('number')
        expect(account.balance).toBeGreaterThanOrEqual(0)
      })
    })

    it('should validate transaction data structure', async () => {
      const accounts = await financialConnectors.getAccounts()
      const transactions = await financialConnectors.syncTransactions(accounts[0].id, 10)
      
      transactions.forEach(transaction => {
        expect(transaction).toHaveProperty('id')
        expect(transaction).toHaveProperty('accountId')
        expect(transaction).toHaveProperty('amount')
        expect(transaction).toHaveProperty('description')
        expect(transaction).toHaveProperty('category')
        expect(transaction).toHaveProperty('date')
        expect(transaction).toHaveProperty('type')
        expect(['credit', 'debit']).toContain(transaction.type)
        expect(typeof transaction.amount).toBe('number')
      })
    })

    it('should validate investment data structure', async () => {
      const accounts = await financialConnectors.getAccounts()
      const investmentAccount = accounts.find(acc => acc.accountType === 'investment')
      
      if (investmentAccount) {
        const holdings = await financialConnectors.syncInvestments(investmentAccount.id)
        
        holdings.forEach(holding => {
          expect(holding).toHaveProperty('id')
          expect(holding).toHaveProperty('symbol')
          expect(holding).toHaveProperty('quantity')
          expect(holding).toHaveProperty('currentPrice')
          expect(holding).toHaveProperty('totalValue')
          expect(holding).toHaveProperty('costBasis')
          expect(holding).toHaveProperty('unrealizedGain')
          expect(typeof holding.quantity).toBe('number')
          expect(typeof holding.totalValue).toBe('number')
          expect(holding.quantity).toBeGreaterThan(0)
        })
      }
    })
  })

  describe('Performance', () => {
    beforeEach(async () => {
      await financialConnectors.initialize()
    })

    it('should handle large transaction sets efficiently', async () => {
      const accounts = await financialConnectors.connectBank('Test Bank', { username: 'test', password: 'test' })
      
      const startTime = Date.now()
      await financialConnectors.syncTransactions(accounts[0].id, 1000)
      const endTime = Date.now()
      
      // Should complete within reasonable time (10 seconds)
      expect(endTime - startTime).toBeLessThan(10000)
    })

    it('should generate insights efficiently', async () => {
      const accounts = await financialConnectors.getAccounts()
      await financialConnectors.syncTransactions(accounts[0].id, 100)
      
      const startTime = Date.now()
      await financialConnectors.generateFinancialInsights()
      const endTime = Date.now()
      
      // Should complete within reasonable time (5 seconds)
      expect(endTime - startTime).toBeLessThan(5000)
    })
  })
})