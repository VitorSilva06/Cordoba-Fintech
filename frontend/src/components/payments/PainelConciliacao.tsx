import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

interface Conciliacao {
  id: number;
  descricao: string;
  valor: number;
  data: string;
  status: 'Conciliado' | 'Pendente' | 'Divergente';
}

const mockConciliacoes: Conciliacao[] = [
  {
    id: 1,
    descricao: 'Pagamento Cliente #1234',
    valor: 1500.00,
    data: '2025-01-15',
    status: 'Conciliado'
  },
  {
    id: 2,
    descricao: 'Pagamento Cliente #1235',
    valor: 2300.50,
    data: '2025-01-15',
    status: 'Pendente'
  }
];

export function PainelConciliacao() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Painel de Conciliação</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Acompanhe a conciliação de pagamentos</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Conciliações</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Status das conciliações de pagamentos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Descrição</TableHead>
                <TableHead className="text-[#A8FFF0]">Valor</TableHead>
                <TableHead className="text-[#A8FFF0]">Data</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockConciliacoes.map((item) => (
                <TableRow key={item.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{item.descricao}</TableCell>
                  <TableCell className="text-[#A8FFF0]">
                    R$ {item.valor.toFixed(2).replace('.', ',')}
                  </TableCell>
                  <TableCell className="text-[#A8FFF0]">{item.data}</TableCell>
                  <TableCell>
                    <Badge
                      variant={item.status === 'Conciliado' ? 'default' : 'secondary'}
                      className={
                        item.status === 'Conciliado'
                          ? 'bg-green-500 text-white'
                          : item.status === 'Pendente'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-red-500 text-white'
                      }
                    >
                      {item.status === 'Conciliado' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {item.status === 'Pendente' && <Clock className="w-3 h-3 mr-1" />}
                      {item.status === 'Divergente' && <XCircle className="w-3 h-3 mr-1" />}
                      {item.status}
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

