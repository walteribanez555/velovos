import { Router } from 'express';
import { AddsOnController } from '../controllers/adds-on.controller';
import { AddsOnRepository } from '../repositories/adds-on.repository';

export class AddsOnRoutes {
  private router: Router;
  private controller: AddsOnController;

  constructor(addsOnRepository: AddsOnRepository) {
    this.router = Router();
    this.controller = new AddsOnController(addsOnRepository);
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // Basic CRUD routes
    this.router.post('/', this.controller.createAd.bind(this.controller));
    this.router.get('/', this.controller.getAllAds.bind(this.controller));
    this.router.get('/:id', this.controller.getAdById.bind(this.controller));
    this.router.put('/:id', this.controller.updateAd.bind(this.controller));
    this.router.delete('/:id', this.controller.deleteAd.bind(this.controller));

    // Advanced query routes
    this.router.get(
      '/type/:type',
      this.controller.getAdsByType.bind(this.controller),
    );
    this.router.get(
      '/active/all',
      this.controller.getActiveAds.bind(this.controller),
    );
    this.router.get(
      '/priority/:minPriority',
      this.controller.getAdsByPriority.bind(this.controller),
    );
    this.router.get(
      '/tags/search',
      this.controller.getAdsByTags.bind(this.controller),
    );
    this.router.get(
      '/audience/:audience',
      this.controller.getAdsByTargetAudience.bind(this.controller),
    );
    this.router.get(
      '/promotions/valid',
      this.controller.getValidPromotions.bind(this.controller),
    );
    this.router.get(
      '/discounts/all',
      this.controller.getAdsWithDiscount.bind(this.controller),
    );
    this.router.get(
      '/top/:limit',
      this.controller.getTopPriorityAds.bind(this.controller),
    );

    // Status management routes
    this.router.patch(
      '/:id/activate',
      this.controller.activateAd.bind(this.controller),
    );
    this.router.patch(
      '/:id/deactivate',
      this.controller.deactivateAd.bind(this.controller),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}
