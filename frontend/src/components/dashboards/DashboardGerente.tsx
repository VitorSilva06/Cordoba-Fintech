import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Users, Phone, DollarSign, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { Progress } from '../ui/progress';

export function DashboardGerente() {
  const kpiEquipe = [
    { label: 'Meta do Mês', value: 'R$ 850.000', progress: 78, icon: Target },
    { label: 'Contatos Realizados', value: '1.247', change: '+156', icon: Phone },
    { label: 'Pagamentos Recebidos', value: 'R$ 664.300', change: '+R$ 89k', icon: DollarSign },
    { label: 'Operadores Ativos', value: '12', change: '100%', icon: Users },
  ];

  const performanceEquipe = [
    { operador: 'João Silva', contatos: 156, conversoes: 45, receita: 125000 },
    { operador: 'Maria Santos', contatos: 142, conversoes: 38, receita: 98000 },
    { operador: 'Pedro Costa', contatos: 138, conversoes: 42, receita: 112000 },
    { operador: 'Ana Lima', contatos: 134, conversoes: 36, receita: 95000 },
    { operador: 'Carlos Souza', contatos: 128, conversoes: 34, receita: 87000 },
  ];

  const metasSemana = [
    { dia: 'Seg', meta: 100, realizado: 95 },
    { dia: 'Ter', meta: 100, realizado: 108 },
    { dia: 'Qua', meta: 100, realizado: 112 },
    { dia: 'Qui', meta: 100, realizado: 98 },
    { dia: 'Sex', meta: 100, realizado: 105 },
  ];

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#A8FFF0]">Dashboard Gerente</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Acompanhamento de equipe e metas</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {kpiEquipe.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="bg-[#3a2694] border-[#A8FFF0]/20">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#FFC107]/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#FFC107]" />
                  </div>
                </div>
                <p className="text-[#A8FFF0]/70 text-sm">{kpi.label}</p>
                <p className="text-[#A8FFF0] text-xl md:text-2xl mt-1">{kpi.value}</p>
                {kpi.progress && (
                  <div className="mt-3">
                    <Progress value={kpi.progress} className="h-2" />
                    <p className="text-[#FFC107] text-xs mt-1">{kpi.progress}% da meta</p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#FFC107]">Metas da Semana</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={metasSemana}>
                <CartesianGrid strokeDasharray="3 3" stroke="#A8FFF0" opacity={0.1} />
                <XAxis 
                  dataKey="dia" 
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
                <Bar dataKey="meta" fill="#A8FFF0" opacity={0.3} name="Meta" radius={[8, 8, 0, 0]} />
                <Bar dataKey="realizado" fill="#FFC107" name="Realizado" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
          <CardHeader>
            <CardTitle className="text-[#FFC107]">Performance da Equipe</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
              {performanceEquipe.map((op, idx) => (
                <div 
                  key={op.operador} 
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-[#2E1C80] rounded-lg border border-[#A8FFF0]/10 hover:border-[#A8FFF0]/30 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-8 h-8 rounded-full bg-[#FFC107]/20 flex items-center justify-center text-[#FFC107] font-semibold text-sm">
                        {idx + 1}
                      </div>
                      <p className="text-[#A8FFF0] font-medium">{op.operador}</p>
                    </div>
                    <p className="text-[#A8FFF0]/70 text-sm ml-10">
                      {op.contatos} contatos • {op.conversoes} conversões
                    </p>
                  </div>
                  <div className="text-right mt-2 sm:mt-0 ml-10 sm:ml-0">
                    <p className="text-[#FFC107] font-semibold text-lg">
                      R$ {(op.receita / 1000).toFixed(0)}k
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#FFC107]">Evolução de Conversões</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceEquipe}>
              <CartesianGrid strokeDasharray="3 3" stroke="#A8FFF0" opacity={0.1} />
              <XAxis 
                dataKey="operador" 
                tick={{ fill: '#A8FFF0', fontSize: 11 }}
                axisLine={{ stroke: '#A8FFF0', opacity: 0.3 }}
                angle={-15}
                textAnchor="end"
                height={80}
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
              <Line 
                type="monotone" 
                dataKey="contatos" 
                stroke="#A8FFF0" 
                strokeWidth={2}
                dot={{ fill: '#A8FFF0', r: 5 }}
                name="Contatos"
              />
              <Line 
                type="monotone" 
                dataKey="conversoes" 
                stroke="#FFC107" 
                strokeWidth={2}
                dot={{ fill: '#FFC107', r: 5 }}
                name="Conversões"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
