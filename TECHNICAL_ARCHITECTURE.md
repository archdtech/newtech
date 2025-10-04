# Technical Architecture Documentation

## 🏗️ System Architecture Overview

### High-Level Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend UI   │    │   API Gateway   │    │  Service Mesh   │
│   (Next.js)     │◄──►│   (Express)     │◄──►│   (Service)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                        │
                                ▼                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Event Bus     │    │   ML Layer      │    │   PUG Service   │
│   (AutoMQ)      │◄──►│   (FastRAG)     │◄──►│   (Zep)         │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Connectors    │    │   Vector DB     │    │   Database      │
│   (Venice)      │    │   (Weaviate)    │    │   (SQLite)      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Core Components

#### 1. Frontend Layer (Next.js 15)
- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS 4 with shadcn/ui
- **State Management**: Zustand + TanStack Query
- **Authentication**: NextAuth.js v4
- **Real-time**: Socket.io for live updates

#### 2. API Gateway (Express/FastAPI)
- **Routing**: Express.js with TypeScript
- **Authentication**: JWT with refresh tokens
- **Rate Limiting**: Express-rate-limit
- **Validation**: Zod schemas
- **Documentation**: OpenAPI 3.0 with Swagger

#### 3. Service Mesh
- **Communication**: gRPC + REST
- **Discovery**: Consul or etcd
- **Load Balancing**: Nginx or HAProxy
- **Circuit Breaker**: Hystrix patterns
- **Monitoring**: Prometheus + Grafana

#### 4. Event Bus (AutoMQ/Kafka)
- **Message Broker**: AutoMQ (Kafka-compatible)
- **Topics**: User events, connector data, ML predictions
- **Partitions**: Sharded by user_id for scalability
- **Retention**: 30 days standard, 1 year for audit
- **Compression**: Snappy for efficiency

#### 5. ML Layer (FastRAG + Custom Models)
- **RAG Framework**: Fast GraphRAG
- **Vector Database**: Weaviate
- **Embeddings**: OpenAI Ada + custom fine-tuned models
- **Inference**: ONNX Runtime for performance
- **Model Registry**: MLflow for versioning

#### 6. Persistent User Graph (Zep)
- **Graph Database**: Zep with temporal capabilities
- **Storage**: SQLite with encryption at rest
- **Versioning**: Append-only with time travel
- **Privacy**: User-controlled encryption keys
- **Backup**: Incremental with point-in-time recovery

#### 7. Connector Mesh
- **Framework**: Custom adapter pattern
- **Financial**: Plaid, Coinbase, Yodlee
- **Personal**: Google Calendar, Health APIs
- **Communication**: Webhooks + polling
- **Rate Limiting**: Token bucket algorithm

---

## 🔄 Data Flow Architecture

### Data Ingestion Pipeline
```
External APIs → Connector Mesh → Validation → Event Bus → PUG Service → ML Layer
```

#### 1. Connector Data Flow
```typescript
interface ConnectorEvent {
  eventId: string;
  userId: string;
  connectorId: string;
  type: 'transaction' | 'calendar' | 'health';
  payload: unknown;
  timestamp: ISO8601String;
  checksum: string;
}

// Example: Bank transaction processing
class BankConnector {
  async processTransactions(userId: string): Promise<ConnectorEvent[]> {
    const transactions = await this.plaidClient.getTransactions(userId);
    return transactions.map(tx => ({
      eventId: generateId(),
      userId,
      connectorId: 'plaid-bank',
      type: 'transaction',
      payload: this.encryptPayload(tx),
      timestamp: new Date().toISOString(),
      checksum: this.calculateChecksum(tx)
    }));
  }
}
```

#### 2. Event Bus Processing
```typescript
// Event schema validation
const EventSchema = z.object({
  eventId: z.string(),
  userId: z.string(),
  connectorId: z.string(),
  type: z.enum(['transaction', 'calendar', 'health']),
  payload: z.unknown(),
  timestamp: z.string(),
  checksum: z.string()
});

// Event processor
class EventProcessor {
  async processEvent(event: ConnectorEvent): Promise<void> {
    // Validate event schema
    const validated = EventSchema.parse(event);
    
    // Publish to event bus
    await this.eventBus.publish('user-events', {
      key: validated.userId,
      value: validated,
      headers: {
        'event-type': validated.type,
        'connector-id': validated.connectorId
      }
    });
    
    // Trigger immediate processing for real-time features
    await this.triggerRealtimeProcessing(validated);
  }
}
```

