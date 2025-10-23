import { User, Society, Post, Chat, Message } from './types';

export let users: User[] = [
  {
    id: '1',
    name: 'Anika Sharma',
    email: 'anika@example.com',
    flatNumber: 'A-101',
    avatarUrl: 'https://picsum.photos/seed/user1/200/200',
    societyId: 'S1',
    points: 150,
    language: 'en',
    mobileNumber: '9876543210',
  },
  {
    id: '2',
    name: 'Rohan Verma',
    email: 'rohan@example.com',
    flatNumber: 'B-204',
    avatarUrl: 'https://picsum.photos/seed/user2/200/200',
    societyId: 'S1',
    points: 210,
    language: 'hi',
    mobileNumber: '9876543211',
  },
  {
    id: '3',
    name: 'Priya Patel',
    email: 'priya@example.com',
    flatNumber: 'C-301',
    avatarUrl: 'https://picsum.photos/seed/user3/200/200',
    societyId: 'S1',
    points: 80,
    language: 'te',
    mobileNumber: '9876543212',
  },
  {
    id: '4',
    name: 'Sameer Khan',
    email: 'user@test.com', // Test user
    flatNumber: 'D-404',
    avatarUrl: 'https://picsum.photos/seed/user4/200/200',
    societyId: 'S1',
    points: 300,
    language: 'en',
    mobileNumber: '9876543213',
  },
  {
    id: '5',
    name: 'Sita Reddy',
    email: 'sita@example.com',
    flatNumber: 'A-102',
    avatarUrl: 'https://picsum.photos/seed/user5/200/200',
    societyId: 'S1',
    points: 120,
    language: 'te',
    mobileNumber: '9876543214',
  },
];

export let societies: Society[] = [
  { id: 'S1', name: 'Harmony Apartments', inviteCode: 'HARMONY123' },
];

export let posts: Post[] = [
  {
    id: 'P1',
    requesterId: '1',
    title: 'Need help buying groceries',
    description: "I'm unable to go out today. Can someone please help me buy some essential groceries? List will be provided in chat.",
    category: 'Errand',
    urgency: 'Normal',
    status: 'Open',
    imageUrl: 'https://picsum.photos/seed/post1/600/400',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P2',
    requesterId: '3',
    title: 'Leaky faucet in the kitchen',
    description: "My kitchen sink faucet is dripping constantly. Need someone with basic plumbing skills to take a look.",
    category: 'Repair',
    urgency: 'Urgent',
    status: 'In Progress',
    volunteerId: '2',
    chatId: 'C1',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'P3',
    requesterId: '5',
    title: 'Dog needs a walk',
    description: "I'm stuck in meetings all day and my dog, Buddy, needs his evening walk. He's very friendly!",
    category: 'Other',
    urgency: 'Normal',
    status: 'Completed',
    volunteerId: '1',
    chatId: 'C2',
    rating: 5,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export let chats: Chat[] = [
  { id: 'C1', postId: 'P2', participants: ['3', '2'] },
  { id: 'C2', postId: 'P3', participants: ['5', '1'] },
];

export let messages: Message[] = [
  {
    id: 'M1',
    chatId: 'C1',
    senderId: '3',
    text: 'Hi Rohan, thanks for helping! When can you come?',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 59 * 1000).toISOString(),
  },
  {
    id: 'M2',
    chatId: 'C1',
    senderId: '2',
    text: "Hi Priya, I can come around 5 PM today. Does that work?",
    translatedText: "नमस्ते प्रिया, मैं आज शाम 5 बजे के आसपास आ सकता हूँ। क्या यह चलेगा?",
    isTranslated: true,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 58 * 1000).toISOString(),
  },
   {
    id: 'M3',
    chatId: 'C1',
    senderId: '3',
    text: 'Yes, 5 PM is perfect. See you then!',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 57 * 1000).toISOString(),
  },
];

// Mock database operations
export const findUserByEmail = (email: string) => users.find(u => u.email === email);
export const findUserById = (id: string) => users.find(u => u.id === id);
export const findSocietyById = (id: string) => societies.find(s => s.id === id);
export const findSocietyByCode = (code: string) => societies.find(s => s.inviteCode === code);
export const getPostsForSociety = (societyId: string) => posts.filter(p => findUserById(p.requesterId)?.societyId === societyId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
export const getPostById = (id: string) => posts.find(p => p.id === id);
export const getChatById = (id:string) => chats.find(c => c.id === id);
export const getMessagesByChatId = (chatId: string) => messages.filter(m => m.chatId === chatId).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
export const createPost = (post: Omit<Post, 'id' | 'createdAt' | 'status'>) => {
    const newPost: Post = {
        ...post,
        id: `P${posts.length + 1}`,
        createdAt: new Date().toISOString(),
        status: 'Open'
    }
    posts.unshift(newPost);
    return newPost;
}
export const createMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
        ...message,
        id: `M${messages.length + 1}`,
        timestamp: new Date().toISOString()
    }
    messages.push(newMessage);
    return newMessage;
}
export const updatePost = (id: string, updates: Partial<Post>) => {
    const postIndex = posts.findIndex(p => p.id === id);
    if(postIndex !== -1) {
        posts[postIndex] = {...posts[postIndex], ...updates};
        return posts[postIndex];
    }
    return null;
}

export const updateUser = (id: string, updates: Partial<User>) => {
    const userIndex = users.findIndex(u => u.id === id);
    if(userIndex !== -1) {
        users[userIndex] = {...users[userIndex], ...updates};
        return users[userIndex];
    }
    return null;
}

export const createChat = (postId: string, participants: [string, string]) => {
  const newChat : Chat = {
    id: `C${chats.length + 1}`,
    postId,
    participants,
  }
  chats.push(newChat);
  return newChat;
}

export const getUsersSortedByPoints = (societyId: string) => {
    return users
        .filter(u => u.societyId === societyId)
        .sort((a, b) => b.points - a.points);
}

export const createSociety = (name: string) => {
    const newSociety: Society = {
        id: `S${societies.length + 1}`,
        name,
        inviteCode: `${name.substring(0,4).toUpperCase()}${Math.floor(100 + Math.random() * 900)}`
    }
    societies.push(newSociety);
    return newSociety;
}
