import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { DashboardDiretor } from '../dashboards/DashboardDiretor';
import { DashboardGerente } from '../dashboards/DashboardGerente';
import { DashboardOperador } from '../dashboards/DashboardOperador';
import { DashboardCliente } from '../dashboards/DashboardCliente';
import { UploadBase } from '../base/UploadBase';
import { ValidacaoAutomatica } from '../base/ValidacaoAutomatica';
import { LogsImportacao } from '../base/LogsImportacao';
import { VisualizacaoBase } from '../base/VisualizacaoBase';
import { ConfiguracaoSegmentos } from '../segmentation/ConfiguracaoSegmentos';
import { AssociacaoEsteiras } from '../segmentation/AssociacaoEsteiras';
import { ScriptsCobranca } from '../segmentation/ScriptsCobranca';
import { DistribuicaoCarteiras } from '../segmentation/DistribuicaoCarteiras';
import { DisparosWhatsApp } from '../communication/DisparosWhatsApp';
import { DisparosVoz } from '../communication/DisparosVoz';
import { MonitorDisparos } from '../communication/MonitorDisparos';
import { HistoricoInteracoes } from '../communication/HistoricoInteracoes';
import { EmissaoPagamento } from '../payments/EmissaoPagamento';
import { PainelConciliacao } from '../payments/PainelConciliacao';
import { WebhooksLog } from '../payments/WebhooksLog';
import { FluxoFinanceiro } from '../payments/FluxoFinanceiro';
import { RelatoriosDinamicos } from '../reports/RelatoriosDinamicos';
import { ExportarDados } from '../reports/ExportarDados';
import { AgendamentoRelatorios } from '../reports/AgendamentoRelatorios';
import { SnapshotsMensais } from '../reports/SnapshotsMensais';
import { AuditoriaAcesso } from '../audit/AuditoriaAcesso';
import { LogsAcao } from '../audit/LogsAcao';
import { EventosIntegracao } from '../audit/EventosIntegracao';
import { MonitorSeguranca } from '../audit/MonitorSeguranca';
import { PainelInsights } from '../ai/PainelInsights';
import { IndicadoresAprendizado } from '../ai/IndicadoresAprendizado';
import { FeedbackManual } from '../ai/FeedbackManual';
import { GerenciamentoUsuarios } from '../admin/GerenciamentoUsuarios';
import { CadastroUsuario } from '../admin/CadastroUsuario';
import { PerfisPermissoes } from '../admin/PerfisPermissoes';
import { ConfiguracoesTenant } from '../admin/ConfiguracoesTenant';
import { BackupsRestauracao } from '../admin/BackupsRestauracao';
import { PoliticaLGPD } from '../admin/PoliticaLGPD';
import { PerfilUsuario } from '../admin/PerfilUsuario';
import { TrocaSenha } from '../admin/TrocaSenha';
import { Error403 } from '../auth/Error403';

interface MainLayoutProps {
  userProfile: 'Diretor' | 'Gerente' | 'Operador' | 'Cliente';
  onLogout: () => void;
}

export function MainLayout({ userProfile, onLogout }: MainLayoutProps) {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeScreen) {
      // Dashboards
      case 'dashboard':
        if (userProfile === 'Diretor') return <DashboardDiretor />;
        if (userProfile === 'Gerente') return <DashboardGerente />;
        if (userProfile === 'Operador') return <DashboardOperador />;
        if (userProfile === 'Cliente') return <DashboardCliente />;
        return <DashboardDiretor />;
      
      // Gestão de Base
      case 'upload-base':
        return <UploadBase />;
      case 'validacao-automatica':
        return <ValidacaoAutomatica />;
      case 'logs-importacao':
        return <LogsImportacao />;
      case 'visualizacao-base':
        return <VisualizacaoBase />;
      
      // Segmentação & Esteiras
      case 'configuracao-segmentos':
        return <ConfiguracaoSegmentos />;
      case 'associacao-esteiras':
        return <AssociacaoEsteiras />;
      case 'scripts-cobranca':
        return <ScriptsCobranca />;
      case 'distribuicao-carteiras':
        return <DistribuicaoCarteiras />;
      
      // Comunicação
      case 'disparos-whatsapp':
        return <DisparosWhatsApp />;
      case 'disparos-voz':
        return <DisparosVoz />;
      case 'monitor-disparos':
        return <MonitorDisparos />;
      case 'historico-interacoes':
        return <HistoricoInteracoes />;
      
      // Pagamentos
      case 'emissao-pagamento':
        return <EmissaoPagamento />;
      case 'painel-conciliacao':
        return <PainelConciliacao />;
      case 'webhooks-log':
        return <WebhooksLog />;
      case 'fluxo-financeiro':
        return <FluxoFinanceiro />;
      
      // Relatórios
      case 'relatorios-dinamicos':
        return <RelatoriosDinamicos />;
      case 'exportar-dados':
        return <ExportarDados />;
      case 'agendamento-relatorios':
        return <AgendamentoRelatorios />;
      case 'snapshots-mensais':
        return <SnapshotsMensais />;
      
      // Auditoria
      case 'auditoria-acesso':
        return <AuditoriaAcesso />;
      case 'logs-acao':
        return <LogsAcao />;
      case 'eventos-integracao':
        return <EventosIntegracao />;
      case 'monitor-seguranca':
        return <MonitorSeguranca />;
      
      // IA
      case 'painel-insights':
        return <PainelInsights />;
      case 'indicadores-aprendizado':
        return <IndicadoresAprendizado />;
      case 'feedback-manual':
        return <FeedbackManual />;
      
      // Admin
      case 'gerenciamento-usuarios':
        return <GerenciamentoUsuarios />;
      case 'cadastro-usuario':
        return <CadastroUsuario />;
      case 'perfis-permissoes':
        return <PerfisPermissoes />;
      case 'configuracoes-tenant':
        return <ConfiguracoesTenant />;
      case 'backups-restauracao':
        return <BackupsRestauracao />;
      case 'politica-lgpd':
        return <PoliticaLGPD />;
      case 'perfil-usuario':
        return <PerfilUsuario />;
      case 'troca-senha':
        return <TrocaSenha />;
      case 'error-403':
        return <Error403 />;
      
      default:
        return <DashboardDiretor />;
    }
  };

  return (
    <div className="flex h-screen bg-[#2E1C80] overflow-hidden">
      <Sidebar 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen}
        userProfile={userProfile}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header 
          userProfile={userProfile} 
          onLogout={onLogout}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 overflow-y-auto bg-[#2E1C80] min-h-0">
          <div className="min-h-full">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