#### 3. PUG Update Flow
```typescript
class PUGService {
  async updateUserGraph(event: ConnectorEvent): Promise<PUGSnapshot> {
    // Decrypt payload
    const payload = await this.encryption.decrypt(event.payload);
    
    // Create delta
    const delta = this.createDelta(event.type, payload);
    
    // Update graph with audit trail
    const snapshot = await this.graph.appendDelta({
      userId: event.userId,
      delta,
      metadata: {
        eventId: event.eventId,
        connectorId: event.connectorId,
        timestamp: event.timestamp,
        version: this.getCurrentVersion()
      }
    });
    
    // Trigger ML reprocessing
    await this.mlService.processUserUpdate(event.userId, snapshot);
    
    return snapshot;
  }
}
```

### Real-time Query Flow
```
User Query → API Gateway → RAG Service → Vector DB + PUG → LLM → Response
```

#### 1. Query Processing
```typescript
interface QueryRequest {
  userId: string;
  query: string;
  context?: QueryContext;
  scope: PrivacyScope[];
}

class RAGService {
  async processQuery(request: QueryRequest): Promise<QueryResponse> {
    // Retrieve user context from PUG
    const userContext = await this.pugService.getUserContext(
      request.userId, 
      request.scope
    );
    
    // Generate embedding for query
    const queryEmbedding = await this.embeddingService.generate(
      request.query
    );
    
    // Search vector database
    const vectorResults = await this.vectorDB.search({
      vector: queryEmbedding,
      filter: { userId: request.userId },
      limit: 10
    });
    
    // Search graph for relevant context
    const graphResults = await this.pugService.searchGraph(
      request.userId,
      request.query
    );
    
    // Combine results
    const context = this.combineResults(vectorResults, graphResults, userContext);
    
    // Generate response with LLM
    const response = await this.llmService.generate({
      prompt: request.query,
      context,
      userId: request.userId,
      persona: userContext.persona
    });
    
    return {
      response,
      sources: context.sources,
      confidence: response.confidence,
      timestamp: new Date().toISOString()
    };
  }
}
```

---

## 🗄️ Database Architecture

### Primary Database Schema
```sql
-- Users table with privacy features
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  encrypted_profile TEXT, -- Encrypted personal data
  privacy_settings TEXT, -- JSON privacy preferences
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Events table for audit trail
CREATE TABLE events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  connector_id TEXT,
  encrypted_payload TEXT NOT NULL,
  checksum TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- User graph nodes
CREATE TABLE graph_nodes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  node_type TEXT NOT NULL, -- preference, goal, transaction, etc.
  encrypted_data TEXT NOT NULL,
  version INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- User graph edges
CREATE TABLE graph_edges (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  source_node_id TEXT NOT NULL,
  target_node_id TEXT NOT NULL,
  edge_type TEXT NOT NULL,
  weight REAL DEFAULT 1.0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (source_node_id) REFERENCES graph_nodes(id),
  FOREIGN KEY (target_node_id) REFERENCES graph_nodes(id)
);

-- Audit log for compliance
CREATE TABLE audit_log (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  old_value TEXT,
  new_value TEXT,
  performed_by TEXT NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Vector Database Schema (Weaviate)
```typescript
// Weaviate schema definition
const weaviateSchema = {
  class: 'UserDocument',
  description: 'User documents for RAG',
  vectorizer: 'text2vec-openai',
  moduleConfig: {
    'text2vec-openai': {
      model: 'ada-002',
      type: 'text'
    }
  },
  properties: [
    {
      name: 'userId',
      dataType: ['string'],
      description: 'User identifier'
    },
    {
      name: 'content',
      dataType: ['text'],
      description: 'Document content'
    },
    {
      name: 'documentType',
      dataType: ['string'],
      description: 'Type of document'
    },
    {
      name: 'timestamp',
      dataType: ['date'],
      description: 'Document timestamp'
    },
    {
      name: 'tags',
      dataType: ['string[]'],
      description: 'Document tags'
    }
  ]
};
```

---

## 🔐 Security Architecture

### Encryption Strategy
```typescript
// Encryption service implementation
class EncryptionService {
  private readonly masterKey: string;
  private readonly algorithm = 'aes-256-gcm';
  
  constructor(masterKey: string) {
    this.masterKey = masterKey;
  }
  
