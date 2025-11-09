import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Phone, PhoneCall, PhoneMissed, Volume2 } from 'lucide-react';

export function DisparosVoz() {
  const chamadas = [
    { id: 1, destinatario: 'João Silva', telefone: '(11) 98765-4321', duracao: '2:45', status: 'atendida', data: '05/06/2025 14:32' },
    { id: 2, destinatario: 'Maria Santos', telefone: '(11) 97654-3210', duracao: '1:23', status: 'atendida', data: '05/06/2025 14:30' },
    { id: 3, destinatario: 'Pedro Costa', telefone: '(11) 96543-2109', duracao: '0:00', status: 'nao_atendida', data: '05/06/2025 14:28' },
    { id: 4, destinatario: 'Ana Lima', telefone: '(11) 95432-1098', duracao: '3:12', status: 'atendida', data: '05/06/2025 14:25' },
    { id: 5, destinatario: 'Carlos Souza', telefone: '(11) 94321-0987', duracao: '0:00', status: 'ocupado', data: '05/06/2025 14:20' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'atendida':
        return (
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
            <PhoneCall className="w-3 h-3 mr-1" />
            Atendida
          </Badge>
        );
      case 'nao_atendida':
        return (
          <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
            <PhoneMissed className="w-3 h-3 mr-1" />
            Não Atendida
          </Badge>
        );
      case 'ocupado':
        return (
          <Badge variant="destructive">
            <PhoneMissed className="w-3 h-3 mr-1" />
            Ocupado
          </Badge>
        );
      default:
        return null;
    }
  };

  const stats = {
    total: 856,
    atendidas: 623,
    naoAtendidas: 187,
    duracaoMedia: '2:34',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900">Disparos Voz (CallBot)</h1>
          <p className="text-gray-600">Histórico de chamadas automáticas</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Phone className="w-4 h-4" />
          Nova Campanha
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm">Total de Chamadas</p>
            <p className="text-gray-900 mt-1">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm">Atendidas</p>
            <p className="text-green-600 mt-1">{stats.atendidas}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm">Não Atendidas</p>
            <p className="text-yellow-600 mt-1">{stats.naoAtendidas}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm">Duração Média</p>
            <p className="text-blue-600 mt-1">{stats.duracaoMedia}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Histórico de Chamadas</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Destinatário</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Duração</TableHead>
                <TableHead>Data/Hora</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {chamadas.map((chamada) => (
                <TableRow key={chamada.id}>
                  <TableCell>{chamada.destinatario}</TableCell>
                  <TableCell>{chamada.telefone}</TableCell>
                  <TableCell>{chamada.duracao}</TableCell>
                  <TableCell>{chamada.data}</TableCell>
                  <TableCell>{getStatusBadge(chamada.status)}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" className="gap-2" disabled={chamada.status !== 'atendida'}>
                      <Volume2 className="w-4 h-4" />
                      Ouvir
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
