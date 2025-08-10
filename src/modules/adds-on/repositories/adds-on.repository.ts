import { AddsOn } from '../entities/adds-on.entity';

export abstract class AddsOnRepository {
  abstract create(addsOn: AddsOn): Promise<void>;
  abstract findAll(): Promise<AddsOn[]>;
  abstract findById(id: string): Promise<AddsOn>;
  abstract update(addsOn: AddsOn): Promise<void>;
  abstract delete(id: string): Promise<void>;
  abstract findByType(type: 'promotion' | 'destination' | 'service' | 'special'): Promise<AddsOn[]>;
  abstract findActive(): Promise<AddsOn[]>;
  abstract findByPriority(minPriority: number): Promise<AddsOn[]>;
}