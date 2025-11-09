import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { DollarSign } from 'lucide-react';

export function EmissaoPagamento() {
  const [valor, setValor] = useState('');
  const [beneficiario, setBeneficiario] = useState('');
  const [tipo, setTipo] = useState('');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Emissão de Pagamento</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Emita pagamentos para beneficiários</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Novo Pagamento</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Preencha os dados para emitir um pagamento
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="beneficiario" className="text-[#A8FFF0]">Beneficiário</Label>
            <Input
              id="beneficiario"
              value={beneficiario}
              onChange={(e) => setBeneficiario(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
              placeholder="Nome do beneficiário"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipo" className="text-[#A8FFF0]">Tipo de Pagamento</Label>
            <Select value={tipo} onValueChange={setTipo}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pix">PIX</SelectItem>
                <SelectItem value="ted">TED</SelectItem>
                <SelectItem value="doc">DOC</SelectItem>
                <SelectItem value="boleto">Boleto</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="valor" className="text-[#A8FFF0]">Valor</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A8FFF0]/50" />
              <Input
                id="valor"
                type="number"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                className="pl-10 bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
                placeholder="0,00"
              />
            </div>
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            Emitir Pagamento
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

