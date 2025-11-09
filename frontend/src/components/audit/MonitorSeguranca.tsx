import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react';

export function MonitorSeguranca() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Monitor de Segurança</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Acompanhe a segurança do sistema</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              Status do Sistema
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-green-500 text-white">Seguro</Badge>
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Sistema funcionando normalmente
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              Alertas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-yellow-400">2</p>
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Alertas não críticos
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-400" />
              Proteções Ativas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-400">15</p>
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Mecanismos de segurança ativos
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Atividades Recentes</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Últimas atividades de segurança
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-[#2E1C80] rounded-lg">
              <div>
                <p className="text-[#A8FFF0] font-medium">Backup automático realizado</p>
                <p className="text-[#A8FFF0]/70 text-sm">Há 2 horas</p>
              </div>
              <Badge className="bg-green-500 text-white">Sucesso</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#2E1C80] rounded-lg">
              <div>
                <p className="text-[#A8FFF0] font-medium">Tentativa de acesso bloqueada</p>
                <p className="text-[#A8FFF0]/70 text-sm">Há 5 horas</p>
              </div>
              <Badge className="bg-red-500 text-white">Bloqueado</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

