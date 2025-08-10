import { AddsOnRepository } from './repositories/adds-on.repository';
import { AddsOnRepositoryImpl } from './repositories/implementations/adds-on.repository.impl';
import { AddsOnRoutes } from './routes/adds-on.routes';
import { AddsOnService } from './services/adds-on.service';

export class AddsOnModule {
  private addsOnService: AddsOnService;
  private addsOnRepository: AddsOnRepository;
  private addsOnRoutes: AddsOnRoutes;

  constructor(addsOnRepository?: AddsOnRepository) {
    this.addsOnRepository = addsOnRepository ?? new AddsOnRepositoryImpl();
    this.addsOnService = new AddsOnService(this.addsOnRepository);
    this.addsOnRoutes = new AddsOnRoutes(this.addsOnRepository);
  }

  getService(): AddsOnService {
    return this.addsOnService;
  }

  getRepository(): AddsOnRepository {
    return this.addsOnRepository;
  }

  getRoutes(): AddsOnRoutes {
    return this.addsOnRoutes;
  }

  getRouter() {
    return this.addsOnRoutes.getRouter();
  }
}

// Export all module components
export * from './index';
