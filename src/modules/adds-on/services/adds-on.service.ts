import { Ad, AddsOn } from '../entities/adds-on.entity';
import { AddsOnRepository } from '../repositories/adds-on.repository';

export class AddsOnService {
  constructor(private readonly addsOnRepository: AddsOnRepository) {}

  async createAd(adData: Omit<Ad, 'id' | 'created_at'>): Promise<AddsOn> {
    // Create entity without ID, let Firebase generate it
    const ad = new AddsOn({
      ...adData,
      id: '', // Will be set by Firebase
      created_at: new Date(),
    });
    await this.addsOnRepository.create(ad);
    return ad;
  }

  async getAllAds(): Promise<AddsOn[]> {
    return await this.addsOnRepository.findAll();
  }

  async getAdById(id: string): Promise<AddsOn> {
    return await this.addsOnRepository.findById(id);
  }

  async updateAd(
    id: string,
    updateData: Partial<Omit<Ad, 'id' | 'created_at'>>,
  ): Promise<AddsOn> {
    const ad = await this.addsOnRepository.findById(id);
    ad.update(updateData);
    await this.addsOnRepository.update(ad);
    return ad;
  }

  async deleteAd(id: string): Promise<void> {
    await this.addsOnRepository.delete(id);
  }

  async getAdsByType(
    type: 'promotion' | 'destination' | 'service' | 'special',
  ): Promise<AddsOn[]> {
    return await this.addsOnRepository.findByType(type);
  }

  async getActiveAds(): Promise<AddsOn[]> {
    const activeAds = await this.addsOnRepository.findActive();
    return activeAds.filter((ad) => !ad.isExpired());
  }

  async getAdsByPriority(minPriority: number): Promise<AddsOn[]> {
    return await this.addsOnRepository.findByPriority(minPriority);
  }

  async activateAd(id: string): Promise<AddsOn> {
    const ad = await this.addsOnRepository.findById(id);
    ad.activate();
    await this.addsOnRepository.update(ad);
    return ad;
  }

  async deactivateAd(id: string): Promise<AddsOn> {
    const ad = await this.addsOnRepository.findById(id);
    ad.deactivate();
    await this.addsOnRepository.update(ad);
    return ad;
  }

  async getValidPromotions(): Promise<AddsOn[]> {
    const promotions = await this.getAdsByType('promotion');
    return promotions.filter((ad) => ad.is_active && !ad.isExpired());
  }

  async getAdsWithDiscount(): Promise<AddsOn[]> {
    const allAds = await this.getAllAds();
    return allAds.filter(
      (ad) => ad.hasDiscount() && ad.is_active && !ad.isExpired(),
    );
  }

  async getAdsByTargetAudience(audience: string): Promise<AddsOn[]> {
    const allAds = await this.getAllAds();
    return allAds.filter(
      (ad) =>
        ad.is_active &&
        !ad.isExpired() &&
        (!ad.target_audience || ad.target_audience.includes(audience)),
    );
  }

  async getAdsByTags(tags: string[]): Promise<AddsOn[]> {
    const allAds = await this.getAllAds();
    return allAds.filter(
      (ad) =>
        ad.is_active &&
        !ad.isExpired() &&
        ad.tags &&
        tags.some((tag) => ad.tags!.includes(tag)),
    );
  }

  async getTopPriorityAds(limit: number = 10): Promise<AddsOn[]> {
    const allAds = await this.getAllAds();
    const activeAds = allAds.filter((ad) => ad.is_active && !ad.isExpired());

    return activeAds.sort((a, b) => b.priority - a.priority).slice(0, limit);
  }
}
