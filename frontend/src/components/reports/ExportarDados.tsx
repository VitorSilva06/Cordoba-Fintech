import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import { Download } from 'lucide-react';

export function ExportarDados() {
  const [formato, setFormato] = useState('');
  const [tipoDados, setTipoDados] = useState('');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Exportar Dados</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Exporte dados do sistema</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Exportação</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Selecione os dados e formato para exportação
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tipo" className="text-[#A8FFF0]">Tipo de Dados</Label>
            <Select value={tipoDados} onValueChange={setTipoDados}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="clientes">Clientes</SelectItem>
                <SelectItem value="pagamentos">Pagamentos</SelectItem>
                <SelectItem value="cobrancas">Cobranças</SelectItem>
                <SelectItem value="relatorios">Relatórios</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="formato" className="text-[#A8FFF0]">Formato</Label>
            <Select value={formato} onValueChange={setFormato}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione o formato" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            <Download className="w-4 h-4 mr-2" />
            Exportar Dados
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

