import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  endAt,
  getDoc,
  getDocs,
  orderBy,
  query,
  startAt,
  updateDoc,
  where,
} from 'firebase/firestore';
import { FirebaseService } from '../../../../shared/services/firebase.service';
import { PlaceEntity } from '../../entities/place.entity';
import { PlaceRepository } from '../place.repository';

export class PlaceRepositoryImpl implements PlaceRepository {
  private readonly collectionName = 'places';
  private readonly firebaseService: FirebaseService;

  constructor() {
    this.firebaseService = FirebaseService.getInstance();
  }

  private getCollection() {
    return collection(this.firebaseService.getFirestore(), this.collectionName);
  }

  private createPlaceFromData(data: unknown): PlaceEntity {
    return new PlaceEntity(data as any);
  }

  async create(place: PlaceEntity): Promise<void> {
    try {
      const docData = FirebaseService.toFirestore(place);
      if (place.id) {
        const docRef = doc(
          this.firebaseService.getFirestore(),
          this.collectionName,
          place.id,
        );
        await updateDoc(docRef, docData);
      } else {
        await addDoc(this.getCollection(), docData);
      }
    } catch (error) {
      throw new Error(
        `Failed to create place: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findAll(): Promise<PlaceEntity[]> {
    try {
      const snapshot = await getDocs(this.getCollection());
      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createPlaceFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch all places: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findById(id: string): Promise<PlaceEntity> {
    try {
      const docRef = doc(
        this.firebaseService.getFirestore(),
        this.collectionName,
        id,
      );
      const docSnapshot = await getDoc(docRef);
      if (!docSnapshot.exists()) {
        throw new Error(`Place with id ${id} not found`);
      }
      const data = FirebaseService.fromFirestore({
        id: docSnapshot.id,
        ...docSnapshot.data(),
      });
      return this.createPlaceFromData(data);
    } catch (error) {
      throw new Error(
        `Failed to fetch place by id: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async update(place: PlaceEntity): Promise<void> {
    try {
      if (!place.id) {
        throw new Error('Place ID is required for update');
      }
      const docData = FirebaseService.toFirestore(place);
      const docRef = doc(
        this.firebaseService.getFirestore(),
        this.collectionName,
        place.id,
      );
      await updateDoc(docRef, docData);
    } catch (error) {
      throw new Error(
        `Failed to update place: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async delete(id: string): Promise<void> {
    try {
      const docRef = doc(
        this.firebaseService.getFirestore(),
        this.collectionName,
        id,
      );
      await deleteDoc(docRef);
    } catch (error) {
      throw new Error(
        `Failed to delete place: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findByLocation(
    lat: number,
    long: number,
    radius: number,
  ): Promise<PlaceEntity[]> {
    try {
      // Calculate bounding box for the radius (approximate)
      const latDelta = radius / 111.32; // 1 degree latitude ≈ 111.32 km
      const longDelta = radius / (111.32 * Math.cos((lat * Math.PI) / 180));

      const minLat = lat - latDelta;
      const maxLat = lat + latDelta;
      const minLong = long - longDelta;
      const maxLong = long + longDelta;

      const q = query(
        this.getCollection(),
        where('lat', '>=', minLat),
        where('lat', '<=', maxLat),
      );
      const snapshot = await getDocs(q);

      // Filter by longitude and calculate actual distance
      const places = snapshot.docs
        .map((docSnapshot) => {
          const data = FirebaseService.fromFirestore({
            id: docSnapshot.id,
            ...docSnapshot.data(),
          });
          return this.createPlaceFromData(data);
        })
        .filter((place) => {
          const distance = this.calculateDistance(
            lat,
            long,
            place.lat,
            place.long,
          );
          return distance <= radius;
        })
        .sort((a, b) => {
          const distanceA = this.calculateDistance(lat, long, a.lat, a.long);
          const distanceB = this.calculateDistance(lat, long, b.lat, b.long);
          return distanceA - distanceB;
        });

      return places;
    } catch (error) {
      throw new Error(
        `Failed to fetch places by location: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findByTags(tags: string[]): Promise<PlaceEntity[]> {
    try {
      const q = query(
        this.getCollection(),
        where('tags', 'array-contains-any', tags),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createPlaceFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch places by tags: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findByPriceRange(
    minPrice: number,
    maxPrice: number,
  ): Promise<PlaceEntity[]> {
    try {
      const q = query(
        this.getCollection(),
        where('prices.min', '<=', maxPrice),
        where('prices.max', '>=', minPrice),
        orderBy('prices.min', 'asc'),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createPlaceFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch places by price range: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async searchByName(name: string): Promise<PlaceEntity[]> {
    try {
      // Note: Firestore doesn't support full-text search natively
      // This is a simple prefix search implementation
      // For production, consider using Algolia or similar service
      const q = query(
        this.getCollection(),
        orderBy('name'),
        startAt(name),
        endAt(name + '\uf8ff'),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createPlaceFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to search places by name: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  // Additional helper methods for complex queries
  async findByRoomType(roomTypeName: string): Promise<PlaceEntity[]> {
    try {
      const snapshot = await getDocs(this.getCollection());

      return snapshot.docs
        .map((docSnapshot) => {
          const data = FirebaseService.fromFirestore({
            id: docSnapshot.id,
            ...docSnapshot.data(),
          });
          return this.createPlaceFromData(data);
        })
        .filter((place) =>
          place.type_rooms.some((room) =>
            room.name.toLowerCase().includes(roomTypeName.toLowerCase()),
          ),
        );
    } catch (error) {
      throw new Error(
        `Failed to fetch places by room type: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findByBudget(maxBudget: number): Promise<PlaceEntity[]> {
    try {
      const q = query(
        this.getCollection(),
        where('prices.max', '<=', maxBudget),
        orderBy('prices.max', 'desc'),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createPlaceFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch places by budget: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findWithSocialMedia(): Promise<PlaceEntity[]> {
    try {
      const snapshot = await getDocs(this.getCollection());

      return snapshot.docs
        .map((docSnapshot) => {
          const data = FirebaseService.fromFirestore({
            id: docSnapshot.id,
            ...docSnapshot.data(),
          });
          return this.createPlaceFromData(data);
        })
        .filter((place) => place.social_links.length > 0);
    } catch (error) {
      throw new Error(
        `Failed to fetch places with social media: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findByAveragePrice(): Promise<PlaceEntity[]> {
    try {
      const snapshot = await getDocs(this.getCollection());

      return snapshot.docs
        .map((docSnapshot) => {
          const data = FirebaseService.fromFirestore({
            id: docSnapshot.id,
            ...docSnapshot.data(),
          });
          return this.createPlaceFromData(data);
        })
        .sort((a, b) => {
          const avgA = (a.prices.min + a.prices.max) / 2;
          const avgB = (b.prices.min + b.prices.max) / 2;
          return avgA - avgB;
        });
    } catch (error) {
      throw new Error(
        `Failed to fetch places by average price: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findNearby(
    lat: number,
    long: number,
    maxDistance: number,
  ): Promise<PlaceEntity[]> {
    try {
      return await this.findByLocation(lat, long, maxDistance);
    } catch (error) {
      throw new Error(
        `Failed to fetch nearby places: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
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
}
