import { config } from 'dotenv';

config();

// Environment validation
const requiredEnvVars = [
  'NODE_ENV',
  'PORT',
  'FIREBASE_PROJECT_ID',
  'FIREBASE_API_KEY',
  'FIREBASE_AUTH_DOMAIN',
];

// Check for required environment variables
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}

// Environment types
export type Environment = 'development' | 'staging' | 'production' | 'test';

// Database configuration interface (kept for compatibility, but not used with Firebase)
export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  url?: string;
  ssl?: boolean;
  maxConnections?: number;
  idleTimeout?: number;
}

// Firebase configuration interface (Client SDK)
export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId: string;
}

// VertexAI configuration interface
export interface VertexAIConfig {
  project: string;
  location: string;
  model: string;
  credentialsPath?: string;
}

// Application configuration interface
export interface AppConfig {
  name: string;
  version: string;
  description: string;
  environment: Environment;
  port: number;
  host: string;
  cors: {
    origin: string[];
    credentials: boolean;
  };
  rateLimit: {
    windowMs: number;
    max: number;
  };
  jwt: {
    secret: string;
    expiresIn: string;
    refreshExpiresIn: string;
  };
  logging: {
    level: string;
    format: string;
  };
}

// Main configuration object
export const envs = {
  // Application
  app: {
    name: process.env.APP_NAME ?? 'DetonApp Backend',
    version: process.env.APP_VERSION ?? '1.0.0',
    description: process.env.APP_DESCRIPTION ?? 'Backend API for DetonApp',
    environment: (process.env.NODE_ENV as Environment) ?? 'development',
    port: parseInt(process.env.PORT ?? '8080', 10),
    host: process.env.HOST ?? 'localhost',
  } as AppConfig,

  // Database (not used with Firebase, kept for compatibility)
  database: {
    host: process.env.DATABASE_HOST ?? '',
    port: parseInt(process.env.DATABASE_PORT ?? '5432', 10),
    username: process.env.DATABASE_USERNAME ?? '',
    password: process.env.DATABASE_PASSWORD ?? '',
    database: process.env.DATABASE_NAME ?? '',
    url: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'true',
    maxConnections: parseInt(process.env.DATABASE_MAX_CONNECTIONS ?? '10', 10),
    idleTimeout: parseInt(process.env.DATABASE_IDLE_TIMEOUT ?? '30000', 10),
  } as DatabaseConfig,

  // Firebase (Client SDK configuration)
  firebase: {
    apiKey: process.env.FIREBASE_API_KEY ?? '',
    authDomain: process.env.FIREBASE_AUTH_DOMAIN ?? '',
    projectId: process.env.FIREBASE_PROJECT_ID ?? '',
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET ?? '',
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID ?? '',
    appId: process.env.FIREBASE_APP_ID ?? '',
    measurementId: process.env.FIREBASE_MEASUREMENT_ID ?? '',
  } as FirebaseConfig,

  // CORS
  cors: {
    origin:
      process.env.CORS_ORIGIN === '*'
        ? true
        : (process.env.CORS_ORIGIN?.split(',') ?? [
            'http://localhost:8080',
            'http://localhost:8081',
          ]),
    credentials: process.env.CORS_CREDENTIALS === 'true',
  },

  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? '900000', 10), // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX ?? '100', 10), // limit each IP to 100 requests per windowMs
  },

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET ?? 'your-secret-key-change-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN ?? '1h',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL ?? 'info',
    format: process.env.LOG_FORMAT ?? 'combined',
  },

  // External APIs
  external: {
    googleMaps: {
      apiKey: process.env.GOOGLE_MAPS_API_KEY ?? '',
    },
    stripe: {
      secretKey: process.env.STRIPE_SECRET_KEY ?? '',
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY ?? '',
    },
  },

  // File Upload
  upload: {
    maxSize: parseInt(process.env.UPLOAD_MAX_SIZE ?? '5242880', 10), // 5MB
    allowedTypes: process.env.UPLOAD_ALLOWED_TYPES?.split(',') ?? [
      'image/jpeg',
      'image/png',
      'image/gif',
    ],
    uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
  },

  // Cache
  cache: {
    ttl: parseInt(process.env.CACHE_TTL ?? '3600', 10), // 1 hour
    checkPeriod: parseInt(process.env.CACHE_CHECK_PERIOD ?? '600', 10), // 10 minutes
  },

  // VertexAI
  vertexAI: {
    project: process.env.VERTEX_AI_PROJECT ?? 'velovos-64710',
    location: process.env.VERTEX_AI_LOCATION ?? 'us-central1',
    model: process.env.VERTEX_AI_MODEL ?? 'gemini-2.0-flash-001',
    credentialsPath: process.env.GOOGLE_APPLICATION_CREDENTIALS,
  } as VertexAIConfig,
};

// Helper functions
export const isDevelopment = envs.app.environment === 'development';
export const isProduction = envs.app.environment === 'production';
export const isTest = envs.app.environment === 'test';
export const isStaging = envs.app.environment === 'staging';

// Database URL builder
export const getDatabaseUrl = (): string => {
  if (envs.database.url) {
    return envs.database.url;
  }

  return `postgresql://${envs.database.username}:${envs.database.password}@${envs.database.host}:${envs.database.port}/${envs.database.database}`;
};

// Validation helpers
export const validateConfig = (): void => {
  // Validate port
  if (envs.app.port < 1 || envs.app.port > 65535) {
    throw new Error('Invalid port number');
  }

  // Validate database port
  if (envs.database.port < 1 || envs.database.port > 65535) {
    throw new Error('Invalid database port number');
  }

  // Validate JWT secret in production
  if (
    isProduction &&
    envs.jwt.secret === 'your-secret-key-change-in-production'
  ) {
    throw new Error('JWT_SECRET must be set in production environment');
  }

  // Validate Firebase config if using Firebase
  if (envs.firebase.projectId && !envs.firebase.apiKey) {
    throw new Error('Firebase API key is required when project ID is provided');
  }
};

// Call validation on import
validateConfig();