  async encrypt(data: unknown, userId: string): Promise<EncryptedData> {
    const userKey = await this.deriveUserKey(userId);
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipher(this.algorithm, userKey);
    
    const serialized = JSON.stringify(data);
    let encrypted = cipher.update(serialized, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    return {
      data: encrypted,
      iv: iv.toString('hex'),
      authTag: authTag.toString('hex'),
      algorithm: this.algorithm,
      timestamp: new Date().toISOString()
    };
  }
  
  async decrypt(encryptedData: EncryptedData, userId: string): Promise<unknown> {
    const userKey = await this.deriveUserKey(userId);
    const decipher = crypto.createDecipher(
      this.algorithm, 
      userKey
    );
    
    decipher.setAuthTag(Buffer.from(encryptedData.authTag, 'hex'));
    
    let decrypted = decipher.update(encryptedData.data, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return JSON.parse(decrypted);
  }
  
  private async deriveUserKey(userId: string): Promise<string> {
    return crypto.pbkdf2Sync(
      this.masterKey, 
      userId, 
      10000, 
      32, 
      'sha256'
    ).toString('hex');
  }
}
```

### Authentication & Authorization
```typescript
// JWT token service
class AuthService {
  private readonly jwtSecret: string;
  private readonly refreshTokenSecret: string;
  
  generateTokens(user: User): TokenPair {
    const accessToken = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        scope: this.getUserScope(user)
      },
      this.jwtSecret,
      { expiresIn: '15m' }
    );
    
    const refreshToken = jwt.sign(
      { userId: user.id },
      this.refreshTokenSecret,
      { expiresIn: '7d' }
    );
    
    return { accessToken, refreshToken };
  }
  
