import { RoomType, SocialLink } from '../entities/place.entity';

export interface CreatePlaceDto {
  name: string;
  lat: number;
  long: number;
  summary: string;
  prices: {
    min: number;
    max: number;
  };
  type_rooms: RoomType[];
  tags: string[];
  image: string;
  social_links: SocialLink[];
}

export interface UpdatePlaceDto {
  name?: string;
  lat?: number;
  long?: number;
  summary?: string;
  prices?: {
    min: number;
    max: number;
  };
  type_rooms?: RoomType[];
  tags?: string[];
  image?: string;
  social_links?: SocialLink[];
}

export interface PlaceResponseDto {
  id?: string;
  name: string;
  lat: number;
  long: number;
  summary: string;
  prices: {
    min: number;
    max: number;
  };
  type_rooms: RoomType[];
  tags: string[];
  image: string;
  social_links: SocialLink[];
  created_at?: Date;
  updated_at?: Date;
  location: { lat: number; long: number };
}

export interface PlaceFilterDto {
  name?: string;
  tags?: string[];
  min_price?: number;
  max_price?: number;
  lat?: number;
  long?: number;
  radius?: number;
  has_social_media?: boolean;
  room_type?: string;
}

export interface CreateRoomTypeDto {
  name: string;
  price: number;
  summary: string;
}

export interface UpdateRoomTypeDto {
  name?: string;
  price?: number;
  summary?: string;
}

export interface CreateSocialLinkDto {
  name: string;
  link: string;
}

export interface UpdateSocialLinkDto {
  name?: string;
  link?: string;
}

export interface LocationDto {
  lat: number;
  long: number;
  radius?: number;
}

export interface LocalRecommendationDto {
  prompt: string;
  limit?: number;
}
