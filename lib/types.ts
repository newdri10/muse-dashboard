// Tipos principais do sistema

export interface User {
  id: string;
  type: 'therapist' | 'client';
  accessCode: string;
  createdAt: string;
  isActive: boolean;
}

export interface Therapist extends User {
  type: 'therapist';
  name: string;
  email: string;
  specialty: string;
  clients: string[]; // IDs dos clientes
}

export interface Client extends User {
  type: 'client';
  name: string;
  childName: string;
  childAge: number;
  therapistId: string;
  subscriptionStatus: 'active' | 'inactive' | 'pending';
  subscriptionStartDate?: string;
  subscriptionEndDate?: string;
}

export interface Content {
  id: string;
  type: 'video' | 'audio' | 'pdf' | 'interactive';
  title: string;
  description: string;
  url: string;
  thumbnailUrl?: string;
  duration?: number; // em segundos (para vídeos/áudios)
  uploadedBy: string; // ID do terapeuta
  uploadedAt: string;
  clientId: string; // Conteúdo específico para um cliente
  category: string;
  tags: string[];
}

export interface Progress {
  id: string;
  clientId: string;
  contentId: string;
  startedAt?: string;
  completedAt?: string;
  viewCount: number;
  lastViewedAt: string;
  progressPercentage: number; // 0-100
  exerciseCompletions?: ExerciseCompletion[];
}

export interface ExerciseCompletion {
  exerciseId: string;
  completedAt: string;
  score?: number;
  attempts: number;
}

export interface Report {
  id: string;
  clientId: string;
  therapistId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  period: string; // ex: "Janeiro 2024"
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  translatedTitle: string;
  translatedSummary: string;
  sourceUrl: string;
  publishedAt: string;
  category: 'autism' | 'speech-delay' | 'speech-therapy' | 'aba-therapy';
  imageUrl?: string;
}

export interface Statistics {
  clientId: string;
  totalContentViewed: number;
  totalTimeSpent: number; // em minutos
  completionRate: number; // 0-100
  lastActive: string;
  weeklyActivity: {
    date: string;
    minutesSpent: number;
    contentViewed: number;
  }[];
  contentByType: {
    videos: number;
    audios: number;
    pdfs: number;
    interactive: number;
  };
}

export interface Payment {
  id: string;
  clientId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  paymentDate: string;
  paypalTransactionId?: string;
}
