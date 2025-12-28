
export type UserStatus = 'Talkable' | 'Chat only' | 'DND' | 'Offline';

export interface UserSettings {
  // Privacy
  messagePrivacy: 'Everyone' | 'Friends' | 'None';
  voicePrivacy: 'Everyone' | 'Friends' | 'None';
  visibility: 'Public' | 'Incognito';
  anonymousMode: boolean;
  
  // Chat
  readReceipts: boolean;
  typingIndicator: boolean;
  autoDelete: boolean;
  mediaAutoDownload: boolean;
  messageSounds: boolean; // Toggle for message sfx
  enterToSend: boolean;
  
  // Voice
  noiseSuppression: boolean;
  pushToTalk: boolean;
  echoCancellation: boolean;
  automaticGainControl: boolean;
  micSensitivity: number;
  callRingtone: boolean; // Toggle for ringtone
  
  // Notifications
  messageAlerts: boolean;
  callAlerts: boolean;
  statusAlerts: boolean;
  dndSchedule: boolean;
  soundToggle: boolean;
  vibration: boolean;
  
  // Appearance
  theme: 'Dark' | 'OLED' | 'Midnight';
  accentIntensity: number;
  fontSize: 'Small' | 'Medium' | 'Large';
  compactMode: boolean;
  animations: boolean;
  backgroundPattern: boolean;
  
  // Advanced
  experimentalFeatures: boolean;
  devMode: boolean;
  webGpu: boolean;
  hardwareAcceleration: boolean;
  loggingLevel: 'Low' | 'High';
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  username: string;
  photoURL: string;
  bio: string;
  interests: string[];
  status: UserStatus;
  isAdmin: boolean;
  isProfileComplete: boolean;
  isElite: boolean; // XR Elite (Free "Nitro")
  eliteBadgeVisible: boolean;
  settings?: Partial<UserSettings>;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  type: 'text' | 'image' | 'voice';
  read: boolean;
  mediaUrl?: string;
  reactions?: Record<string, string[]>; // emoji -> array of user IDs
}

export interface ChatSession {
  id: string;
  participants: string[];
  lastMessage?: Message;
  typing?: string[];
}

export interface XRStatus {
  id: string;
  userId: string;
  type: 'text' | 'image' | 'voice';
  content: string;
  createdAt: number;
  viewCount: number;
}
