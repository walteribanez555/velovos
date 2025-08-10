import {
  LocalRecommendationResponse,
  VertexAIService,
} from '../../../shared/services/vertex-ai.service';
import {
  Place,
  PlaceEntity,
  RoomType,
  SocialLink,
} from '../entities/place.entity';
import { PlaceRepository } from '../repositories/place.repository';

export class PlaceService {
  private vertexAIService: VertexAIService;

  constructor(private readonly placeRepository: PlaceRepository) {
    this.vertexAIService = VertexAIService.getInstance();
  }

  async createPlace(
    placeData: Omit<Place, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<PlaceEntity> {
    const place = PlaceEntity.create(placeData);
    await this.placeRepository.create(place);
    return place;
  }

  async getAllPlaces(): Promise<PlaceEntity[]> {
    return await this.placeRepository.findAll();
  }

  async getPlaceById(id: string): Promise<PlaceEntity> {
    return await this.placeRepository.findById(id);
  }

  async updatePlace(
    id: string,
    updateData: Partial<Omit<Place, 'id' | 'created_at'>>,
  ): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(id);
    place.update(updateData);
    await this.placeRepository.update(place);
    return place;
  }

  async deletePlace(id: string): Promise<void> {
    await this.placeRepository.delete(id);
  }

  async findPlacesByLocation(
    lat: number,
    long: number,
    radius: number,
  ): Promise<PlaceEntity[]> {
    return await this.placeRepository.findByLocation(lat, long, radius);
  }

  async findPlacesByTags(tags: string[]): Promise<PlaceEntity[]> {
    return await this.placeRepository.findByTags(tags);
  }

  async findPlacesByPriceRange(
    minPrice: number,
    maxPrice: number,
  ): Promise<PlaceEntity[]> {
    return await this.placeRepository.findByPriceRange(minPrice, maxPrice);
  }

  async searchPlacesByName(name: string): Promise<PlaceEntity[]> {
    return await this.placeRepository.searchByName(name);
  }

