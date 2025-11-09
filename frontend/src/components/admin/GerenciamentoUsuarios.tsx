import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Search, Edit, Trash2 } from 'lucide-react';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  perfil: string;
  status: 'Ativo' | 'Inativo';
}

const mockUsuarios: Usuario[] = [
  {
    id: 1,
    nome: 'João Silva',
    email: 'joao@exemplo.com',
    perfil: 'Diretor',
    status: 'Ativo'
  },
  {
    id: 2,
    nome: 'Maria Santos',
    email: 'maria@exemplo.com',
    perfil: 'Gerente',
    status: 'Ativo'
  }
];

export function GerenciamentoUsuarios() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsuarios = mockUsuarios.filter(usuario =>
    usuario.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    usuario.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#A8FFF0]">Gerenciamento de Usuários</h1>
          <p className="text-[#A8FFF0]/70 mt-1">Gerencie usuários do sistema</p>
        </div>
        <Button className="bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
          Novo Usuário
        </Button>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Usuários</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Lista de usuários cadastrados
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8FFF0]/50" />
            <Input
              placeholder="Buscar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Nome</TableHead>
                <TableHead className="text-[#A8FFF0]">Email</TableHead>
                <TableHead className="text-[#A8FFF0]">Perfil</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
                <TableHead className="text-[#A8FFF0]">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsuarios.map((usuario) => (
                <TableRow key={usuario.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{usuario.nome}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{usuario.email}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{usuario.perfil}</TableCell>
                  <TableCell>
                    <Badge
                      variant={usuario.status === 'Ativo' ? 'default' : 'secondary'}
                      className={
                        usuario.status === 'Ativo' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'
                      }
                    >
                      {usuario.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4 text-[#FFC107]" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </Button>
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

