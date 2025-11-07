// Sistema de banco de dados simples baseado em JSON para protótipo
// Em produção, migrar para Supabase ou PostgreSQL

import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import type {
  Therapist,
  Client,
  Content,
  Progress,
  Report,
  NewsArticle,
  Payment,
  Statistics
} from '../types';

const DB_DIR = path.join(process.cwd(), 'data');
const THERAPISTS_FILE = path.join(DB_DIR, 'therapists.json');
const CLIENTS_FILE = path.join(DB_DIR, 'clients.json');
const CONTENT_FILE = path.join(DB_DIR, 'content.json');
const PROGRESS_FILE = path.join(DB_DIR, 'progress.json');
const REPORTS_FILE = path.join(DB_DIR, 'reports.json');
const NEWS_FILE = path.join(DB_DIR, 'news.json');
const PAYMENTS_FILE = path.join(DB_DIR, 'payments.json');

// Garantir que o diretório de dados existe
function ensureDataDir() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
}

// Funções genéricas de leitura/escrita
function readData<T>(filePath: string): T[] {
  ensureDataDir();
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]', 'utf-8');
    return [];
  }
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

function writeData<T>(filePath: string, data: T[]): void {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// ===== THERAPISTS =====
export const therapistDB = {
  getAll: (): Therapist[] => readData<Therapist>(THERAPISTS_FILE),

  getById: (id: string): Therapist | undefined => {
    const therapists = readData<Therapist>(THERAPISTS_FILE);
    return therapists.find(t => t.id === id);
  },

  getByAccessCode: (accessCode: string): Therapist | undefined => {
    const therapists = readData<Therapist>(THERAPISTS_FILE);
    return therapists.find(t => t.accessCode === accessCode && t.isActive);
  },

  create: (therapist: Omit<Therapist, 'id' | 'createdAt'>): Therapist => {
    const therapists = readData<Therapist>(THERAPISTS_FILE);
    const newTherapist: Therapist = {
      ...therapist,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      clients: []
    };
    therapists.push(newTherapist);
    writeData(THERAPISTS_FILE, therapists);
    return newTherapist;
  },

  update: (id: string, updates: Partial<Therapist>): Therapist | null => {
    const therapists = readData<Therapist>(THERAPISTS_FILE);
    const index = therapists.findIndex(t => t.id === id);
    if (index === -1) return null;
    therapists[index] = { ...therapists[index], ...updates };
    writeData(THERAPISTS_FILE, therapists);
    return therapists[index];
  }
};

// ===== CLIENTS =====
export const clientDB = {
  getAll: (): Client[] => readData<Client>(CLIENTS_FILE),

  getById: (id: string): Client | undefined => {
    const clients = readData<Client>(CLIENTS_FILE);
    return clients.find(c => c.id === id);
  },

  getByAccessCode: (accessCode: string): Client | undefined => {
    const clients = readData<Client>(CLIENTS_FILE);
    return clients.find(c => c.accessCode === accessCode && c.isActive);
  },

  getByTherapist: (therapistId: string): Client[] => {
    const clients = readData<Client>(CLIENTS_FILE);
    return clients.filter(c => c.therapistId === therapistId);
  },

  create: (client: Omit<Client, 'id' | 'createdAt'>): Client => {
    const clients = readData<Client>(CLIENTS_FILE);
    const newClient: Client = {
      ...client,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    };
    clients.push(newClient);
    writeData(CLIENTS_FILE, clients);

    // Adicionar cliente à lista do terapeuta
    const therapist = therapistDB.getById(client.therapistId);
    if (therapist) {
      therapistDB.update(therapist.id, {
        clients: [...therapist.clients, newClient.id]
      });
    }

    return newClient;
  },

  update: (id: string, updates: Partial<Client>): Client | null => {
    const clients = readData<Client>(CLIENTS_FILE);
    const index = clients.findIndex(c => c.id === id);
    if (index === -1) return null;
    clients[index] = { ...clients[index], ...updates };
    writeData(CLIENTS_FILE, clients);
    return clients[index];
  }
};

// ===== CONTENT =====
export const contentDB = {
  getAll: (): Content[] => readData<Content>(CONTENT_FILE),

  getById: (id: string): Content | undefined => {
    const contents = readData<Content>(CONTENT_FILE);
    return contents.find(c => c.id === id);
  },

  getByClient: (clientId: string): Content[] => {
    const contents = readData<Content>(CONTENT_FILE);
    return contents.filter(c => c.clientId === clientId);
  },

  getByTherapist: (therapistId: string): Content[] => {
    const contents = readData<Content>(CONTENT_FILE);
    return contents.filter(c => c.uploadedBy === therapistId);
  },

  create: (content: Omit<Content, 'id' | 'uploadedAt'>): Content => {
    const contents = readData<Content>(CONTENT_FILE);
    const newContent: Content = {
      ...content,
      id: uuidv4(),
      uploadedAt: new Date().toISOString()
    };
    contents.push(newContent);
    writeData(CONTENT_FILE, contents);
    return newContent;
  },

  delete: (id: string): boolean => {
    const contents = readData<Content>(CONTENT_FILE);
    const filtered = contents.filter(c => c.id !== id);
    if (filtered.length === contents.length) return false;
    writeData(CONTENT_FILE, filtered);
    return true;
  }
};

// ===== PROGRESS =====
export const progressDB = {
  getAll: (): Progress[] => readData<Progress>(PROGRESS_FILE),

  getByClient: (clientId: string): Progress[] => {
    const progress = readData<Progress>(PROGRESS_FILE);
    return progress.filter(p => p.clientId === clientId);
  },

  getByContent: (contentId: string): Progress[] => {
    const progress = readData<Progress>(PROGRESS_FILE);
    return progress.filter(p => p.contentId === contentId);
  },

  getByClientAndContent: (clientId: string, contentId: string): Progress | undefined => {
    const progress = readData<Progress>(PROGRESS_FILE);
    return progress.find(p => p.clientId === clientId && p.contentId === contentId);
  },

  create: (progress: Omit<Progress, 'id'>): Progress => {
    const progressList = readData<Progress>(PROGRESS_FILE);
    const newProgress: Progress = {
      ...progress,
      id: uuidv4()
    };
    progressList.push(newProgress);
    writeData(PROGRESS_FILE, progressList);
    return newProgress;
  },

  update: (id: string, updates: Partial<Progress>): Progress | null => {
    const progressList = readData<Progress>(PROGRESS_FILE);
    const index = progressList.findIndex(p => p.id === id);
    if (index === -1) return null;
    progressList[index] = { ...progressList[index], ...updates };
    writeData(PROGRESS_FILE, progressList);
    return progressList[index];
  }
};

// ===== REPORTS =====
export const reportDB = {
  getAll: (): Report[] => readData<Report>(REPORTS_FILE),

  getByClient: (clientId: string): Report[] => {
    const reports = readData<Report>(REPORTS_FILE);
    return reports.filter(r => r.clientId === clientId);
  },

  getByTherapist: (therapistId: string): Report[] => {
    const reports = readData<Report>(REPORTS_FILE);
    return reports.filter(r => r.therapistId === therapistId);
  },

  create: (report: Omit<Report, 'id' | 'createdAt' | 'updatedAt'>): Report => {
    const reports = readData<Report>(REPORTS_FILE);
    const newReport: Report = {
      ...report,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    reports.push(newReport);
    writeData(REPORTS_FILE, reports);
    return newReport;
  },

  update: (id: string, updates: Partial<Report>): Report | null => {
    const reports = readData<Report>(REPORTS_FILE);
    const index = reports.findIndex(r => r.id === id);
    if (index === -1) return null;
    reports[index] = { ...reports[index], ...updates, updatedAt: new Date().toISOString() };
    writeData(REPORTS_FILE, reports);
    return reports[index];
  }
};

// ===== NEWS =====
export const newsDB = {
  getAll: (): NewsArticle[] => readData<NewsArticle>(NEWS_FILE),

  getRecent: (limit: number = 10): NewsArticle[] => {
    const news = readData<NewsArticle>(NEWS_FILE);
    return news
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, limit);
  },

  create: (article: Omit<NewsArticle, 'id'>): NewsArticle => {
    const news = readData<NewsArticle>(NEWS_FILE);
    const newArticle: NewsArticle = {
      ...article,
      id: uuidv4()
    };
    news.push(newArticle);
    writeData(NEWS_FILE, news);
    return newArticle;
  }
};

// ===== PAYMENTS =====
export const paymentDB = {
  getAll: (): Payment[] => readData<Payment>(PAYMENTS_FILE),

  getByClient: (clientId: string): Payment[] => {
    const payments = readData<Payment>(PAYMENTS_FILE);
    return payments.filter(p => p.clientId === clientId);
  },

  create: (payment: Omit<Payment, 'id'>): Payment => {
    const payments = readData<Payment>(PAYMENTS_FILE);
    const newPayment: Payment = {
      ...payment,
      id: uuidv4()
    };
    payments.push(newPayment);
    writeData(PAYMENTS_FILE, payments);
    return newPayment;
  }
};
