import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Search } from 'lucide-react';

interface LogAcao {
  id: number;
  usuario: string;
  acao: string;
  entidade: string;
  data: string;
  detalhes: string;
}

const mockLogs: LogAcao[] = [
  {
    id: 1,
    usuario: 'admin@exemplo.com',
    acao: 'Criar',
    entidade: 'Cliente',
    data: '2025-01-15 10:30:00',
    detalhes: 'Cliente #1234 criado'
  },
  {
    id: 2,
    usuario: 'user@exemplo.com',
    acao: 'Atualizar',
    entidade: 'Pagamento',
    data: '2025-01-15 11:15:00',
    detalhes: 'Pagamento #5678 atualizado'
  }
];

export function LogsAcao() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = mockLogs.filter(log =>
    log.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.acao.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.entidade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Logs de Ação</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Visualize ações realizadas no sistema</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Logs</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Registro de todas as ações realizadas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8FFF0]/50" />
            <Input
              placeholder="Buscar por usuário, ação ou entidade..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Usuário</TableHead>
                <TableHead className="text-[#A8FFF0]">Ação</TableHead>
                <TableHead className="text-[#A8FFF0]">Entidade</TableHead>
                <TableHead className="text-[#A8FFF0]">Data</TableHead>
                <TableHead className="text-[#A8FFF0]">Detalhes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{log.usuario}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{log.acao}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{log.entidade}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{log.data}</TableCell>
                  <TableCell className="text-[#A8FFF0]/70">{log.detalhes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

