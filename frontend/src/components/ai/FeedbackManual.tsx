import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { MessageSquare } from 'lucide-react';

export function FeedbackManual() {
  const [feedback, setFeedback] = useState('');
  const [tipo, setTipo] = useState('');
  const [classificacao, setClassificacao] = useState('');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Feedback Manual</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Forneça feedback para melhorar a IA</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Novo Feedback</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Envie feedback para aprimorar o modelo de IA
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tipo" className="text-[#A8FFF0]">Tipo de Feedback</Label>
            <Select value={tipo} onValueChange={setTipo}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="correcao">Correção</SelectItem>
                <SelectItem value="melhoria">Melhoria</SelectItem>
                <SelectItem value="sugestao">Sugestão</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="classificacao" className="text-[#A8FFF0]">Classificação</Label>
            <Select value={classificacao} onValueChange={setClassificacao}>
              <SelectTrigger className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]">
                <SelectValue placeholder="Selecione a classificação" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="positivo">Positivo</SelectItem>
                <SelectItem value="negativo">Negativo</SelectItem>
                <SelectItem value="neutro">Neutro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="feedback" className="text-[#A8FFF0]">Feedback</Label>
            <Textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0] min-h-[100px]"
              placeholder="Descreva seu feedback..."
            />
          </div>

          <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]">
            <MessageSquare className="w-4 h-4 mr-2" />
            Enviar Feedback
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

