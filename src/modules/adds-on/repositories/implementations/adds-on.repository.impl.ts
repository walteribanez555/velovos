import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { FirebaseService } from '../../../../shared/services/firebase.service';
import { AddsOn } from '../../entities/adds-on.entity';
import { AddsOnRepository } from '../adds-on.repository';

export class AddsOnRepositoryImpl implements AddsOnRepository {
  private readonly collectionName = 'adds-on';
  private readonly firebaseService: FirebaseService;

  constructor() {
    this.firebaseService = FirebaseService.getInstance();
  }

  private getCollection() {
    return collection(this.firebaseService.getFirestore(), this.collectionName);
  }

  private createAddsOnFromData(data: unknown): AddsOn {
    return new AddsOn(data as any);
  }

  async create(addsOn: AddsOn): Promise<void> {
    try {
      const docData = FirebaseService.toFirestore(addsOn);
      const docRef = await addDoc(this.getCollection(), docData);
      // Update the entity with the Firebase-generated ID
      addsOn.id = docRef.id;
    } catch (error) {
      throw new Error(
        `Failed to create adds-on: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findAll(): Promise<AddsOn[]> {
    try {
      const snapshot = await getDocs(this.getCollection());
      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch all adds-on: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findById(id: string): Promise<AddsOn> {
    try {
      const docRef = doc(
        this.firebaseService.getFirestore(),
        this.collectionName,
        id,
      );
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        throw new Error(`Adds-on with id ${id} not found`);
      }
      const data = FirebaseService.fromFirestore({
        id: docSnap.id,
        ...docSnap.data(),
      });
      return this.createAddsOnFromData(data);
    } catch (error) {
      throw new Error(
        `Failed to fetch adds-on by id: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async update(addsOn: AddsOn): Promise<void> {
    try {
      const docData = FirebaseService.toFirestore(addsOn);
      const docRef = doc(
        this.firebaseService.getFirestore(),
        this.collectionName,
        addsOn.id!,
      );
      await updateDoc(docRef, docData);
    } catch (error) {
      throw new Error(
        `Failed to update adds-on: ${error instanceof Error ? error.message : 'Unknown error'}`,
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
        `Failed to delete adds-on: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findByType(
    type: 'promotion' | 'destination' | 'service' | 'special',
  ): Promise<AddsOn[]> {
    try {
      const q = query(this.getCollection(), where('type', '==', type));
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch adds-on by type: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findActive(): Promise<AddsOn[]> {
    try {
      const q = query(this.getCollection(), where('is_active', '==', true));
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch active adds-on: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findByPriority(minPriority: number): Promise<AddsOn[]> {
    try {
      const q = query(
        this.getCollection(),
        where('priority', '>=', minPriority),
        orderBy('priority', 'desc'),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch adds-on by priority: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  // Additional helper methods for complex queries
  async findByTags(tags: string[]): Promise<AddsOn[]> {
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
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch adds-on by tags: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findByTargetAudience(audience: string): Promise<AddsOn[]> {
    try {
      const q = query(
        this.getCollection(),
        where('target_audience', 'array-contains', audience),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch adds-on by target audience: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findValidPromotions(): Promise<AddsOn[]> {
    try {
      const now = new Date();
      const q = query(
        this.getCollection(),
        where('type', '==', 'promotion'),
        where('is_active', '==', true),
        where('valid_until', '>', now),
        orderBy('valid_until', 'asc'),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch valid promotions: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findWithDiscount(): Promise<AddsOn[]> {
    try {
      const q = query(
        this.getCollection(),
        where('discount', '>', 0),
        where('is_active', '==', true),
        orderBy('discount', 'desc'),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch adds-on with discount: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async findTopPriority(limitCount: number = 10): Promise<AddsOn[]> {
    try {
      const q = query(
        this.getCollection(),
        where('is_active', '==', true),
        orderBy('priority', 'desc'),
        limit(limitCount),
      );
      const snapshot = await getDocs(q);

      return snapshot.docs.map((docSnapshot) => {
        const data = FirebaseService.fromFirestore({
          id: docSnapshot.id,
          ...docSnapshot.data(),
        });
        return this.createAddsOnFromData(data);
      });
    } catch (error) {
      throw new Error(
        `Failed to fetch top priority adds-on: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}
