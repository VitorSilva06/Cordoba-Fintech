import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Search } from 'lucide-react';

interface Webhook {
  id: number;
  evento: string;
  url: string;
  status: 'Sucesso' | 'Falha';
  data: string;
  resposta: string;
}

const mockWebhooks: Webhook[] = [
  {
    id: 1,
    evento: 'payment.received',
    url: 'https://api.exemplo.com/webhook',
    status: 'Sucesso',
    data: '2025-01-15 10:30:00',
    resposta: '200 OK'
  },
  {
    id: 2,
    evento: 'payment.failed',
    url: 'https://api.exemplo.com/webhook',
    status: 'Falha',
    data: '2025-01-15 11:15:00',
    resposta: '500 Internal Server Error'
  }
];

export function WebhooksLog() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWebhooks = mockWebhooks.filter(webhook =>
    webhook.evento.toLowerCase().includes(searchTerm.toLowerCase()) ||
    webhook.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#A8FFF0]">Log de Webhooks</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Visualize o histórico de webhooks</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <CardTitle className="text-[#A8FFF0]">Webhooks</CardTitle>
          <CardDescription className="text-[#A8FFF0]/70">
            Histórico de chamadas de webhook
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8FFF0]/50" />
            <Input
              placeholder="Buscar por evento ou URL..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-[#2E1C80] border-[#A8FFF0]/30 text-[#A8FFF0]"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-[#A8FFF0]/20">
                <TableHead className="text-[#A8FFF0]">Evento</TableHead>
                <TableHead className="text-[#A8FFF0]">URL</TableHead>
                <TableHead className="text-[#A8FFF0]">Status</TableHead>
                <TableHead className="text-[#A8FFF0]">Data</TableHead>
                <TableHead className="text-[#A8FFF0]">Resposta</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWebhooks.map((webhook) => (
                <TableRow key={webhook.id} className="border-[#A8FFF0]/10">
                  <TableCell className="text-[#A8FFF0]">{webhook.evento}</TableCell>
                  <TableCell className="text-[#A8FFF0]">{webhook.url}</TableCell>
                  <TableCell>
                    <Badge
                      variant={webhook.status === 'Sucesso' ? 'default' : 'destructive'}
                      className={
                        webhook.status === 'Sucesso'
                          ? 'bg-green-500 text-white'
                          : 'bg-red-500 text-white'
                      }
                    >
                      {webhook.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-[#A8FFF0]">{webhook.data}</TableCell>
                  <TableCell className="text-[#A8FFF0]/70">{webhook.resposta}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

