import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import { FileText } from 'lucide-react';

export function RelatoriosDinamicos() {
  const [tipoRelatorio, setTipoRelatorio] = useState('');
  const [periodo, setPeriodo] = useState('');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Relatórios Dinâmicos</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Gere relatórios personalizados</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Novo Relatório</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Configure e gere relatórios personalizados
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tipo" className="text-[#A8FFF0]">Tipo de Relatório</Label>
            <Select value={tipoRelatorio} onValueChange={setTipoRelatorio}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cobranca">Cobrança</SelectItem>
                <SelectItem value="pagamentos">Pagamentos</SelectItem>
                <SelectItem value="clientes">Clientes</SelectItem>
                <SelectItem value="financeiro">Financeiro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="periodo" className="text-[#A8FFF0]">Período</Label>
            <Select value={periodo} onValueChange={setPeriodo}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione o período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hoje">Hoje</SelectItem>
                <SelectItem value="semana">Esta Semana</SelectItem>
                <SelectItem value="mes">Este Mês</SelectItem>
                <SelectItem value="trimestre">Este Trimestre</SelectItem>
                <SelectItem value="ano">Este Ano</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            <FileText className="w-4 h-4 mr-2" />
            Gerar Relatório
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

