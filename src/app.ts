import { envs } from './configs';
import { DatabaseService } from './shared/services/database.service';

export class Application {
  private databaseService: DatabaseService;

  constructor() {
    this.databaseService = DatabaseService.getInstance();
  }

  public async initialize(): Promise<void> {
    try {
      console.log('🚀 Initializing DetonApp Backend...');

      // Initialize database connection
      await this.databaseService.initialize();

      console.log('✅ Application initialized successfully');
      console.log(`📊 Environment: ${envs.app.environment}`);
      console.log(`🌐 Server will run on: ${envs.app.host}:${envs.app.port}`);
    } catch (error) {
      console.error('❌ Application initialization failed:', error);
      throw error;
    }
  }

  public getDatabaseService(): DatabaseService {
    return this.databaseService;
  }

  public async healthCheck(): Promise<boolean> {
    try {
      const dbHealth = await this.databaseService.healthCheck();
      return dbHealth;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

// Export singleton instance
export const app = new Application();
