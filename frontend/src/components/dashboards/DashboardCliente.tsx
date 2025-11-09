import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { DollarSign, TrendingUp, Users, FileDown } from 'lucide-react';
import { Button } from '../ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export function DashboardCliente() {
  const indicadores = [
    { label: 'Volume Contratado', value: 'R$ 1.250.000', icon: DollarSign },
    { label: 'Taxa de Recuperação', value: '72.3%', icon: TrendingUp },
    { label: 'Registros Ativos', value: '4.567', icon: Users },
    { label: 'Valor Recuperado', value: 'R$ 903.750', icon: DollarSign },
  ];

  const recuperacaoMensal = [
    { mes: 'Jan', valor: 145000 },
    { mes: 'Fev', valor: 158000 },
    { mes: 'Mar', valor: 142000 },
    { mes: 'Abr', valor: 168000 },
    { mes: 'Mai', valor: 175000 },
    { mes: 'Jun', valor: 182000 },
  ];

  const statusCarteira = [
    { faixa: '0-30 dias', quantidade: 1234, percentual: 27 },
    { faixa: '31-60 dias', quantidade: 987, percentual: 22 },
    { faixa: '61-90 dias', quantidade: 856, percentual: 19 },
    { faixa: '91-120 dias', quantidade: 745, percentual: 16 },
    { faixa: '120+ dias', quantidade: 745, percentual: 16 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900">Dashboard Cliente</h1>
          <p className="text-gray-600">Indicadores da sua carteira de cobrança</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <FileDown className="w-4 h-4" />
          Exportar Relatório
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {indicadores.map((ind) => {
          const Icon = ind.icon;
          return (
            <Card key={ind.label}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{ind.label}</p>
                <p className="text-gray-900 mt-1">{ind.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Evolução de Recuperação</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={recuperacaoMensal}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="valor" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status da Carteira por Faixa de Atraso</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {statusCarteira.map((item) => (
              <div key={item.faixa}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700">{item.faixa}</span>
                  <span className="text-gray-600">{item.quantidade} registros ({item.percentual}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${item.percentual}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
