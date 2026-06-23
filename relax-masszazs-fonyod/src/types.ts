export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  imageUrl: string;
}

export interface PriceTier {
  duration: string;
  price: string;
}

export interface ReviewReply {
  author: string;
  text: string;
  date: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorSubtitle?: string;
  isLocalGuide?: boolean;
  reviewCount?: number;
  photoCount?: number;
  rating: number;
  text: string;
  date: string;
  photos?: string[];
  reply?: ReviewReply;
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