  async verifyToken(token: string): Promise<TokenPayload> {
    try {
      const payload = jwt.verify(token, this.jwtSecret) as TokenPayload;
      
      // Check if token is revoked
      const isRevoked = await this.isTokenRevoked(token);
      if (isRevoked) {
        throw new Error('Token revoked');
      }
      
      return payload;
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
  
  private getUserScope(user: User): string[] {
    const scopes = ['read:profile'];
    
    if (user.hasPremium) {
      scopes.push('read:advanced', 'write:automation');
    }
    
    if (user.hasEnterprise) {
      scopes.push('admin:organization');
    }
    
    return scopes;
  }
}
```

### Privacy Controls
```typescript
// Privacy management service
class PrivacyService {
  async checkConsent(
    userId: string, 
    operation: string, 
    dataScope: string[]
  ): Promise<boolean> {
    const userPrivacy = await this.getUserPrivacySettings(userId);
    
    // Check if user has consented to this operation
    const hasConsent = userPrivacy.consents.some(consent => 
      consent.operation === operation && 
      dataScope.every(scope => consent.scopes.includes(scope)) &&
      consent.isActive &&
      new Date(consent.expiresAt) > new Date()
    );
    
    if (!hasConsent) {
      throw new Error(`No consent for operation: ${operation}`);
    }
    
    return true;
  }
  
  async anonymizeData(
    userId: string, 
    data: unknown, 
    level: AnonymizationLevel
  ): Promise<unknown> {
    switch (level) {
      case 'basic':
        return this.basicAnonymization(data);
      case 'differential_privacy':
        return this.differentialPrivacy(data);
      case 'full':
        return this.fullAnonymization(data);
      default:
        throw new Error(`Unknown anonymization level: ${level}`);
    }
  }
  
  private basicAnonymization(data: unknown): unknown {
    // Remove direct identifiers
    const anonymized = { ...data };
    delete anonymized.name;
    delete anonymized.email;
    delete anonymized.phone;
    return anonymized;
  }
  
  private differentialPrivacy(data: unknown): unknown {
    // Add statistical noise
    return this.addLaplaceNoise(data, epsilon = 1.0);
  }
  
  private fullAnonymization(data: unknown): unknown {
    // Complete anonymization
    return this.hashAllFields(data);
  }
}
```

---

## 🚀 Performance Optimization

### Caching Strategy
```typescript
// Multi-level caching
class CacheService {
  private readonly l1Cache: Map<string, any> = new Map(); // Memory
  private readonly l2Cache: Redis; // Redis
  private readonly l3Cache: CDN; // CDN for static assets
  
  async get<T>(key: string): Promise<T | null> {
    // L1: Memory cache (fastest)
    if (this.l1Cache.has(key)) {
      return this.l1Cache.get(key);
    }
    
    // L2: Redis cache (fast)
    const l2Value = await this.l2Cache.get(key);
    if (l2Value) {
      this.l1Cache.set(key, l2Value);
      return l2Value;
    }
    
    // L3: CDN cache (moderate)
    const l3Value = await this.l3Cache.get(key);
    if (l3Value) {
      this.l1Cache.set(key, l3Value);
      this.l2Cache.set(key, l3Value, 'EX', 3600);
      return l3Value;
    }
    
    return null;
  }
  
  async set<T>(key: string, value: T, ttl: number = 3600): Promise<void> {
    this.l1Cache.set(key, value);
    await this.l2Cache.set(key, value, 'EX', ttl);
    await this.l3Cache.set(key, value, ttl);
  }
}
```

### Database Optimization
```typescript
// Query optimization service
class QueryOptimizer {
  async optimizeUserQuery(
    userId: string, 
    query: string, 
    limit: number = 10
  ): Promise<OptimizedQuery> {
    // Analyze query patterns
    const queryPlan = await this.analyzeQuery(query);
    
    // Add appropriate indexes
    const indexes = this.generateIndexes(queryPlan);
    
    // Optimize for user-specific data
    const userOptimized = this.applyUserFilters(queryPlan, userId);
    
    // Add pagination
    const paginated = this.applyPagination(userOptimized, limit);
    
    return {
      query: paginated,
      indexes,
      estimatedCost: queryPlan.cost,
      executionPlan: queryPlan.plan
    };
  }
  
  private generateIndexes(queryPlan: QueryPlan): Index[] {
    const indexes: Index[] = [];
    
    // Add user_id index for all queries
    indexes.push({
      name: 'idx_user_id',
      columns: ['user_id'],
      type: 'btree'
    });
    
    // Add timestamp index for time-based queries
    if (queryPlan.hasTimeFilter) {
      indexes.push({
        name: 'idx_timestamp',
        columns: ['created_at'],
        type: 'btree'
      });
    }
    
    // Add composite indexes for complex queries
    if (queryPlan.hasComplexFilter) {
      indexes.push({
        name: 'idx_user_composite',
        columns: ['user_id', 'event_type', 'created_at'],
        type: 'btree'
      });
    }
    
    return indexes;
  }
}
```

### Load Balancing
```typescript
// Load balancer configuration
class LoadBalancer {
  private readonly servers: Server[] = [];
  private readonly healthChecker: HealthChecker;
  
  constructor(servers: Server[]) {
    this.servers = servers;
    this.healthChecker = new HealthChecker(servers);
    this.startHealthChecks();
  }
  
  async selectServer(request: Request): Promise<Server> {
    const healthyServers = await this.getHealthyServers();
    
    if (healthyServers.length === 0) {
      throw new Error('No healthy servers available');
    }
    
    // Use consistent hashing for user affinity
    const userId = this.extractUserId(request);
    const hash = this.consistentHash(userId);
    
    const serverIndex = hash % healthyServers.length;
    return healthyServers[serverIndex];
  }
  
  private async getHealthyServers(): Promise<Server[]> {
    return this.servers.filter(server => 
      this.healthChecker.isHealthy(server.id)
    );
  }
  
  private consistentHash(key: string): number {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      const char = key.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  }
}
```

---

## 📊 Monitoring & Observability

### Metrics Collection
```typescript
// Metrics service
class MetricsService {
  private readonly prometheus: Prometheus;
  
  constructor() {
    this.prometheus = new Prometheus();
    this.setupDefaultMetrics();
  }
  
  private setupDefaultMetrics(): void {
    // Request metrics
    this.httpRequestsTotal = new prometheus.Counter({
      name: 'http_requests_total',
      help: 'Total number of HTTP requests',
      labelNames: ['method', 'route', 'status_code']
    });
    
    this.httpRequestDuration = new prometheus.Histogram({
      name: 'http_request_duration_seconds',
      help: 'HTTP request duration in seconds',
      labelNames: ['method', 'route'],
      buckets: [0.1, 0.5, 1, 2, 5]
    });
    
    // Business metrics
    this.userRegistrations = new prometheus.Counter({
      name: 'user_registrations_total',
      help: 'Total number of user registrations'
    });
    
    this.mlPredictions = new prometheus.Counter({
      name: 'ml_predictions_total',
      help: 'Total number of ML predictions',
      labelNames: ['model', 'prediction_type']
    });
    
    // System metrics
    this.databaseConnections = new prometheus.Gauge({
      name: 'database_connections_active',
      help: 'Number of active database connections'
    });
  }
  
  recordHttpRequest(method: string, route: string, statusCode: number, duration: number): void {
    this.httpRequestsTotal.inc({ method, route, status_code: statusCode });
    this.httpRequestDuration.observe({ method, route }, duration / 1000);
  }
  
  recordUserRegistration(): void {
    this.userRegistrations.inc();
  }
  
  recordMLPrediction(model: string, predictionType: string): void {
    this.mlPredictions.inc({ model, prediction_type: predictionType });
  }
}
```

### Logging Strategy
```typescript
// Structured logging service
class LoggingService {
  private readonly logger: winston.Logger;
  
  constructor() {
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json()
      ),
      transports: [
        new winston.transports.File({ 
          filename: 'error.log', 
          level: 'error' 
        }),
        new winston.transports.File({ 
          filename: 'combined.log' 
        }),
        new winston.transports.Console({
          format: winston.format.simple()
        })
      ]
    });
  }
  
  logUserAction(userId: string, action: string, metadata?: any): void {
    this.logger.info('User action', {
      userId,
      action,
      metadata,
      timestamp: new Date().toISOString(),
      service: 'user-service'
    });
  }
  
  logError(error: Error, context?: any): void {
    this.logger.error('Application error', {
      error: error.message,
      stack: error.stack,
      context,
      timestamp: new Date().toISOString(),
      service: 'application'
    });
  }
  
  logPerformance(operation: string, duration: number, metadata?: any): void {
    this.logger.info('Performance metric', {
      operation,
      duration,
      metadata,
      timestamp: new Date().toISOString(),
      service: 'performance'
    });
  }
}
```

### Health Checks
```typescript
// Health check service
class HealthCheckService {
  private readonly checks: Map<string, HealthCheck> = new Map();
  
