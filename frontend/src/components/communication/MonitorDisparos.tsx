import React, { useState, useEffect } from 'react';
// Ícones do lucide-react, que você já estava usando
import { MessageSquare, Phone, CheckCircle, XCircle, Clock, RefreshCw } from 'lucide-react'; 

// --- Tipagem de Dados ---
interface Disparo {
  id: number;
  tipo: 'WhatsApp' | 'Voz';
  segmento: string;
  total: number;
  enviados: number;
  sucesso: number;
  falha: number;
  status: 'Em Andamento' | 'Concluído' | 'Parado';
  dataInicio: string;
}

// --- Dados Mock (simulando uma API) ---
const mockDisparos: Disparo[] = [
  {
    id: 1,
    tipo: 'WhatsApp',
    segmento: 'Clientes Atraso 30 dias',
    total: 5000,
    enviados: 4500,
    sucesso: 4000,
    falha: 500,
    status: 'Em Andamento',
    dataInicio: '2025-10-30 10:00:00',
  },
  {
    id: 2,
    tipo: 'Voz',
    segmento: 'Inadimplentes Alto Risco',
    total: 1200,
    enviados: 1200,
    sucesso: 1150,
    falha: 50,
    status: 'Concluído',
    dataInicio: '2025-10-29 14:30:00',
  },
  {
    id: 3,
    tipo: 'WhatsApp',
    segmento: 'Follow-up Pagamento',
    total: 300,
    enviados: 150,
    sucesso: 100,
    falha: 50,
    status: 'Em Andamento',
    dataInicio: '2025-11-01 09:00:00',
  },
];

// --- Componente de Monitoramento ---

export function MonitorDisparos() {
  const [disparos, setDisparos] = useState<Disparo[]>(mockDisparos);
  const [loading, setLoading] = useState(false);

  // Simula a busca de dados da API
  const fetchDisparos = () => {
    setLoading(true);
    // Em um projeto real, aqui você faria um 'axios.get('/api/disparos')'
    setTimeout(() => {
      // Atualiza os dados (aqui, simulamos uma mudança em um dos disparos)
      setDisparos(prev => 
        prev.map(d => 
          d.id === 1 && d.status === 'Em Andamento' 
            ? { ...d, enviados: d.enviados + 100, falha: d.falha + 10 } 
            : d
        )
      );
      setLoading(false);
    }, 1500);
  };
  
  // Efeito para carregar dados iniciais e simular um refresh a cada 10 segundos
  useEffect(() => {
    fetchDisparos();
    const interval = setInterval(fetchDisparos, 10000); // Atualiza a cada 10s
    return () => clearInterval(interval);
  }, []);

  // Função auxiliar para renderizar o status e cores
  const getStatusDisplay = (status: Disparo['status']) => {
    let style = '';
    let Icon = Clock;
    
    switch (status) {
      case 'Em Andamento':
        style = 'text-yellow-500 bg-yellow-100/20';
        Icon = Clock;
        break;
      case 'Concluído':
        style = 'text-green-500 bg-green-100/20';
        Icon = CheckCircle;
        break;
      case 'Parado':
        style = 'text-red-500 bg-red-100/20';
        Icon = XCircle;
        break;
    }

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full ${style}`}>
        <Icon size={14} />
        {status}
      </span>
    );
  };

  return (
    <div className="p-6 bg-[#2E1C80] min-h-full">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Monitor de Disparos</h1>
        <button 
          onClick={fetchDisparos} 
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#5D40C4] rounded-lg hover:bg-[#4E34A0] disabled:opacity-50 transition-colors"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          {loading ? 'Atualizando...' : 'Atualizar Dados'}
        </button>
      </header>

      <div className="overflow-x-auto bg-white/5 rounded-xl shadow-lg">
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-white/10">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">ID / Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Segmento Alvo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Progresso (Total / Enviados)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Sucesso / Falha</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Início</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {disparos.map((disparo) => (
              <tr key={disparo.id} className="hover:bg-white/10 transition duration-150 ease-in-out">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                  <div className="flex items-center gap-3">
                    {disparo.tipo === 'WhatsApp' ? <MessageSquare size={18} className="text-green-400" /> : <Phone size={18} className="text-blue-400" />}
                    <div>
                        #{disparo.id}
                        <div className="text-xs text-gray-400">{disparo.tipo}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{disparo.segmento}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                  {disparo.enviados.toLocaleString()} / {disparo.total.toLocaleString()}
                  <div className="w-full bg-gray-600 rounded-full h-1.5 mt-1">
                    <div 
                      className="h-1.5 rounded-full" 
                      style={{ 
                        width: `${(disparo.enviados / disparo.total) * 100}%`,
                        backgroundColor: disparo.enviados === disparo.total ? '#34D399' : '#60A5FA' // green or blue
                      }}
                    ></div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className="text-green-400 font-medium">{disparo.sucesso.toLocaleString()}</span> / 
                  <span className="text-red-400 font-medium ml-1">{disparo.falha.toLocaleString()}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {getStatusDisplay(disparo.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                  {new Date(disparo.dataInicio).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="mt-6 text-sm text-gray-400">
        <p>Dados atualizados em tempo real, sujeitos a um delay de 10 segundos.</p>
      </footer>
    </div>
  );
}