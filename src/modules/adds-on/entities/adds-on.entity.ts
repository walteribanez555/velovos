export interface Ad {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  type: 'promotion' | 'destination' | 'service' | 'special';
  cta: string;
  link?: string;
  discount?: number;
  valid_until?: Date;
  created_at: Date;
  is_active: boolean;
  priority: number; // Higher number = higher priority
  target_audience?: string[];
  tags?: string[];
}

export class AddsOn implements Ad {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  type: 'promotion' | 'destination' | 'service' | 'special';
  cta: string;
  link?: string;
  discount?: number;
  valid_until?: Date;
  created_at: Date;
  is_active: boolean;
  priority: number;
  target_audience?: string[];
  tags?: string[];

  constructor(data: Ad) {
    this.id = data.id;
    this.title = data.title;
    this.subtitle = data.subtitle;
    this.description = data.description;
    this.image = data.image;
    this.type = data.type;
    this.cta = data.cta;
    this.link = data.link;
    this.discount = data.discount;
    this.valid_until = data.valid_until;
    this.created_at = data.created_at;
    this.is_active = data.is_active;
    this.priority = data.priority;
    this.target_audience = data.target_audience;
    this.tags = data.tags;
  }

  static create(data: Omit<Ad, 'id' | 'created_at'>): AddsOn {
    return new AddsOn({
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date(),
    });
  }

  update(data: Partial<Omit<Ad, 'id' | 'created_at'>>): void {
    Object.assign(this, data);
  }

  activate(): void {
    this.is_active = true;
  }

  deactivate(): void {
    this.is_active = false;
  }

  isExpired(): boolean {
    if (!this.valid_until) return false;
    return new Date() > this.valid_until;
  }

  hasDiscount(): boolean {
    return this.discount !== undefined && this.discount > 0;
  }
}