  constructor() {
    this.setupDefaultChecks();
  }
  
  private setupDefaultChecks(): void {
    // Database health check
    this.addCheck('database', async () => {
      try {
        await this.db.query('SELECT 1');
        return { status: 'healthy', message: 'Database connected' };
      } catch (error) {
        return { status: 'unhealthy', message: error.message };
      }
    });
    
    // Redis health check
    this.addCheck('redis', async () => {
      try {
        await this.redis.ping();
        return { status: 'healthy', message: 'Redis connected' };
      } catch (error) {
        return { status: 'unhealthy', message: error.message };
      }
    });
    
    // External API health check
    this.addCheck('external-api', async () => {
      try {
        const response = await fetch('https://api.z-ai.com/health');
        if (response.ok) {
          return { status: 'healthy', message: 'External API accessible' };
        } else {
          return { status: 'unhealthy', message: 'External API error' };
        }
      } catch (error) {
        return { status: 'unhealthy', message: error.message };
      }
    });
  }
  
  async runHealthChecks(): Promise<HealthStatus> {
    const results: Record<string, HealthCheckResult> = {};
    let overallStatus: 'healthy' | 'unhealthy' = 'healthy';
    
    for (const [name, check] of this.checks) {
      try {
        const result = await Promise.race([
          check(),
          new Promise<HealthCheckResult>((_, reject) => 
            setTimeout(() => reject(new Error('Timeout')), 5000)
          )
        ]) as HealthCheckResult;
        
        results[name] = result;
        
        if (result.status === 'unhealthy') {
          overallStatus = 'unhealthy';
        }
      } catch (error) {
        results[name] = {
          status: 'unhealthy',
          message: error.message
        };
        overallStatus = 'unhealthy';
      }
    }
    
    return {
      status: overallStatus,
      checks: results,
      timestamp: new Date().toISOString()
    };
  }
}
```

---

## 🔄 Deployment Architecture

### Container Configuration
```dockerfile
# Dockerfile for application
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# Build application
FROM base AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### Kubernetes Deployment
```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: life-os-api
  labels:
    app: life-os-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: life-os-api
  template:
    metadata:
      labels:
        app: life-os-api
    spec:
      containers:
      - name: api
        image: life-os/api:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: url
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: jwt-secret
              key: secret
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: life-os-api-service
spec:
  selector:
    app: life-os-api
  ports:
    - protocol: TCP
      port: 80
      targetPort: 3000
  type: LoadBalancer
```

### CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
    - run: npm ci
    - run: npm run lint
    - run: npm run test
    - run: npm run build

  security:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Run security audit
      run: npm audit --audit-level high
    - name: Run Snyk security scan
      uses: snyk/actions/node@master
      env:
        SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}

  deploy:
    needs: [test, security]
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Build and push Docker image
      uses: docker/build-push-action@v3
      with:
        context: .
        push: true
        tags: life-os/api:latest
        registry: ghcr.io
        username: ${{ github.actor }}
        password: ${{ secrets.GITHUB_TOKEN }}
    - name: Deploy to Kubernetes
      run: |
        echo "${{ secrets.KUBECONFIG }}" | base64 -d > kubeconfig
        export KUBECONFIG=kubeconfig
        kubectl set image deployment/life-os-api api=ghcr.io/life-os/api:latest
        kubectl rollout status deployment/life-os-api
```

---

## 🧪 Testing Strategy

### Unit Testing
```typescript
// Example unit test for PUG service
import { PUGService } from '../services/PUGService';
import { EncryptionService } from '../services/EncryptionService';

describe('PUGService', () => {
  let pugService: PUGService;
  let encryptionService: EncryptionService;
  
  beforeEach(() => {
    encryptionService = new EncryptionService('test-key');
    pugService = new PUGService(encryptionService);
  });
  
  describe('updateUserPreferences', () => {
    it('should update user preferences with valid consent', async () => {
      const userId = 'user123';
      const preferences = { riskAppetite: 0.7, tone: 'casual' };
      const consentToken = 'valid-consent-token';
      
      const result = await pugService.updateUserPreferences(
        userId, 
        preferences, 
        consentToken
      );
      
      expect(result).toBeDefined();
      expect(result.userId).toBe(userId);
      expect(result.version).toBeGreaterThan(0);
    });
    
    it('should throw error with invalid consent', async () => {
      const userId = 'user123';
      const preferences = { riskAppetite: 0.7 };
      const consentToken = 'invalid-token';
      
      await expect(
        pugService.updateUserPreferences(userId, preferences, consentToken)
      ).rejects.toThrow('Invalid consent token');
    });
  });
});
```

### Integration Testing
```typescript
// Example integration test for connector flow
import { ConnectorService } from '../services/ConnectorService';
import { EventProcessor } from '../services/EventProcessor';
import { PUGService } from '../services/PUGService';

describe('Connector Integration', () => {
  let connectorService: ConnectorService;
  let eventProcessor: EventProcessor;
  let pugService: PUGService;
  
  beforeAll(async () => {
    // Setup test database and services
    await setupTestDatabase();
    connectorService = new ConnectorService();
    eventProcessor = new EventProcessor();
    pugService = new PUGService();
  });
  
  it('should process bank transaction through entire pipeline', async () => {
    const userId = 'test-user';
    const transaction = {
      amount: 100,
      category: 'dining',
      date: '2025-06-17',
      description: 'Test restaurant'
    };
    
    // Step 1: Connector processes transaction
    const connectorEvent = await connectorService.processTransaction(
      userId, 
      transaction
    );
    
    expect(connectorEvent).toBeDefined();
    expect(connectorEvent.userId).toBe(userId);
    
    // Step 2: Event processor handles event
    await eventProcessor.processEvent(connectorEvent);
    
    // Step 3: PUG is updated
    const userSnapshot = await pugService.getUserSnapshot(userId);
    expect(userSnapshot.data.financial_holdings).toBeDefined();
    
    // Step 4: ML processes update
    const mlInsights = await pugService.getMLInsights(userId);
    expect(mlInsights).toBeDefined();
  });
});
```

### Load Testing
```typescript
// Load testing with Artillery
// artillery-config.yml
config:
  target: 'http://localhost:3000'
  phases:
    - duration: 60
      arrivalRate: 10
      name: "Warm up"
    - duration: 120
      arrivalRate: 50
      name: "Ramp up load"
    - duration: 300
      arrivalRate: 100
      name: "Sustained load"
  processor: "./test-processor.js"

