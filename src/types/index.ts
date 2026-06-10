export type DemandStatus = 'pending' | 'negotiating' | 'signing' | 'delivered' | 'closed';

export type UserRole = 'demander' | 'provider' | 'operator';

export type PriceType = 'once' | 'subscription' | 'usage';

export type MessageType = 'text' | 'file' | 'meeting';

export interface Field {
  name: string;
  type: string;
  description: string;
}

export interface Demand {
  id: string;
  title: string;
  dataScope: string;
  purpose: string;
  frequency: string;
  budget: number;
  industry: string;
  region: string;
  status: DemandStatus;
  contactName: string;
  contactPhone: string;
  createdAt: string;
  isFavorite: boolean;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  provider: string;
  description: string;
  sampleFields: Field[];
  deliveryForms: string[];
  restrictions: string;
  price: string;
  priceType: PriceType;
  industry: string;
  region: string;
  timeliness: string;
  isFavorite: boolean;
  createdAt: string;
  tags: string[];
}

export interface Matching {
  id: string;
  demandId: string;
  productId: string;
  matchScore: number;
  status: 'pending' | 'matched' | 'rejected';
  matchedAt: string;
  matchReasons: string[];
}

export interface FileItem {
  id: string;
  name: string;
  size: string;
  type: string;
  url?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  content: string;
  type: MessageType;
  files?: FileItem[];
  meetingMinutes?: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  demandId: string;
  productId: string;
  demandTitle: string;
  productName: string;
  participants: string[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: DemandStatus;
}

export interface FilterOptions {
  industry?: string;
  region?: string;
  priceMin?: number;
  priceMax?: number;
  timeliness?: string;
  search?: string;
}
