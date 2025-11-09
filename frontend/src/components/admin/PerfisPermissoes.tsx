import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { Shield } from 'lucide-react';

interface Permissao {
  id: string;
  nome: string;
  diretor: boolean;
  gerente: boolean;
  operador: boolean;
  cliente: boolean;
}

const mockPermissoes: Permissao[] = [
  { id: '1', nome: 'Visualizar Dashboard', diretor: true, gerente: true, operador: true, cliente: true },
  { id: '2', nome: 'Gerenciar Usuários', diretor: true, gerente: false, operador: false, cliente: false },
  { id: '3', nome: 'Configurar Segmentos', diretor: true, gerente: true, operador: false, cliente: false },
  { id: '4', nome: 'Enviar Mensagens', diretor: true, gerente: true, operador: true, cliente: false }
];

export function PerfisPermissoes() {
  const [permissoes, setPermissoes] = useState(mockPermissoes);

  const togglePermissao = (id: string, perfil: keyof Omit<Permissao, 'id' | 'nome'>) => {
    setPermissoes(permissoes.map(p =>
      p.id === id ? { ...p, [perfil]: !p[perfil] } : p
    ));
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Perfis e Permissões</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Configure permissões por perfil</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0] flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Permissões
          </CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Gerencie as permissões de cada perfil
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Permissão</TableHead>
                <TableHead className="text-[#A8FFF0] text-center">Diretor</TableHead>
                <TableHead className="text-[#A8FFF0] text-center">Gerente</TableHead>
                <TableHead className="text-[#A8FFF0] text-center">Operador</TableHead>
                <TableHead className="text-[#A8FFF0] text-center">Cliente</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {permissoes.map((permissao) => (
                <TableRow key={permissao.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{permissao.nome}</TableCell>
                  <TableCell className="text-center">
                    <Checkbox
                      checked={permissao.diretor}
                      onCheckedChange={() => togglePermissao(permissao.id, 'diretor')}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Checkbox
                      checked={permissao.gerente}
                      onCheckedChange={() => togglePermissao(permissao.id, 'gerente')}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Checkbox
                      checked={permissao.operador}
                      onCheckedChange={() => togglePermissao(permissao.id, 'operador')}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Checkbox
                      checked={permissao.cliente}
                      onCheckedChange={() => togglePermissao(permissao.id, 'cliente')}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button className="bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
          Salvar Permissões
        </Button>
      </div>
    </div>
  );
}

