import { FirebaseService } from './firebase.service';
import { collection, getDocs, limit, query } from 'firebase/firestore';

export class DatabaseService {
  private static instance: DatabaseService;
  private firebaseService: FirebaseService;

  private constructor() {
    this.firebaseService = FirebaseService.getInstance();
  }

  public static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  public async initialize(): Promise<void> {
    try {
      // Initialize Firebase connection
      const firestore = this.firebaseService.getFirestore();

      // Test the connection by trying to read from a test collection
      const healthCheckRef = collection(firestore, '_health_check');
      const healthCheckQuery = query(healthCheckRef, limit(1));
      await getDocs(healthCheckQuery);

      console.log('✅ Database connection established successfully');
    } catch (error) {
      console.error('❌ Failed to connect to database:', error);
      throw new Error(
        `Database initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  public async healthCheck(): Promise<boolean> {
    try {
      const firestore = this.firebaseService.getFirestore();
      const healthCheckRef = collection(firestore, '_health_check');
      const healthCheckQuery = query(healthCheckRef, limit(1));
      await getDocs(healthCheckQuery);
      return true;
    } catch (error) {
      console.error('Database health check failed:', error);
      return false;
    }
  }

  public getFirebaseService(): FirebaseService {
    return this.firebaseService;
  }
}
