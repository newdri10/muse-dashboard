// Geração de estatísticas e analytics

import { progressDB, contentDB } from '../db';
import type { Statistics, Progress } from '../types';
import { subDays, format } from 'date-fns';

export function calculateClientStatistics(clientId: string): Statistics {
  const progressList = progressDB.getByClient(clientId);
  const contents = contentDB.getByClient(clientId);

  // Total de conteúdo visualizado
  const totalContentViewed = progressList.filter(p => p.viewCount > 0).length;

  // Tempo total gasto (estimado baseado em duração do conteúdo)
  let totalTimeSpent = 0;
  progressList.forEach(progress => {
    const content = contents.find(c => c.id === progress.contentId);
    if (content && content.duration) {
      totalTimeSpent += (content.duration / 60) * progress.viewCount; // converter para minutos
    }
  });

  // Taxa de conclusão
  const completedContent = progressList.filter(p => p.completedAt).length;
  const completionRate = contents.length > 0 ? (completedContent / contents.length) * 100 : 0;

  // Última atividade
  const lastActivity = progressList.length > 0
    ? progressList.reduce((latest, p) => {
        const pDate = new Date(p.lastViewedAt);
        const latestDate = new Date(latest);
        return pDate > latestDate ? p.lastViewedAt : latest;
      }, progressList[0].lastViewedAt)
    : new Date().toISOString();

  // Atividade semanal (últimos 7 dias)
  const weeklyActivity = generateWeeklyActivity(progressList, contents);

  // Conteúdo por tipo
  const contentByType = {
    videos: contents.filter(c => c.type === 'video').length,
    audios: contents.filter(c => c.type === 'audio').length,
    pdfs: contents.filter(c => c.type === 'pdf').length,
    interactive: contents.filter(c => c.type === 'interactive').length
  };

  return {
    clientId,
    totalContentViewed,
    totalTimeSpent: Math.round(totalTimeSpent),
    completionRate: Math.round(completionRate),
    lastActive: lastActivity,
    weeklyActivity,
    contentByType
  };
}

function generateWeeklyActivity(progressList: Progress[], contents: any[]): Statistics['weeklyActivity'] {
  const activity: Statistics['weeklyActivity'] = [];

  for (let i = 6; i >= 0; i--) {
    const date = subDays(new Date(), i);
    const dateStr = format(date, 'yyyy-MM-dd');

    const dayProgress = progressList.filter(p => {
      const lastViewed = format(new Date(p.lastViewedAt), 'yyyy-MM-dd');
      return lastViewed === dateStr;
    });

    let minutesSpent = 0;
    dayProgress.forEach(progress => {
      const content = contents.find(c => c.id === progress.contentId);
      if (content && content.duration) {
        minutesSpent += (content.duration / 60);
      }
    });

    activity.push({
      date: dateStr,
      minutesSpent: Math.round(minutesSpent),
      contentViewed: dayProgress.length
    });
  }

  return activity;
}

export function getContentProgress(contentId: string, clientId: string): Progress | null {
  return progressDB.getByClientAndContent(clientId, contentId) || null;
}

export function updateContentProgress(
  clientId: string,
  contentId: string,
  updates: {
    progressPercentage?: number;
    completed?: boolean;
  }
): Progress {
  const existing = progressDB.getByClientAndContent(clientId, contentId);

  if (existing) {
    const updated = progressDB.update(existing.id, {
      progressPercentage: updates.progressPercentage || existing.progressPercentage,
      completedAt: updates.completed ? new Date().toISOString() : existing.completedAt,
      lastViewedAt: new Date().toISOString(),
      viewCount: existing.viewCount + 1
    });
    return updated!;
  } else {
    return progressDB.create({
      clientId,
      contentId,
      startedAt: new Date().toISOString(),
      lastViewedAt: new Date().toISOString(),
      viewCount: 1,
      progressPercentage: updates.progressPercentage || 0,
      completedAt: updates.completed ? new Date().toISOString() : undefined
    });
  }
}
