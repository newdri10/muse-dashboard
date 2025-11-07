'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/shared/Card';
import StatCard from '@/components/shared/StatCard';
import Button from '@/components/shared/Button';
import Loading from '@/components/shared/Loading';
import {
  Video,
  Headphones,
  FileText,
  TrendingUp,
  Clock,
  Award,
  LogOut,
  Newspaper
} from 'lucide-react';
import type { Client, Content, Statistics } from '@/lib/types';

export default function ClientDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<Client | null>(null);
  const [contents, setContents] = useState<Content[]>([]);
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.type !== 'client') {
      router.push('/');
      return;
    }

    setUser(parsedUser as Client);
    loadData(parsedUser.id);
  }, [router]);

  const loadData = async (clientId: string) => {
    try {
      // Carregar conteúdo
      const contentResponse = await fetch(`/api/content?clientId=${clientId}`);
      const contentData = await contentResponse.json();
      setContents(contentData.contents || []);

      // Carregar estatísticas
      const statsResponse = await fetch(`/api/statistics?clientId=${clientId}`);
      const statsData = await statsResponse.json();
      setStatistics(statsData.statistics || null);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading || !user) {
    return <Loading text="Carregando seu espaço..." />;
  }

  const videoCount = contents.filter(c => c.type === 'video').length;
  const audioCount = contents.filter(c => c.type === 'audio').length;
  const pdfCount = contents.filter(c => c.type === 'pdf').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Olá, {user.name}! 👋
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Acompanhamento de {user.childName}
              </p>
            </div>
            <Button variant="danger" onClick={handleLogout}>
              <LogOut size={18} className="mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Progresso Geral"
            value={statistics ? `${statistics.completionRate}%` : '0%'}
            icon={TrendingUp}
            color="green"
          />
          <StatCard
            title="Tempo de Estudo"
            value={statistics ? `${statistics.totalTimeSpent}min` : '0min'}
            icon={Clock}
            color="blue"
          />
          <StatCard
            title="Conteúdos Vistos"
            value={statistics ? statistics.totalContentViewed : 0}
            icon={Award}
            color="purple"
          />
          <StatCard
            title="Total Disponível"
            value={contents.length}
            icon={FileText}
            color="orange"
          />
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Videos */}
          <Card
            title="Vídeos"
            subtitle={`${videoCount} vídeo(s) disponível(is)`}
            action={
              videoCount > 0 && (
                <Button
                  size="sm"
                  onClick={() => router.push('/client/videos')}
                >
                  Ver Todos
                </Button>
              )
            }
          >
            {videoCount === 0 ? (
              <div className="text-center py-8">
                <Video className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600">
                  Nenhum vídeo disponível ainda
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {contents
                  .filter(c => c.type === 'video')
                  .slice(0, 3)
                  .map((content) => (
                    <div
                      key={content.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => router.push(`/client/content/${content.id}`)}
                    >
                      <Video className="w-8 h-8 text-blue-600" />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">
                          {content.title}
                        </h4>
                        <p className="text-xs text-gray-500">
                          {content.category}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </Card>

          {/* Audios */}
          <Card
            title="Áudios"
            subtitle={`${audioCount} áudio(s) disponível(is)`}
            action={
              audioCount > 0 && (
                <Button
                  size="sm"
                  onClick={() => router.push('/client/audios')}
                >
                  Ver Todos
                </Button>
              )
            }
          >
            {audioCount === 0 ? (
              <div className="text-center py-8">
                <Headphones className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600">
                  Nenhum áudio disponível ainda
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {contents
                  .filter(c => c.type === 'audio')
                  .slice(0, 3)
                  .map((content) => (
                    <div
                      key={content.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => router.push(`/client/content/${content.id}`)}
                    >
                      <Headphones className="w-8 h-8 text-purple-600" />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">
                          {content.title}
                        </h4>
                        <p className="text-xs text-gray-500">
                          {content.category}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </Card>
        </div>

        {/* Recent Activities & News */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* PDFs */}
          <Card
            title="Materiais PDF"
            subtitle={`${pdfCount} documento(s) disponível(is)`}
          >
            {pdfCount === 0 ? (
              <div className="text-center py-8">
                <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600">
                  Nenhum material disponível ainda
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {contents
                  .filter(c => c.type === 'pdf')
                  .slice(0, 3)
                  .map((content) => (
                    <div
                      key={content.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => router.push(`/client/content/${content.id}`)}
                    >
                      <FileText className="w-8 h-8 text-orange-600" />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">
                          {content.title}
                        </h4>
                        <p className="text-xs text-gray-500">
                          {content.category}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </Card>

          {/* News */}
          <Card
            title="Notícias e Artigos"
            subtitle="Últimas atualizações sobre autismo"
            action={
              <Button
                size="sm"
                onClick={() => router.push('/client/news')}
              >
                Ver Mais
              </Button>
            }
          >
            <div className="text-center py-8">
              <Newspaper className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-600 mb-4">
                Feed de notícias em breve
              </p>
              <p className="text-xs text-gray-500">
                Aqui você encontrará artigos traduzidos sobre autismo, ABA e fonoaudiologia
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
