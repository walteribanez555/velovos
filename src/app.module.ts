import { Router } from 'express';
import { AddsOnModule } from './modules/adds-on/adds-on.module';
import { PlacesModule } from './modules/places/places.module';
import { DatabaseService } from './shared/services/database.service';

export class AppModule {
  private addsOnModule: AddsOnModule;
  private placesModule: PlacesModule;
  private router: Router;
  private databaseService: DatabaseService;

  constructor() {
    this.databaseService = DatabaseService.getInstance();
    this.addsOnModule = new AddsOnModule();
    this.placesModule = new PlacesModule();
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // Adds-on routes
    this.router.use('/adds-on', this.addsOnModule.getRouter());

    // Places routes
    this.router.use('/places', this.placesModule.getRouter());
  }

  getAddsOnModule(): AddsOnModule {
    return this.addsOnModule;
  }

  getPlacesModule(): PlacesModule {
    return this.placesModule;
  }

  getAllModules() {
    return {
      addsOn: this.addsOnModule,
      places: this.placesModule,
    };
  }

  getRouter(): Router {
    return this.router;
  }

  async initialize(): Promise<void> {
    try {
      await this.databaseService.initialize();
      console.log('✅ AppModule initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize AppModule:', error);
      throw error;
    }
  }
}
