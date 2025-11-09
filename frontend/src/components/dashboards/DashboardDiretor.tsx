import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { TrendingUp, TrendingDown, DollarSign, Users, Activity, Phone } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export function DashboardDiretor() {
  const kpiData = [
    { label: 'Volume Total', value: 'R$ 2.847.320', change: '+12.5%', trend: 'up', icon: DollarSign },
    { label: 'Taxa de Recuperação', value: '68.4%', change: '+5.2%', trend: 'up', icon: TrendingUp },
    { label: 'Aging Médio', value: '45 dias', change: '-3 dias', trend: 'down', icon: Activity },
    { label: 'Canais Ativos', value: '4', change: '100%', trend: 'up', icon: Phone },
  ];

  const fluxoCaixaData = [
    { mes: 'Jan', entrada: 450000, saida: 320000 },
    { mes: 'Fev', entrada: 520000, saida: 380000 },
    { mes: 'Mar', entrada: 480000, saida: 340000 },
    { mes: 'Abr', entrada: 610000, saida: 420000 },
    { mes: 'Mai', entrada: 580000, saida: 390000 },
    { mes: 'Jun', entrada: 650000, saida: 450000 },
  ];

  const canaisData = [
    { name: 'WhatsApp', value: 45 },
    { name: 'Voz', value: 25 },
    { name: 'E-mail', value: 20 },
    { name: 'SMS', value: 10 },
  ];

  // Cores mais vivas para melhor visibilidade
  const COLORS = ['#A8FFF0', '#FFC107', '#FF6B9D', '#00E5FF'];

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#A8FFF0]">Dashboard Diretor</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Visão global do sistema de cobrança</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="bg-[#3a2694] border-[#A8FFF0]/20">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-[#FFC107]/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#FFC107]" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${kpi.trend === 'up' ? 'text-[#A8FFF0]' : 'text-[#FF6B9D]'}`}>
                    {kpi.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {kpi.change}
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-[#A8FFF0]/70 text-sm">{kpi.label}</p>
                  <p className="text-[#A8FFF0] text-xl md:text-2xl mt-1">{kpi.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <Card className="lg:col-span-2 bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#FFC107]">Fluxo de Caixa</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fluxoCaixaData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#A8FFF0" opacity={0.1} />
                <XAxis 
                  dataKey="mes" 
                  tick={{ fill: '#A8FFF0', fontSize: 12 }}
                  axisLine={{ stroke: '#A8FFF0', opacity: 0.3 }}
                />
                <YAxis 
                  tick={{ fill: '#A8FFF0', fontSize: 12 }}
                  axisLine={{ stroke: '#A8FFF0', opacity: 0.3 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#2E1C80', 
                    border: '1px solid #A8FFF0', 
                    borderRadius: '8px',
                    color: '#A8FFF0'
                  }}
                  labelStyle={{ color: '#FFC107' }}
                />
                <Legend 
                  wrapperStyle={{ color: '#A8FFF0' }}
                  iconType="circle"
                />
                <Bar dataKey="entrada" fill="#A8FFF0" name="Entrada" radius={[8, 8, 0, 0]} />
                <Bar dataKey="saida" fill="#FF6B9D" name="Saída" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#FFC107]">Canais Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={canaisData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {canaisData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#2E1C80', 
                    border: '1px solid #A8FFF0', 
                    borderRadius: '8px',
                    color: '#A8FFF0'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#FFC107]">Taxa de Recuperação por Faixa de Atraso</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={[
              { faixa: '0-30', taxa: 85 },
              { faixa: '31-60', taxa: 72 },
              { faixa: '61-90', taxa: 58 },
              { faixa: '91-120', taxa: 42 },
              { faixa: '120+', taxa: 28 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#A8FFF0" opacity={0.1} />
              <XAxis 
                dataKey="faixa" 
                tick={{ fill: '#A8FFF0', fontSize: 12 }}
                axisLine={{ stroke: '#A8FFF0', opacity: 0.3 }}
                label={{ value: 'Dias de Atraso', position: 'insideBottom', offset: -5, fill: '#FFC107' }}
              />
              <YAxis 
                tick={{ fill: '#A8FFF0', fontSize: 12 }}
                axisLine={{ stroke: '#A8FFF0', opacity: 0.3 }}
                label={{ value: 'Taxa (%)', angle: -90, position: 'insideLeft', fill: '#FFC107' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#2E1C80', 
                  border: '1px solid #A8FFF0', 
                  borderRadius: '8px',
                  color: '#A8FFF0'
                }}
                labelStyle={{ color: '#FFC107' }}
              />
              <Line 
                type="monotone" 
                dataKey="taxa" 
                stroke="#FFC107" 
                strokeWidth={3}
                dot={{ fill: '#FFC107', r: 6 }}
                activeDot={{ r: 8, fill: '#A8FFF0' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
