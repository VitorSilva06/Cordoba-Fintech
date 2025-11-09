import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { MessageSquare, Phone, Search } from 'lucide-react';

interface Interacao {
  id: number;
  tipo: 'WhatsApp' | 'Voz';
  cliente: string;
  telefone: string;
  data: string;
  status: 'Sucesso' | 'Falha' | 'Pendente';
  mensagem?: string;
}

const mockInteracoes: Interacao[] = [
  {
    id: 1,
    tipo: 'WhatsApp',
    cliente: 'João Silva',
    telefone: '(11) 98765-4321',
    data: '2025-01-15 10:30:00',
    status: 'Sucesso',
    mensagem: 'Lembrete de pagamento enviado'
  },
  {
    id: 2,
    tipo: 'Voz',
    cliente: 'Maria Santos',
    telefone: '(11) 97654-3210',
    data: '2025-01-15 11:15:00',
    status: 'Sucesso',
    mensagem: 'Chamada atendida'
  }
];

export function HistoricoInteracoes() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInteracoes = mockInteracoes.filter(interacao =>
    interacao.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    interacao.telefone.includes(searchTerm)
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#A8FFF0]">Histórico de Interações</h1>
          <p className="text-[#A8FFF0]/70 mt-1">Visualize todas as interações com clientes</p>
        </div>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Interações</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Histórico completo de comunicações
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8FFF0]/50" />
              <Input
                placeholder="Buscar por cliente ou telefone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Tipo</TableHead>
                <TableHead className="text-[#A8FFF0]">Cliente</TableHead>
                <TableHead className="text-[#A8FFF0]">Telefone</TableHead>
                <TableHead className="text-[#A8FFF0]">Data</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
                <TableHead className="text-[#A8FFF0]">Mensagem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInteracoes.map((interacao) => (
                <TableRow key={interacao.id} className="border-[#A8FFF0]/10">
                  <TableCell>
                    {interacao.tipo === 'WhatsApp' ? (
                      <MessageSquare className="w-5 h-5 text-[#25D366]" />
                    ) : (
                      <Phone className="w-5 h-5 text-[#FFC107]" />
                    )}
                  </TableCell>
                  <TableCell className="text-[#A8FFF0]">{interacao.cliente}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{interacao.telefone}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{interacao.data}</TableCell>
                  <TableCell>
                    <Badge
                      variant={interacao.status === 'Sucesso' ? 'default' : 'destructive'}
                      className={
                        interacao.status === 'Sucesso'
                          ? 'bg-green-500 text-white'
                          : 'bg-red-500 text-white'
                      }
                    >
                      {interacao.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-[#A8FFF0]/70">{interacao.mensagem || '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

