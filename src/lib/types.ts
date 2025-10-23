export type User = {
  id: string;
  name: string;
  email: string;
  flatNumber: string;
  avatarUrl: string;
  societyId: string;
  points: number;
  language: 'en' | 'hi' | 'te';
  mobileNumber?: string;
  unlockedTiers?: string[];
};

export type Society = {
  id: string;
  name: string;
  inviteCode: string;
};

export type PostCategory = 'Errand' | 'Health' | 'Repair' | 'Other';
export type PostUrgency = 'Normal' | 'Urgent';
export type PostStatus = 'Open' | 'In Progress' | 'Completed';

export type Post = {
  id: string;
  requesterId: string;
  title: string;
  description: string;
  category: PostCategory;
  urgency: PostUrgency;
  status: PostStatus;
  imageUrl?: string;
  createdAt: string;
  volunteerId?: string;
  chatId?: string;
  rating?: number;
};

export type Chat = {
  id: string;
  postId: string;
  participants: [string, string]; // [requesterId, volunteerId]
};

export type Message = {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  translatedText?: string;
  timestamp: string;
  isTranslated?: boolean;
};
