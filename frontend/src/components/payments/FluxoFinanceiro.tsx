import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { mes: 'Jan', entrada: 50000, saida: 30000, saldo: 20000 },
  { mes: 'Fev', entrada: 55000, saida: 32000, saldo: 23000 },
  { mes: 'Mar', entrada: 60000, saida: 35000, saldo: 25000 },
  { mes: 'Abr', entrada: 65000, saida: 38000, saldo: 27000 },
  { mes: 'Mai', entrada: 70000, saida: 40000, saldo: 30000 },
  { mes: 'Jun', entrada: 75000, saida: 42000, saldo: 33000 }
];

export function FluxoFinanceiro() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Fluxo Financeiro</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Acompanhe o fluxo de caixa</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm">Total de Entradas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-[#FFC107]">R$ 375.000,00</p>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm">Total de Saídas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-400">R$ 217.000,00</p>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#A8FFF0] text-sm">Saldo</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-400">R$ 158.000,00</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Gráfico de Fluxo</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Evolução do fluxo financeiro
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#A8FFF0/20" />
              <XAxis dataKey="mes" stroke="#A8FFF0" />
              <YAxis stroke="#A8FFF0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2E1C80',
                  border: '1px solid #A8FFF0/30',
                  color: '#A8FFF0'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="entrada" stroke="#FFC107" name="Entradas" />
              <Line type="monotone" dataKey="saida" stroke="#ef4444" name="Saídas" />
              <Line type="monotone" dataKey="saldo" stroke="#22c55e" name="Saldo" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

