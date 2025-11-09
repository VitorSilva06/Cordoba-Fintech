import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Lock, Mail } from 'lucide-react';

interface LoginProps {
  onLogin: (profile: 'Diretor' | 'Gerente' | 'Operador' | 'Cliente') => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - em produção, validaria com backend
    onLogin('Diretor');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2E1C80] via-[#3a2694] to-[#2E1C80] flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-[#A8FFF0]/20 bg-[#3a2694]">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto space-y-1">
            <h1 className="text-[#FFC107] text-2xl">CÓRDOBA FINTECH</h1>
            <p className="text-[#FFC107] text-xs">INTELIGÊNCIA EM RECUPERAÇÃO DE CRÉDITO</p>
          </div>
          <div className="mx-auto w-16 h-16 bg-[#FFC107] rounded-2xl flex items-center justify-center">
            <Lock className="w-8 h-8 text-[#1E1E1E]" />
          </div>
          <CardTitle className="text-[#A8FFF0]">Bem-vindo de volta</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">Entre com suas credenciais para acessar o sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#A8FFF0]">E-mail</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A8FFF0]/50" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0] placeholder:text-[#A8FFF0]/50"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#A8FFF0]">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A8FFF0]/50" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0] placeholder:text-[#A8FFF0]/50"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button type="button" className="text-[#FFC107] hover:text-[#FFD54F] text-sm transition-colors">
                Esqueci minha senha
              </button>
            </div>

            <Button type="submit" className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
              Entrar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
