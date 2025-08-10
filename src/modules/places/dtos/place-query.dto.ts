export interface PlaceQueryDto {
  page?: number;
  limit?: number;
  name?: string;
  tags?: string[];
  min_price?: number;
  max_price?: number;
  lat?: number;
  long?: number;
  radius?: number;
  has_social_media?: boolean;
  room_type?: string;
  sort_by?: 'name' | 'price' | 'distance' | 'created_at';
  sort_order?: 'asc' | 'desc';
}

export interface PlaceSearchResultDto {
  places: any[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface PlaceLocationQueryDto {
  lat: number;
  long: number;
  radius: number;
  limit?: number;
}

export interface PlacePriceQueryDto {
  min_price: number;
  max_price: number;
  limit?: number;
}
