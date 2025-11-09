import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Search } from 'lucide-react';

interface Acesso {
  id: number;
  usuario: string;
  acao: string;
  data: string;
  ip: string;
  status: 'Sucesso' | 'Falha';
}

const mockAcessos: Acesso[] = [
  {
    id: 1,
    usuario: 'admin@exemplo.com',
    acao: 'Login',
    data: '2025-01-15 10:30:00',
    ip: '192.168.1.100',
    status: 'Sucesso'
  },
  {
    id: 2,
    usuario: 'user@exemplo.com',
    acao: 'Tentativa de Login',
    data: '2025-01-15 11:15:00',
    ip: '192.168.1.101',
    status: 'Falha'
  }
];

export function AuditoriaAcesso() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAcessos = mockAcessos.filter(acesso =>
    acesso.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
    acesso.acao.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Auditoria de Acesso</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Monitore acessos ao sistema</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Registros de Acesso</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Histórico completo de acessos ao sistema
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8FFF0]/50" />
            <Input
              placeholder="Buscar por usuário ou ação..."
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
                <TableHead className="text-[#A8FFF0]">Data</TableHead>
                <TableHead className="text-[#A8FFF0]">IP</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAcessos.map((acesso) => (
                <TableRow key={acesso.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{acesso.usuario}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{acesso.acao}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{acesso.data}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{acesso.ip}</TableCell>
                  <TableCell>
                    <Badge
                      variant={acesso.status === 'Sucesso' ? 'default' : 'destructive'}
                      className={
                        acesso.status === 'Sucesso'
                          ? 'bg-green-500 text-white'
                          : 'bg-red-500 text-white'
                      }
                    >
                      {acesso.status}
                    </Badge>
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

