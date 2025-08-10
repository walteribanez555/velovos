import { PlaceRepositoryImpl } from './repositories/implementations/place.repository.impl';
import { PlaceRepository } from './repositories/place.repository';
import { PlacesRoutes } from './routes/places.routes';
import { PlaceService } from './services/place.service';

export class PlacesModule {
  private placeService: PlaceService;
  private placeRepository: PlaceRepository;
  private placesRoutes: PlacesRoutes;

  constructor(placeRepository?: PlaceRepository) {
    this.placeRepository = placeRepository ?? new PlaceRepositoryImpl();
    this.placeService = new PlaceService(this.placeRepository);
    this.placesRoutes = new PlacesRoutes(this.placeRepository);
  }

  getService(): PlaceService {
    return this.placeService;
  }

  getRepository(): PlaceRepository {
    return this.placeRepository;
  }

  getRoutes(): PlacesRoutes {
    return this.placesRoutes;
  }

  getRouter() {
    return this.placesRoutes.getRouter();
  }
}

// Export all module components
export * from './index';
