
export type User = {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline';
  lastSeen?: Date;
  about?: string;
  email?: string;
  phone?: string;
  role?: 'admin' | 'user';
};

export type Message = {
  id: string;
  text: string;
  sender: 'user' | string; // 'user' for the human, user.id for others
  timestamp: Date;
  type: 'text' | 'image' | 'voice';
  imageUrl?: string;
  audioUrl?: string;
  status?: 'sending' | 'sent' | 'read';
};

export type Chat = {
  user: User;
  messages: Message[];
};
