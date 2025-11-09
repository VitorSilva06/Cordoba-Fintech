import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { categoria: 'Alta Probabilidade', valor: 450 },
  { categoria: 'Média Probabilidade', valor: 320 },
  { categoria: 'Baixa Probabilidade', valor: 180 }
];

export function PainelInsights() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Painel de Insights</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Insights gerados por IA</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm">Taxa de Sucesso</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-[#FFC107]">87%</p>
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Previsão de recuperação
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm">Clientes Otimizados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-400">1,234</p>
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Segmentação otimizada
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm">Economia Estimada</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-400">R$ 45k</p>
            <p className="text-[#A8FFF0]/70 mt-2 text-sm">
              Economia mensal
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Distribuição de Probabilidades</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Análise de probabilidade de recuperação
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#A8FFF0/20" />
              <XAxis dataKey="categoria" stroke="#A8FFF0" />
              <YAxis stroke="#A8FFF0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2E1C80',
                  border: '1px solid #A8FFF0/30',
                  color: '#A8FFF0'
                }}
              />
              <Legend />
              <Bar dataKey="valor" fill="#FFC107" name="Quantidade" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