  // Room Type Management
  async addRoomType(placeId: string, roomType: RoomType): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(placeId);
    place.addRoomType(roomType);
    await this.placeRepository.update(place);
    return place;
  }

  async removeRoomType(
    placeId: string,
    roomTypeId: string,
  ): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(placeId);
    place.removeRoomType(roomTypeId);
    await this.placeRepository.update(place);
    return place;
  }

  async updateRoomType(
    placeId: string,
    roomTypeId: string,
    updateData: Partial<RoomType>,
  ): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(placeId);
    const roomTypeIndex = place.type_rooms.findIndex(
      (room) => room.id === roomTypeId,
    );

    if (roomTypeIndex === -1) {
      throw new Error(`Room type with id ${roomTypeId} not found`);
    }

    place.type_rooms[roomTypeIndex] = {
      ...place.type_rooms[roomTypeIndex],
      ...updateData,
    };
    place.updatePrices();
    place.updated_at = new Date();

    await this.placeRepository.update(place);
    return place;
  }

  // Social Link Management
  async addSocialLink(
    placeId: string,
    socialLink: SocialLink,
  ): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(placeId);
    place.addSocialLink(socialLink);
    await this.placeRepository.update(place);
    return place;
  }

  async removeSocialLink(
    placeId: string,
    socialLinkId: string,
  ): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(placeId);
    place.removeSocialLink(socialLinkId);
    await this.placeRepository.update(place);
    return place;
  }

  async updateSocialLink(
    placeId: string,
    socialLinkId: string,
    updateData: Partial<SocialLink>,
  ): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(placeId);
    const socialLinkIndex = place.social_links.findIndex(
      (link) => link.id === socialLinkId,
    );

    if (socialLinkIndex === -1) {
      throw new Error(`Social link with id ${socialLinkId} not found`);
    }

    place.social_links[socialLinkIndex] = {
      ...place.social_links[socialLinkIndex],
      ...updateData,
    };
    place.updated_at = new Date();

    await this.placeRepository.update(place);
    return place;
  }

  // Tag Management
  async addTag(placeId: string, tag: string): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(placeId);
    place.addTag(tag);
    await this.placeRepository.update(place);
    return place;
  }

  async removeTag(placeId: string, tag: string): Promise<PlaceEntity> {
    const place = await this.placeRepository.findById(placeId);
    place.removeTag(tag);
    await this.placeRepository.update(place);
    return place;
  }

  // Advanced Queries
  async findPlacesWithRoomType(roomTypeName: string): Promise<PlaceEntity[]> {
    const allPlaces = await this.getAllPlaces();
    return allPlaces.filter((place) =>
      place.type_rooms.some((room) =>
        room.name.toLowerCase().includes(roomTypeName.toLowerCase()),
      ),
    );
  }

  async findPlacesInBudget(maxBudget: number): Promise<PlaceEntity[]> {
    const allPlaces = await this.getAllPlaces();
    return allPlaces.filter((place) => place.prices.max <= maxBudget);
  }

  async findPlacesWithSocialMedia(): Promise<PlaceEntity[]> {
    const allPlaces = await this.getAllPlaces();
    return allPlaces.filter((place) => place.social_links.length > 0);
  }

  async getPlacesByAveragePrice(): Promise<PlaceEntity[]> {
    const allPlaces = await this.getAllPlaces();
    return allPlaces.sort((a, b) => {
      const avgA = (a.prices.min + a.prices.max) / 2;
      const avgB = (b.prices.min + b.prices.max) / 2;
      return avgA - avgB;
    });
  }

  async findPlacesNearby(
    lat: number,
    long: number,
    maxDistance: number,
  ): Promise<PlaceEntity[]> {
    const nearbyPlaces = await this.findPlacesByLocation(
      lat,
      long,
      maxDistance,
    );
    return nearbyPlaces.sort((a, b) => {
      const distanceA = this.calculateDistance(lat, long, a.lat, a.long);
      const distanceB = this.calculateDistance(lat, long, b.lat, b.long);
      return distanceA - distanceB;
    });
  }

  // New method for local recommendations
  async getLocalRecommendations(
    userPrompt: string,
    limit: number = 3,
  ): Promise<{
    places: PlaceEntity[];
    recommendation: LocalRecommendationResponse;
  }> {
    try {
      // Get all places first
      const allPlaces = await this.getAllPlaces();

      // For now, we'll take the first 'limit' places
      // In a real implementation, you might want to filter based on the user prompt
      const selectedPlaces = allPlaces.slice(0, limit);

      // Transform places to the format expected by the AI
      const placesForAI = selectedPlaces.map((place) => ({
        id: place.id || '',
        nombre: place.name,
        lat: place.lat,
        long: place.long,
        summary: place.summary,
        precios: this.getPriceRange(place.prices),
      }));

      // Generate AI recommendation
      const recommendation =
        await this.vertexAIService.generateLocalRecommendation({
          userPrompt,
          places: placesForAI,
        });

      return {
        places: selectedPlaces,
        recommendation,
      };
    } catch (error) {
      console.error('Error getting local recommendations:', error);
      throw error; // Re-throw the error to be handled by the controller
    }
  }

  private calculateDistance(
    lat1: number,
    long1: number,
    lat2: number,
    long2: number,
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLong = this.toRadians(long2 - long1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) *
        Math.cos(this.toRadians(lat2)) *
        Math.sin(dLong / 2) *
        Math.sin(dLong / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  private getPriceRange(prices: { min: number; max: number }): string {
    const avgPrice = (prices.min + prices.max) / 2;

    if (avgPrice <= 50) return '$';
    if (avgPrice <= 100) return '$$';
    if (avgPrice <= 200) return '$$$';
    return '$$$$';
  }
}
