'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/shared/Card';
import Input from '@/components/shared/Input';
import Button from '@/components/shared/Button';
import { ArrowLeft, UserPlus, Copy, Check } from 'lucide-react';

export default function NewClientPage() {
  const router = useRouter();
  const [therapistId, setTherapistId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    childName: '',
    childAge: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/');
      return;
    }

    const user = JSON.parse(userData);
    setTherapistId(user.id);
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          childAge: parseInt(formData.childAge),
          therapistId
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Erro ao criar cliente');
        setLoading(false);
        return;
      }

      setAccessCode(data.accessCode);
      setSuccess(true);
    } catch (err) {
      setError('Erro ao conectar com o servidor');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(accessCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <Card title="Cliente Criado com Sucesso! 🎉">
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-green-600" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {formData.childName} foi adicionado(a) com sucesso!
              </h3>

              <p className="text-gray-600 mb-8">
                Compartilhe o código de acesso abaixo com o responsável
              </p>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
                <p className="text-sm text-gray-600 mb-2">Código de Acesso</p>
                <div className="flex items-center justify-center gap-4">
                  <p className="text-3xl font-bold text-blue-600 tracking-wider">
                    {accessCode}
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopyCode}
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </Button>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-yellow-800">
                  <strong>⚠️ Importante:</strong> Guarde este código em local seguro.
                  O responsável precisará dele para acessar o sistema.
                </p>
              </div>

              <div className="flex gap-4 justify-center">
                <Button
                  variant="secondary"
                  onClick={() => router.push('/therapist/clients/new')}
                >
                  Adicionar Outro Cliente
                </Button>
                <Button
                  variant="primary"
                  onClick={() => router.push('/therapist/dashboard')}
                >
                  Voltar ao Dashboard
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => router.back()}
          className="mb-6"
        >
          <ArrowLeft size={16} className="mr-2" />
          Voltar
        </Button>

        <Card title="Adicionar Novo Cliente" subtitle="Preencha os dados abaixo">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Nome do Responsável *"
              name="name"
              placeholder="Ex: Maria Silva"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <Input
              label="Nome da Criança *"
              name="childName"
              placeholder="Ex: João Silva"
              value={formData.childName}
              onChange={handleChange}
              required
            />

            <Input
              label="Idade da Criança *"
              name="childAge"
              type="number"
              min="1"
              max="18"
              placeholder="Ex: 5"
              value={formData.childAge}
              onChange={handleChange}
              required
            />

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <div className="flex gap-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => router.back()}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={loading}
                className="flex-1"
              >
                {loading ? (
                  'Criando...'
                ) : (
                  <>
                    <UserPlus size={18} className="mr-2" />
                    Criar Cliente
                  </>
                )}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
