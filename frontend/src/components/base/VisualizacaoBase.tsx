import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Search, Filter } from 'lucide-react';

export function VisualizacaoBase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [faixaAtraso, setFaixaAtraso] = useState('todas');

  const registros = [
    { id: 1, nome: 'João Silva', cpf: '123.456.789-01', telefone: '(11) 98765-4321', valor: 3500, diasAtraso: 45, faixa: '31-60' },
    { id: 2, nome: 'Maria Santos', cpf: '234.567.890-12', telefone: '(11) 97654-3210', valor: 1200, diasAtraso: 15, faixa: '0-30' },
    { id: 3, nome: 'Pedro Costa', cpf: '345.678.901-23', telefone: '(11) 96543-2109', valor: 5600, diasAtraso: 75, faixa: '61-90' },
    { id: 4, nome: 'Ana Lima', cpf: '456.789.012-34', telefone: '(11) 95432-1098', valor: 890, diasAtraso: 22, faixa: '0-30' },
    { id: 5, nome: 'Carlos Souza', cpf: '567.890.123-45', telefone: '(11) 94321-0987', valor: 4200, diasAtraso: 105, faixa: '91-120' },
    { id: 6, nome: 'Fernanda Oliveira', cpf: '678.901.234-56', telefone: '(11) 93210-9876', valor: 2800, diasAtraso: 58, faixa: '31-60' },
    { id: 7, nome: 'Roberto Santos', cpf: '789.012.345-67', telefone: '(11) 92109-8765', valor: 6700, diasAtraso: 142, faixa: '120+' },
    { id: 8, nome: 'Juliana Costa', cpf: '890.123.456-78', telefone: '(11) 91098-7654', valor: 1500, diasAtraso: 28, faixa: '0-30' },
  ];

  const getFaixaBadge = (faixa: string) => {
    switch (faixa) {
      case '0-30':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">0-30 dias</Badge>;
      case '31-60':
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">31-60 dias</Badge>;
      case '61-90':
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">61-90 dias</Badge>;
      case '91-120':
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">91-120 dias</Badge>;
      case '120+':
        return <Badge variant="destructive">120+ dias</Badge>;
      default:
        return null;
    }
  };

  const filteredRegistros = registros.filter((reg) => {
    const matchesSearch = reg.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reg.cpf.includes(searchTerm);
    const matchesFaixa = faixaAtraso === 'todas' || reg.faixa === faixaAtraso;
    return matchesSearch && matchesFaixa;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900">Visualização de Base</h1>
        <p className="text-gray-600">Consulte e filtre os registros da base de cobrança</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Buscar por nome ou CPF..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={faixaAtraso} onValueChange={setFaixaAtraso}>
              <SelectTrigger className="w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas as faixas</SelectItem>
                <SelectItem value="0-30">0-30 dias</SelectItem>
                <SelectItem value="31-60">31-60 dias</SelectItem>
                <SelectItem value="61-90">61-90 dias</SelectItem>
                <SelectItem value="91-120">91-120 dias</SelectItem>
                <SelectItem value="120+">120+ dias</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Registros ({filteredRegistros.length})</CardTitle>
            <Button variant="outline">Exportar</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>CPF</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Dias de Atraso</TableHead>
                <TableHead>Faixa</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRegistros.map((registro) => (
                <TableRow key={registro.id}>
                  <TableCell>{registro.nome}</TableCell>
                  <TableCell>{registro.cpf}</TableCell>
                  <TableCell>{registro.telefone}</TableCell>
                  <TableCell className="text-blue-600">R$ {registro.valor.toLocaleString()}</TableCell>
                  <TableCell>{registro.diasAtraso} dias</TableCell>
                  <TableCell>{getFaixaBadge(registro.faixa)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
