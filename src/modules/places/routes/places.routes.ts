import { Router } from 'express';
import { PlacesController } from '../controllers/places.controller';
import { PlaceRepository } from '../repositories/place.repository';

export class PlacesRoutes {
  private router: Router;
  private controller: PlacesController;

  constructor(placeRepository: PlaceRepository) {
    this.router = Router();
    this.controller = new PlacesController(placeRepository);
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // Basic CRUD routes
    this.router.post('/', this.controller.createPlace.bind(this.controller));
    this.router.get('/', this.controller.getAllPlaces.bind(this.controller));
    this.router.get('/:id', this.controller.getPlaceById.bind(this.controller));
    this.router.put('/:id', this.controller.updatePlace.bind(this.controller));
    this.router.delete(
      '/:id',
      this.controller.deletePlace.bind(this.controller),
    );

    // Advanced query routes
    this.router.get(
      '/location/nearby',
      this.controller.findPlacesByLocation.bind(this.controller),
    );
    this.router.get(
      '/tags/search',
      this.controller.findPlacesByTags.bind(this.controller),
    );
    this.router.get(
      '/price/range',
      this.controller.findPlacesByPriceRange.bind(this.controller),
    );
    this.router.get(
      '/search/name',
      this.controller.searchPlacesByName.bind(this.controller),
    );
    this.router.get(
      '/room-type/:roomTypeName',
      this.controller.findPlacesWithRoomType.bind(this.controller),
    );
    this.router.get(
      '/budget/:maxBudget',
      this.controller.findPlacesInBudget.bind(this.controller),
    );
    this.router.get(
      '/social-media/with',
      this.controller.findPlacesWithSocialMedia.bind(this.controller),
    );
    this.router.get(
      '/price/average',
      this.controller.getPlacesByAveragePrice.bind(this.controller),
    );
    this.router.get(
      '/nearby/:maxDistance',
      this.controller.findPlacesNearby.bind(this.controller),
    );

    // Room type management routes
    this.router.post(
      '/:id/room-types',
      this.controller.addRoomType.bind(this.controller),
    );
    this.router.put(
      '/:id/room-types/:roomTypeId',
      this.controller.updateRoomType.bind(this.controller),
    );
    this.router.delete(
      '/:id/room-types/:roomTypeId',
      this.controller.removeRoomType.bind(this.controller),
    );

    // Social link management routes
    this.router.post(
      '/:id/social-links',
      this.controller.addSocialLink.bind(this.controller),
    );
    this.router.put(
      '/:id/social-links/:socialLinkId',
      this.controller.updateSocialLink.bind(this.controller),
    );
    this.router.delete(
      '/:id/social-links/:socialLinkId',
      this.controller.removeSocialLink.bind(this.controller),
    );

    // Tag management routes
    this.router.post('/:id/tags', this.controller.addTag.bind(this.controller));
    this.router.delete(
      '/:id/tags/:tag',
      this.controller.removeTag.bind(this.controller),
    );

    // AI-Enhanced routes
    this.router.post(
      '/ai/recommendation',
      this.controller.getPlacesWithAIRecommendation.bind(this.controller),
    );
    this.router.post(
      '/ai/generate',
      this.controller.generateContent.bind(this.controller),
    );
    this.router.post(
      '/ai/chat',
      this.controller.chatWithAI.bind(this.controller),
    );
    this.router.post(
      '/ai/search',
      this.controller.searchPlacesWithAI.bind(this.controller),
    );

    // Local recommendations route
    this.router.post(
      '/recommendations/local',
      this.controller.getLocalRecommendations.bind(this.controller),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}
