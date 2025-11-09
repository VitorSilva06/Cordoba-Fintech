import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Phone, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';

export function DashboardOperador() {
  const minhasMetas = {
    contatosDia: { meta: 50, realizado: 38, percentual: 76 },
    conversoesDia: { meta: 15, realizado: 11, percentual: 73 },
    receitaDia: { meta: 25000, realizado: 18500, percentual: 74 },
  };

  const filaContatos = [
    { id: 1, nome: 'Carlos Mendes', cpf: '***.***.123-45', valor: 3500, dias: 45, telefone: '(11) 98765-4321', prioridade: 'alta' },
    { id: 2, nome: 'Fernanda Oliveira', cpf: '***.***.234-56', valor: 1200, dias: 32, telefone: '(11) 97654-3210', prioridade: 'media' },
    { id: 3, nome: 'Roberto Santos', cpf: '***.***.345-67', valor: 5600, dias: 67, telefone: '(11) 96543-2109', prioridade: 'alta' },
    { id: 4, nome: 'Juliana Costa', cpf: '***.***.456-78', valor: 890, dias: 23, telefone: '(11) 95432-1098', prioridade: 'baixa' },
    { id: 5, nome: 'André Lima', cpf: '***.***.567-89', valor: 4200, dias: 54, telefone: '(11) 94321-0987', prioridade: 'alta' },
  ];

  const tarefasDia = [
    { id: 1, descricao: 'Follow-up pagamento pendente - Maria Silva', status: 'pendente', horario: '10:00' },
    { id: 2, descricao: 'Retornar ligação - João Costa', status: 'concluido', horario: '11:30' },
    { id: 3, descricao: 'Enviar acordo por WhatsApp - Pedro Santos', status: 'pendente', horario: '14:00' },
    { id: 4, descricao: 'Verificar pagamento Pix - Ana Souza', status: 'pendente', horario: '15:30' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[#003a70]">Dashboard Operacional</h1>
        <p className="text-muted-foreground">Suas metas e fila de contatos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600">Contatos do Dia</p>
              <Phone className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-gray-900 mb-3">{minhasMetas.contatosDia.realizado} / {minhasMetas.contatosDia.meta}</p>
            <Progress value={minhasMetas.contatosDia.percentual} className="h-2" />
            <p className="text-gray-500 text-xs mt-2">{minhasMetas.contatosDia.percentual}% da meta</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600">Conversões do Dia</p>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-gray-900 mb-3">{minhasMetas.conversoesDia.realizado} / {minhasMetas.conversoesDia.meta}</p>
            <Progress value={minhasMetas.conversoesDia.percentual} className="h-2" />
            <p className="text-gray-500 text-xs mt-2">{minhasMetas.conversoesDia.percentual}% da meta</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600">Receita do Dia</p>
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-gray-900 mb-3">R$ {minhasMetas.receitaDia.realizado.toLocaleString()} / R$ {minhasMetas.receitaDia.meta.toLocaleString()}</p>
            <Progress value={minhasMetas.receitaDia.percentual} className="h-2" />
            <p className="text-gray-500 text-xs mt-2">{minhasMetas.receitaDia.percentual}% da meta</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Fila de Contatos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filaContatos.map((contato) => (
                <div key={contato.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-gray-900">{contato.nome}</p>
                      <Badge variant={contato.prioridade === 'alta' ? 'destructive' : contato.prioridade === 'media' ? 'default' : 'secondary'}>
                        {contato.prioridade}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                      <span>{contato.cpf}</span>
                      <span>•</span>
                      <span>{contato.telefone}</span>
                      <span>•</span>
                      <span>{contato.dias} dias de atraso</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-blue-600">R$ {contato.valor.toLocaleString()}</p>
                    </div>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Phone className="w-4 h-4 mr-2" />
                      Ligar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tarefas do Dia</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tarefasDia.map((tarefa) => (
                <div key={tarefa.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
                    <Badge variant={tarefa.status === 'concluido' ? 'default' : 'outline'}>
                      {tarefa.status === 'concluido' ? 'Concluído' : 'Pendente'}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-900">{tarefa.descricao}</p>
                  <p className="text-xs text-gray-500 mt-1">{tarefa.horario}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
