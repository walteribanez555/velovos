import { PlaceEntity } from '../entities/place.entity';

export abstract class PlaceRepository {
  abstract create(place: PlaceEntity): Promise<void>;
  abstract findAll(): Promise<PlaceEntity[]>;
  abstract findById(id: string): Promise<PlaceEntity>;
  abstract update(place: PlaceEntity): Promise<void>;
  abstract delete(id: string): Promise<void>;
  abstract findByLocation(lat: number, long: number, radius: number): Promise<PlaceEntity[]>;
  abstract findByTags(tags: string[]): Promise<PlaceEntity[]>;
  abstract findByPriceRange(minPrice: number, maxPrice: number): Promise<PlaceEntity[]>;
  abstract searchByName(name: string): Promise<PlaceEntity[]>;
}``