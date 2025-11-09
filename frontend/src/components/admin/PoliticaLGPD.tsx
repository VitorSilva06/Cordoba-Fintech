import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Shield } from 'lucide-react';

export function PoliticaLGPD() {
  const [consentimento, setConsentimento] = useState(true);
  const [anonimizacao, setAnonimizacao] = useState(true);
  const [portabilidade, setPortabilidade] = useState(true);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Política LGPD</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Configure as políticas de privacidade</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0] flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Configurações de Privacidade
          </CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Configure as políticas de proteção de dados conforme LGPD
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="consentimento" className="text-[#A8FFF0]">Consentimento Obrigatório</Label>
              <p className="text-[#A8FFF0]/70 text-sm">Exigir consentimento explícito dos usuários</p>
            </div>
            <Switch
              id="consentimento"
              checked={consentimento}
              onCheckedChange={setConsentimento}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="anonimizacao" className="text-[#A8FFF0]">Anonimização Automática</Label>
              <p className="text-[#A8FFF0]/70 text-sm">Anonimizar dados após período determinado</p>
            </div>
            <Switch
              id="anonimizacao"
              checked={anonimizacao}
              onCheckedChange={setAnonimizacao}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="portabilidade" className="text-[#A8FFF0]">Portabilidade de Dados</Label>
              <p className="text-[#A8FFF0]/70 text-sm">Permitir exportação de dados pelo usuário</p>
            </div>
            <Switch
              id="portabilidade"
              checked={portabilidade}
              onCheckedChange={setPortabilidade}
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

