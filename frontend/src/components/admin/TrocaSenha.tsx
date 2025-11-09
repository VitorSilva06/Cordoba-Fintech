import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Lock } from 'lucide-react';

export function TrocaSenha() {
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Trocar Senha</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Altere sua senha de acesso</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0] flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Alteração de Senha
          </CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Digite sua senha atual e a nova senha
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="senhaAtual" className="text-[#A8FFF0]">Senha Atual</Label>
            <Input
              id="senhaAtual"
              type="password"
              value={senhaAtual}
              onChange={(e) => setSenhaAtual(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="novaSenha" className="text-[#A8FFF0]">Nova Senha</Label>
            <Input
              id="novaSenha"
              type="password"
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmarSenha" className="text-[#A8FFF0]">Confirmar Nova Senha</Label>
            <Input
              id="confirmarSenha"
              type="password"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
              placeholder="••••••••"
            />
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            Alterar Senha
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

