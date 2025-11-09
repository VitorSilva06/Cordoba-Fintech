import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Download, Upload, Database } from 'lucide-react';

interface Backup {
  id: number;
  nome: string;
  data: string;
  tamanho: string;
  status: 'Disponível' | 'Processando';
}

const mockBackups: Backup[] = [
  {
    id: 1,
    nome: 'Backup Completo - 15/01/2025',
    data: '2025-01-15 23:59:59',
    tamanho: '2.5 GB',
    status: 'Disponível'
  },
  {
    id: 2,
    nome: 'Backup Incremental - 14/01/2025',
    data: '2025-01-14 23:59:59',
    tamanho: '150 MB',
    status: 'Disponível'
  }
];

export function BackupsRestauracao() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#A8FFF0]">Backups e Restauração</h1>
          <p className="text-[#A8FFF0]/70 mt-1">Gerencie backups do sistema</p>
        </div>
        <Button className="bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
          <Database className="w-4 h-4 mr-2" />
          Criar Backup
        </Button>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Backups Disponíveis</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Lista de backups disponíveis para restauração
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Nome</TableHead>
                <TableHead className="text-[#A8FFF0]">Data</TableHead>
                <TableHead className="text-[#A8FFF0]">Tamanho</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
                <TableHead className="text-[#A8FFF0]">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockBackups.map((backup) => (
                <TableRow key={backup.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{backup.nome}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{backup.data}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{backup.tamanho}</TableCell>
                  <TableCell>
                    <Badge
                      variant={backup.status === 'Disponível' ? 'default' : 'secondary'}
                      className={
                        backup.status === 'Disponível' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'
                      }
                    >
                      {backup.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {backup.status === 'Disponível' && (
                        <>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4 text-[#FFC107]" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Upload className="w-4 h-4 text-blue-400" />
                          </Button>
                        </>
                      )}
                    </div>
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

