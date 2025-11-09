import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Calendar, Trash2 } from 'lucide-react';

interface Agendamento {
  id: number;
  nome: string;
  tipo: string;
  frequencia: string;
  proximaExecucao: string;
  status: 'Ativo' | 'Inativo';
}

const mockAgendamentos: Agendamento[] = [
  {
    id: 1,
    nome: 'Relatório Mensal de Cobrança',
    tipo: 'Cobrança',
    frequencia: 'Mensal',
    proximaExecucao: '2025-02-01',
    status: 'Ativo'
  }
];

export function AgendamentoRelatorios() {
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('');
  const [frequencia, setFrequencia] = useState('');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Agendamento de Relatórios</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Configure agendamentos automáticos</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Novo Agendamento</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Configure um novo agendamento de relatório
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-[#A8FFF0]">Nome do Relatório</Label>
            <Input
              id="nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
              placeholder="Nome do relatório"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipo" className="text-[#A8FFF0]">Tipo</Label>
            <Select value={tipo} onValueChange={setTipo}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cobranca">Cobrança</SelectItem>
                <SelectItem value="pagamentos">Pagamentos</SelectItem>
                <SelectItem value="financeiro">Financeiro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequencia" className="text-[#A8FFF0]">Frequência</Label>
            <Select value={frequencia} onValueChange={setFrequencia}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione a frequência" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="diaria">Diária</SelectItem>
                <SelectItem value="semanal">Semanal</SelectItem>
                <SelectItem value="mensal">Mensal</SelectItem>
                <SelectItem value="trimestral">Trimestral</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            <Calendar className="w-4 h-4 mr-2" />
            Criar Agendamento
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Agendamentos Ativos</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Nome</TableHead>
                <TableHead className="text-[#A8FFF0]">Tipo</TableHead>
                <TableHead className="text-[#A8FFF0]">Frequência</TableHead>
                <TableHead className="text-[#A8FFF0]">Próxima Execução</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
                <TableHead className="text-[#A8FFF0]">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAgendamentos.map((item) => (
                <TableRow key={item.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{item.nome}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{item.tipo}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{item.frequencia}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{item.proximaExecucao}</TableCell>
                  <TableCell>
                    <Badge
                      variant={item.status === 'Ativo' ? 'default' : 'secondary'}
                      className={
                        item.status === 'Ativo' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4 text-red-400" />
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

