import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { TrendingUp, Brain, Target } from 'lucide-react';

export function IndicadoresAprendizado() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Indicadores de Aprendizado</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Acompanhe o aprendizado da IA</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" />
              Precisão do Modelo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-400">94%</p>
            <Progress value={94} className="mt-2" />
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Taxa de precisão atual
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Melhoria Contínua
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-400">+12%</p>
            <Progress value={75} className="mt-2" />
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Melhoria no último mês
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-400" />
              Meta de Aprendizado
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-400">85%</p>
            <Progress value={85} className="mt-2" />
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Progresso para meta
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Métricas de Desempenho</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Desempenho do modelo de IA
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-[#A8FFF0]">Precisão</span>
              <span className="text-[#A8FFF0]">94%</span>
            </div>
            <Progress value={94} />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-[#A8FFF0]">Recall</span>
              <span className="text-[#A8FFF0]">91%</span>
            </div>
            <Progress value={91} />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-[#A8FFF0]">F1-Score</span>
              <span className="text-[#A8FFF0]">92%</span>
            </div>
            <Progress value={92} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

