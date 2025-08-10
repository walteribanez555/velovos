export interface CreateAdDto {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  type: 'promotion' | 'destination' | 'service' | 'special';
  cta: string;
  link?: string;
  discount?: number;
  valid_until?: Date;
  is_active: boolean;
  priority: number;
  target_audience?: string[];
  tags?: string[];
}

export interface UpdateAdDto {
  title?: string;
  subtitle?: string;
  description?: string;
  image?: string;
  type?: 'promotion' | 'destination' | 'service' | 'special';
  cta?: string;
  link?: string;
  discount?: number;
  valid_until?: Date;
  is_active?: boolean;
  priority?: number;
  target_audience?: string[];
  tags?: string[];
}

export interface AdResponseDto {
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
  isExpired: boolean;
  hasDiscount: boolean;
}

export interface AdFilterDto {
  type?: 'promotion' | 'destination' | 'service' | 'special';
  is_active?: boolean;
  min_priority?: number;
  target_audience?: string;
  tags?: string[];
  has_discount?: boolean;
  not_expired?: boolean;
}
