import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Firestore, getFirestore } from 'firebase/firestore';
import { envs } from '../../configs';

export class FirebaseService {
  private static instance: FirebaseService;
  private app!: FirebaseApp;
  private db!: Firestore;

  private constructor() {
    this.initializeFirebase();
  }

  public static getInstance(): FirebaseService {
    if (!FirebaseService.instance) {
      FirebaseService.instance = new FirebaseService();
    }
    return FirebaseService.instance;
  }

  private initializeFirebase(): void {
    // Check if Firebase is already initialized
    if (getApps().length === 0) {
      // Initialize Firebase Client SDK
      this.app = initializeApp({
        apiKey: envs.firebase.apiKey,
        authDomain: envs.firebase.authDomain,
        projectId: envs.firebase.projectId,
        storageBucket: envs.firebase.storageBucket,
        messagingSenderId: envs.firebase.messagingSenderId,
        appId: envs.firebase.appId,
        measurementId: envs.firebase.measurementId,
      });
    } else {
      this.app = getApps()[0];
    }

    // Initialize Firestore
    this.db = getFirestore(this.app);
  }

  public getFirestore(): Firestore {
    return this.db;
  }

  public getApp(): FirebaseApp {
    return this.app;
  }

  // Helper method to convert entity to Firestore document
  public static toFirestore<T>(entity: T): any {
    const doc = { ...entity };

    // Convert Date objects to Firestore Timestamps
    Object.keys(doc as object).forEach((key) => {
      const value = (doc as any)[key];
      if (value instanceof Date) {
        (doc as any)[key] = value;
      }
    });

    return doc;
  }

  // Helper method to convert Firestore document to entity
  public static fromFirestore<T>(doc: any): T {
    const entity = { ...doc };

    // Convert Firestore Timestamps to Date objects
    Object.keys(entity).forEach((key) => {
      const value = entity[key];
      if (value && typeof value === 'object' && value.toDate) {
        entity[key] = value.toDate();
      }
    });

    return entity;
  }
}
