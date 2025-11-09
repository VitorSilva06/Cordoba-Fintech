import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Settings } from 'lucide-react';

export function ConfiguracoesTenant() {
  const [nome, setNome] = useState('Córdoba Fintech');
  const [email, setEmail] = useState('contato@cordobafintech.com');
  const [notificacoes, setNotificacoes] = useState(true);
  const [backupAutomatico, setBackupAutomatico] = useState(true);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Configurações do Tenant</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Configure as opções do sistema</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0] flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Configurações Gerais
          </CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Ajuste as configurações do sistema
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-[#A8FFF0]">Nome do Tenant</Label>
            <Input
              id="nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#A8FFF0]">Email de Contato</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="notificacoes" className="text-[#A8FFF0]">Notificações</Label>
              <p className="text-[#A8FFF0]/70 text-sm">Receber notificações por email</p>
            </div>
            <Switch
              id="notificacoes"
              checked={notificacoes}
              onCheckedChange={setNotificacoes}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="backup" className="text-[#A8FFF0]">Backup Automático</Label>
              <p className="text-[#A8FFF0]/70 text-sm">Realizar backup automático diário</p>
            </div>
            <Switch
              id="backup"
              checked={backupAutomatico}
              onCheckedChange={setBackupAutomatico}
            />
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            Salvar Configurações
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

