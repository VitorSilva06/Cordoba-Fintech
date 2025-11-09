import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Button } from '../ui/button';
import { Download } from 'lucide-react';

interface Snapshot {
  id: number;
  mes: string;
  dataCriacao: string;
  tamanho: string;
  status: 'Disponível' | 'Processando';
}

const mockSnapshots: Snapshot[] = [
  {
    id: 1,
    mes: 'Janeiro 2025',
    dataCriacao: '2025-01-31 23:59:59',
    tamanho: '125 MB',
    status: 'Disponível'
  },
  {
    id: 2,
    mes: 'Dezembro 2024',
    dataCriacao: '2024-12-31 23:59:59',
    tamanho: '118 MB',
    status: 'Disponível'
  }
];

export function SnapshotsMensais() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Snapshots Mensais</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Visualize e baixe snapshots mensais</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Snapshots</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Histórico de snapshots mensais do sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Mês</TableHead>
                <TableHead className="text-[#A8FFF0]">Data de Criação</TableHead>
                <TableHead className="text-[#A8FFF0]">Tamanho</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
                <TableHead className="text-[#A8FFF0]">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSnapshots.map((snapshot) => (
                <TableRow key={snapshot.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{snapshot.mes}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{snapshot.dataCriacao}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{snapshot.tamanho}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{snapshot.status}</TableCell>
                  <TableCell>
                    {snapshot.status === 'Disponível' && (
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4 text-[#FFC107]" />
                      </Button>
                    )}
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

