// Export main configuration
export {
  envs,
  getDatabaseUrl,
  isDevelopment,
  isProduction,
  isStaging,
  isTest,
  validateConfig,
} from './envs';

// Export configuration types
export type {
  AppConfig,
  DatabaseConfig,
  Environment,
  FirebaseConfig,
} from './envs';
