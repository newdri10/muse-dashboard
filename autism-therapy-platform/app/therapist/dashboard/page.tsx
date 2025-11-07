'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/shared/Card';
import StatCard from '@/components/shared/StatCard';
import Button from '@/components/shared/Button';
import Loading from '@/components/shared/Loading';
import {
  Users,
  Video,
  TrendingUp,
  Plus,
  Settings,
  LogOut,
  FileText,
  BarChart3
} from 'lucide-react';
import type { Client, Therapist } from '@/lib/types';

export default function TherapistDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<Therapist | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.type !== 'therapist') {
      router.push('/');
      return;
    }

    setUser(parsedUser as Therapist);
    loadClients(parsedUser.id);
  }, [router]);

  const loadClients = async (therapistId: string) => {
    try {
      const response = await fetch(`/api/clients?therapistId=${therapistId}`);
      const data = await response.json();
      setClients(data.clients || []);
    } catch (error) {
      console.error('Error loading clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading || !user) {
    return <Loading text="Carregando dashboard..." />;
  }

  const activeClients = clients.filter(c => c.subscriptionStatus === 'active').length;
  const totalContent = 0; // Será calculado posteriormente

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Dashboard do Terapeuta
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Olá, {user.name}
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => router.push('/therapist/settings')}
              >
                <Settings size={18} className="mr-2" />
                Configurações
              </Button>
              <Button variant="danger" onClick={handleLogout}>
                <LogOut size={18} className="mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Clientes Ativos"
            value={activeClients}
            icon={Users}
            color="blue"
          />
          <StatCard
            title="Conteúdos Criados"
            value={totalContent}
            icon={Video}
            color="purple"
          />
          <StatCard
            title="Taxa de Engajamento"
            value="--"
            icon={TrendingUp}
            color="green"
          />
        </div>

        {/* Quick Actions */}
        <Card title="Ações Rápidas" className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="primary"
              fullWidth
              onClick={() => router.push('/therapist/clients/new')}
            >
              <Plus size={18} className="mr-2" />
              Novo Cliente
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => router.push('/therapist/content/upload')}
            >
              <Video size={18} className="mr-2" />
              Upload Conteúdo
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => router.push('/therapist/reports')}
            >
              <FileText size={18} className="mr-2" />
              Criar Relatório
            </Button>
          </div>
        </Card>

        {/* Clients List */}
        <Card
          title="Meus Clientes"
          subtitle={`${clients.length} cliente(s) cadastrado(s)`}
          action={
            <Button
              size="sm"
              onClick={() => router.push('/therapist/clients')}
            >
              Ver Todos
            </Button>
          }
        >
          {clients.length === 0 ? (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhum cliente cadastrado
              </h3>
              <p className="text-gray-600 mb-6">
                Comece adicionando seu primeiro cliente ao sistema
              </p>
              <Button
                variant="primary"
                onClick={() => router.push('/therapist/clients/new')}
              >
                <Plus size={18} className="mr-2" />
                Adicionar Cliente
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {clients.slice(0, 5).map((client) => (
                <div
                  key={client.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => router.push(`/therapist/clients/${client.id}`)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold text-lg">
                        {client.childName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {client.childName}
                      </h4>
                      <p className="text-sm text-gray-600">
                        Responsável: {client.name} • {client.childAge} anos
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        client.subscriptionStatus === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {client.subscriptionStatus === 'active' ? 'Ativo' : 'Inativo'}
                    </span>
                    <Button size="sm" variant="secondary">
                      <BarChart3 size={16} className="mr-2" />
                      Ver Progresso
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
