import { Request, Response } from 'express';
import { CreateAdDto, UpdateAdDto } from '../dtos/adds-on.dto';
import { AddsOnRepository } from '../repositories/adds-on.repository';
import { AddsOnService } from '../services/adds-on.service';

export class AddsOnController {
  private addsOnService: AddsOnService;

  constructor(addsOnRepository: AddsOnRepository) {
    this.addsOnService = new AddsOnService(addsOnRepository);
  }

  // Basic CRUD handlers
  async createAd(req: Request, res: Response): Promise<void> {
    try {
      const adData: CreateAdDto = req.body;
      const newAd = await this.addsOnService.createAd(adData);
      res.status(201).json({
        success: true,
        data: newAd,
        message: 'Ad created successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create ad',
      });
    }
  }

  async getAllAds(req: Request, res: Response): Promise<void> {
    try {
      const ads = await this.addsOnService.getAllAds();
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch ads',
      });
    }
  }

  async getAdById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const ad = await this.addsOnService.getAdById(id);
      res.status(200).json({
        success: true,
        data: ad,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        error: error instanceof Error ? error.message : 'Ad not found',
      });
    }
  }

  async updateAd(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData: UpdateAdDto = req.body;
      const updatedAd = await this.addsOnService.updateAd(id, updateData);
      res.status(200).json({
        success: true,
        data: updatedAd,
        message: 'Ad updated successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update ad',
      });
    }
  }

  async deleteAd(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await this.addsOnService.deleteAd(id);
      res.status(200).json({
        success: true,
        message: 'Ad deleted successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete ad',
      });
    }
  }

  // Advanced query handlers
  async getAdsByType(req: Request, res: Response): Promise<void> {
    try {
      const { type } = req.params;
      const ads = await this.addsOnService.getAdsByType(type as any);
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch ads by type',
      });
    }
  }

  async getActiveAds(req: Request, res: Response): Promise<void> {
    try {
      const ads = await this.addsOnService.getActiveAds();
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to fetch active ads',
      });
    }
  }

  async getAdsByPriority(req: Request, res: Response): Promise<void> {
    try {
      const { minPriority } = req.params;
      const ads = await this.addsOnService.getAdsByPriority(
        parseInt(minPriority, 10),
      );
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch ads by priority',
      });
    }
  }

  async getAdsByTags(req: Request, res: Response): Promise<void> {
    try {
      const { tags } = req.query;
      const tagArray = Array.isArray(tags)
        ? tags.filter((tag): tag is string => typeof tag === 'string')
        : tags
          ? [tags as string]
          : [];
      const ads = await this.addsOnService.getAdsByTags(tagArray);
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch ads by tags',
      });
    }
  }

  async getAdsByTargetAudience(req: Request, res: Response): Promise<void> {
    try {
      const { audience } = req.params;
      const ads = await this.addsOnService.getAdsByTargetAudience(audience);
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch ads by target audience',
      });
    }
  }

  async getValidPromotions(req: Request, res: Response): Promise<void> {
    try {
      const ads = await this.addsOnService.getValidPromotions();
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch valid promotions',
      });
    }
  }

  async getAdsWithDiscount(req: Request, res: Response): Promise<void> {
    try {
      const ads = await this.addsOnService.getAdsWithDiscount();
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch ads with discount',
      });
    }
  }

  async getTopPriorityAds(req: Request, res: Response): Promise<void> {
    try {
      const { limit } = req.params;
      const ads = await this.addsOnService.getTopPriorityAds(
        parseInt(limit, 10),
      );
      res.status(200).json({
        success: true,
        data: ads,
        count: ads.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch top priority ads',
      });
    }
  }

  // Status management handlers
  async activateAd(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const ad = await this.addsOnService.activateAd(id);
      res.status(200).json({
        success: true,
        data: ad,
        message: 'Ad activated successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to activate ad',
      });
    }
  }

  async deactivateAd(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const ad = await this.addsOnService.deactivateAd(id);
      res.status(200).json({
        success: true,
        data: ad,
        message: 'Ad deactivated successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to deactivate ad',
      });
    }
  }
}
