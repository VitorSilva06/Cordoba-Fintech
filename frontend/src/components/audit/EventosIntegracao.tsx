import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Search } from 'lucide-react';

interface EventoIntegracao {
  id: number;
  sistema: string;
  evento: string;
  data: string;
  status: 'Sucesso' | 'Erro' | 'Pendente';
  mensagem: string;
}

const mockEventos: EventoIntegracao[] = [
  {
    id: 1,
    sistema: 'API Externa',
    evento: 'Sincronização de dados',
    data: '2025-01-15 10:30:00',
    status: 'Sucesso',
    mensagem: 'Dados sincronizados com sucesso'
  },
  {
    id: 2,
    sistema: 'Webhook',
    evento: 'Notificação de pagamento',
    data: '2025-01-15 11:15:00',
    status: 'Erro',
    mensagem: 'Falha na conexão'
  }
];

export function EventosIntegracao() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEventos = mockEventos.filter(evento =>
    evento.sistema.toLowerCase().includes(searchTerm.toLowerCase()) ||
    evento.evento.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Eventos de Integração</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Monitore eventos de integração</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Eventos</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Histórico de eventos de integração
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8FFF0]/50" />
            <Input
              placeholder="Buscar por sistema ou evento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Sistema</TableHead>
                <TableHead className="text-[#A8FFF0]">Evento</TableHead>
                <TableHead className="text-[#A8FFF0]">Data</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
                <TableHead className="text-[#A8FFF0]">Mensagem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEventos.map((evento) => (
                <TableRow key={evento.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{evento.sistema}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{evento.evento}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{evento.data}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        evento.status === 'Sucesso'
                          ? 'default'
                          : evento.status === 'Erro'
                          ? 'destructive'
                          : 'secondary'
                      }
                      className={
                        evento.status === 'Sucesso'
                          ? 'bg-green-500 text-white'
                          : evento.status === 'Erro'
                          ? 'bg-red-500 text-white'
                          : 'bg-yellow-500 text-white'
                      }
                    >
                      {evento.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-[#A8FFF0]/70">{evento.mensagem}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