scenarios:
  - name: "User Query Flow"
    weight: 70
    flow:
      - post:
          url: "/api/auth/login"
          json:
            email: "test@example.com"
            password: "password"
          capture:
            - json: "$.accessToken"
              as: "token"
      - get:
          url: "/api/pug/user/{{ userId }}/snapshot"
          headers:
            Authorization: "Bearer {{ token }}"
      - post:
          url: "/api/rag/query"
          headers:
            Authorization: "Bearer {{ token }}"
          json:
            query: "What's my financial status?"
            userId: "{{ userId }}"
            
  - name: "Connector Data Flow"
    weight: 30
    flow:
      - post:
          url: "/api/connectors/plaid/transactions"
          headers:
            Authorization: "Bearer {{ token }}"
          json:
            userId: "{{ userId }}"
            transactions: {{ $randomBankTransactions() }}
```

---

## 📈 Scalability Considerations

### Horizontal Scaling
```typescript
// Scalable service architecture
class ScalableService {
  private readonly instances: ServiceInstance[] = [];
  private readonly loadBalancer: LoadBalancer;
  
  constructor() {
    this.loadBalancer = new LoadBalancer();
    this.autoScaling = new AutoScaling();
  }
  
  async handleRequest(request: Request): Promise<Response> {
    const instance = await this.loadBalancer.selectInstance(request);
    return instance.process(request);
  }
  
  async scaleUp(): Promise<void> {
    const newInstance = await this.createInstance();
    this.instances.push(newInstance);
    await this.loadBalancer.addInstance(newInstance);
  }
  
  async scaleDown(): Promise<void> {
    if (this.instances.length > 1) {
      const instance = this.instances.pop();
      await this.loadBalancer.removeInstance(instance);
      await instance.shutdown();
    }
  }
}
```

### Database Sharding
```typescript
// Sharding strategy for user data
class ShardingService {
  private readonly shards: Map<string, DatabaseShard> = new Map();
  
  constructor() {
    this.initializeShards();
  }
  
  private initializeShards(): void {
    // Create shards based on user ID hash
    for (let i = 0; i < 10; i++) {
      const shard = new DatabaseShard(`shard_${i}`);
      this.shards.set(`shard_${i}`, shard);
    }
  }
  
  getShardForUser(userId: string): DatabaseShard {
    const hash = this.hashUserId(userId);
    const shardIndex = hash % this.shards.size;
    const shardKey = `shard_${shardIndex}`;
    return this.shards.get(shardKey);
  }
  
  async getUserData(userId: string): Promise<UserData> {
    const shard = this.getShardForUser(userId);
    return shard.getUserData(userId);
  }
  
  async updateUserData(userId: string, data: UserData): Promise<void> {
    const shard = this.getShardForUser(userId);
    await shard.updateUserData(userId, data);
  }
  
  private hashUserId(userId: string): number {
    let hash = 0;
    for (let i = 0; i < userId.length; i++) {
      const char = userId.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
}
```

---

## 🔮 Future Architecture Considerations

### Microservices Evolution
```typescript
// Service mesh configuration
interface ServiceMeshConfig {
  services: {
    name: string;
    version: string;
    endpoints: string[];
    healthCheck: string;
    dependencies: string[];
  }[];
  routing: {
    loadBalancing: 'round-robin' | 'consistent-hash' | 'least-connections';
    circuitBreaker: {
      failureThreshold: number;
      recoveryTimeout: number;
    };
    retries: {
      maxAttempts: number;
      backoff: 'exponential' | 'linear';
    };
  };
  security: {
    mtls: boolean;
    authentication: 'jwt' | 'oauth2';
    authorization: 'rbac' | 'abac';
  };
}
```

### Event-Driven Architecture
```typescript
// Event sourcing implementation
class EventStore {
  async saveEvent(aggregateId: string, event: DomainEvent): Promise<void> {
    const eventRecord = {
      id: generateId(),
      aggregateId,
      eventType: event.constructor.name,
      eventData: JSON.stringify(event),
      eventVersion: 1,
      timestamp: new Date().toISOString()
    };
    
    await this.db.collection('events').insertOne(eventRecord);
  }
  
  async getEvents(aggregateId: string): Promise<DomainEvent[]> {
    const eventRecords = await this.db
      .collection('events')
      .find({ aggregateId })
      .sort({ timestamp: 1 })
      .toArray();
    
    return eventRecords.map(record => 
      this.deserializeEvent(record)
    );
  }
  
  private deserializeEvent(record: EventRecord): DomainEvent {
    const eventClass = this.eventRegistry.get(record.eventType);
    const eventData = JSON.parse(record.eventData);
    return Object.assign(new eventClass(), eventData);
  }
}
```

---

*Last Updated: 2025-06-17*
*Version: 1.0.0*