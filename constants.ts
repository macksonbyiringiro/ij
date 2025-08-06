
import { User } from './types';

export const CURRENT_USER: User = {
  id: 'user',
  name: 'Me',
  avatar: 'https://i.pravatar.cc/150?u=current-user',
  status: 'online',
  about: 'Hey there! I am using Gemini Chat.'
};

export const GEMINI_USER: User = {
  id: 'gemini-ai',
  name: 'Gemini AI',
  avatar: 'https://i.pravatar.cc/150?u=gemini-ai',
  status: 'online',
};

export const DUMMY_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?u=alice',
    status: 'offline',
    lastSeen: new Date(Date.now() - 1000 * 60 * 23),
  },
  {
    id: 'user-2',
    name: 'Bob Williams',
    avatar: 'https://i.pravatar.cc/150?u=bob',
    status: 'online',
  },
  {
    id: 'user-3',
    name: 'Charlie Brown',
    avatar: 'https://i.pravatar.cc/150?u=charlie',
    status: 'offline',
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
   {
    id: 'user-4',
    name: 'Diana Prince',
    avatar: 'https://i.pravatar.cc/150?u=diana',
    status: 'offline',
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
];
