export interface RoomType {
  id: string;
  name: string;
  price: number;
  summary: string;
}

export interface SocialLink {
  id: string;
  name: string;
  link: string;
}

export interface Place {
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
}

export class PlaceEntity implements Place {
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

  constructor(data: Place) {
    this.id = data.id;
    this.name = data.name;
    this.lat = data.lat;
    this.long = data.long;
    this.summary = data.summary;
    this.prices = data.prices;
    this.type_rooms = data.type_rooms;
    this.tags = data.tags;
    this.image = data.image;
    this.social_links = data.social_links;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  static create(data: Omit<Place, 'id' | 'created_at' | 'updated_at'>): PlaceEntity {
    return new PlaceEntity({
      ...data,
      created_at: new Date(),
      updated_at: new Date(),
    });
  }

  update(data: Partial<Omit<Place, 'id' | 'created_at'>>): void {
    Object.assign(this, data);
    this.updated_at = new Date();
  }

  addRoomType(roomType: RoomType): void {
    this.type_rooms.push(roomType);
    this.updatePrices();
    this.updated_at = new Date();
  }

  removeRoomType(roomTypeId: string): void {
    this.type_rooms = this.type_rooms.filter(room => room.id !== roomTypeId);
    this.updatePrices();
    this.updated_at = new Date();
  }

  addSocialLink(socialLink: SocialLink): void {
    this.social_links.push(socialLink);
    this.updated_at = new Date();
  }

  removeSocialLink(socialLinkId: string): void {
    this.social_links = this.social_links.filter(link => link.id !== socialLinkId);
    this.updated_at = new Date();
  }

  addTag(tag: string): void {
    if (!this.tags.includes(tag)) {
      this.tags.push(tag);
      this.updated_at = new Date();
    }
  }

  removeTag(tag: string): void {
    this.tags = this.tags.filter(t => t !== tag);
    this.updated_at = new Date();
  }

  public updatePrices(): void {
    if (this.type_rooms.length === 0) {
      this.prices = { min: 0, max: 0 };
      return;
    }

    const prices = this.type_rooms.map(room => room.price);
    this.prices = {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }

  getLocation(): { lat: number; long: number } {
    return { lat: this.lat, long: this.long };
  }

  hasRoomType(roomTypeId: string): boolean {
    return this.type_rooms.some(room => room.id === roomTypeId);
  }

  hasSocialLink(socialLinkId: string): boolean {
    return this.social_links.some(link => link.id === socialLinkId);
  }

  hasTag(tag: string): boolean {
    return this.tags.includes(tag);
  }
}
