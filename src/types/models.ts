// Data models and interfaces for Research Whoa Platform

export type UserRole = 'student' | 'researcher' | 'research_aid' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  fullName?: string;
  avatarUrl?: string;
  bio?: string;
  credentials?: string[];
  portfolioUrl?: string;
  verified: boolean;
  createdAt: string;
}

export interface Consultation {
  id: string;
  studentId: string;
  researcherId: string;
  scheduledAt: string;
  durationMinutes: number;
  meetingLink: string;
  recordingUrl?: string;
  notes?: string;
  rating?: number;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  ownerId: string;
  memberIds: string[];
  createdAt: string;
}

export interface JobPosting {
  id: string;
  title: string;
  description: string;
  ownerId: string;
  requiredSkills: string[];
  budget: number;
  status: 'open' | 'in_progress' | 'completed';
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  sentAt: string;
}
