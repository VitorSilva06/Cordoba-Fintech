import { Button } from "../ui/button";
import {
  Menu,
  X,
  TrendingUp,
  Shield,
  Zap,
  Target,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import plataformaCordoba from "figma:asset/596a17122c02a7c883bc0b19d850e184052b8656.png";

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

export function LandingPage({
  onNavigateToLogin,
}: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "HOME", href: "#home" },
    { name: "SOBRE", href: "#sobre" },
    { name: "SOLUÇÕES", href: "#solucoes" },
    { name: "NICHOS E PROFISSIONAIS", href: "#nichos" },
    { name: "PRODUTOS RECURSOS", href: "#produtos" },
    { name: "PARCEIROS", href: "#parceiros" },
    { name: "CLIENTES", href: "#clientes" },
    { name: "DEMONSTRAÇÃO", href: "#demonstracao" },
    { name: "COMPANHIA", href: "#companhia" },
  ];

  return (
    <div className="min-h-screen bg-[#2E1C80] text-[#A8FFF0]">
      {/* Header */}
      <header className="border-b border-[#A8FFF0]/20">
        <nav className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-[#FFC107] text-2xl">
                CÓRDOBA FINTECH
              </h1>
              <p className="text-[#FFC107] text-xs">
                INTELIGÊNCIA EM RECUPERAÇÃO DE CRÉDITO
              </p>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:gap-x-6 xl:gap-x-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-sm px-3 py-2 rounded transition-colors ${
                    item.name === "SOBRE"
                      ? "bg-[#FFC107] text-[#1E1E1E]"
                      : "text-[#A8FFF0] hover:bg-[#A8FFF0]/10"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#A8FFF0]"
            >
              {mobileMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 space-y-2">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`block text-sm px-3 py-2 rounded transition-colors ${
                    item.name === "SOBRE"
                      ? "bg-[#FFC107] text-[#1E1E1E]"
                      : "text-[#A8FFF0] hover:bg-[#A8FFF0]/10"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="mx-auto max-w-7xl px-6 py-16 lg:py-24"
      >
        <div className="space-y-8">
          <div className="border border-[#A8FFF0]/30 rounded-lg px-8 py-6">
            <p className="text-lg lg:text-xl">
              Somos uma FINTECH , uma business inteligence de
              RECUPERAÇÃO DE CRÉDITO
            </p>
          </div>

          <div className="border border-[#A8FFF0]/30 rounded-lg px-8 py-8">
            <p className="text-base lg:text-lg leading-relaxed">
              Utilizamos Soluções digitais multiplataforma,
              integradas, personalizadas, seguras, práticas em
              um só lugar para exponenciar a sua saúde
              financeira.
            </p>
          </div>

          <div className="space-y-4 py-8">
            <h2 className="text-[#FFC107] text-3xl lg:text-5xl">
              Nós automatizamos a cobrança.
            </h2>
            <h3 className="text-[#FFC107] text-2xl lg:text-4xl">
              Você recupera crédito com inteligência, agilidade
              e segurança.
            </h3>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={onNavigateToLogin}
              className="bg-[#FFC107] text-[#1E1E1E] hover:bg-[#FFD54F] px-8 py-6 text-lg"
            >
              Acessar Sistema
            </Button>
            <Button
              variant="outline"
              className="border-2 border-[#A8FFF0] text-[#A8FFF0] hover:bg-[#A8FFF0]/10 px-8 py-6 text-lg"
            >
              Saiba Mais
            </Button>
          </div>
        </div>
      </section>

      {/* Entenda a Córdoba Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-[#FFC107] text-4xl lg:text-5xl">
              ENTENDA A CÓRDOBA
            </h2>
            <div className="space-y-4">
              <h3 className="text-[#FFC107] text-2xl">START</h3>
              <p className="text-lg lg:text-xl leading-relaxed">
                A CÓRDOBA{" "}
                <span className="italic text-[#FFC107]">
                  é uma gerente digital e operacional, que
                  realiza o gerenciamento de toda a carteira de
                  inadimplentes das empresas.
                </span>
              </p>
              <p className="text-lg lg:text-xl leading-relaxed">
                <span className="italic text-[#FFC107]">
                  Ela simplifica a vida das empresas
                </span>{" "}
                diminuindo as "dores de cabeça" e aumentando o
                retorno financeiro.
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1762341122183-378b8b0238e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwbGFwdG9wJTIwZGlnaXRhbCUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzYyMzg2NjU2fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Ilustração Córdoba Fintech - Gerenciamento Digital"
              className="max-w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Sobre Nós Section */}
      <section
        id="sobre"
        className="bg-[#F5F5F5] text-[#1E1E1E] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-[#FFC107] text-4xl lg:text-5xl">
                Sobre nós
              </h2>
              <div className="space-y-4">
                <p className="text-xl lg:text-2xl leading-relaxed">
                  Somos{" "}
                  <span className="font-semibold">
                    talentosos, criativos, dinâmicos e práticos.
                  </span>
                </p>
                <p className="text-xl lg:text-2xl leading-relaxed">
                  Mas sempre{" "}
                  <span className="font-semibold text-[#FFC107]">
                    focados em resultados.
                  </span>
                </p>
                <p className="text-lg lg:text-xl leading-relaxed mt-6">
                  Nossa equipe combina experiência em tecnologia
                  financeira, inteligência de dados e
                  recuperação de crédito para entregar soluções
                  que realmente transformam a gestão de
                  inadimplência.
                </p>
                <p className="text-lg lg:text-xl leading-relaxed">
                  Acreditamos que a tecnologia deve simplificar
                  processos complexos, por isso desenvolvemos
                  uma plataforma intuitiva, poderosa e
                  totalmente integrada.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc2MjM4NjY1Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipe Córdoba Fintech"
                className="max-w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Como Fazemos Section */}
      <section
        id="solucoes-detalhes"
        className="mx-auto max-w-7xl px-6 py-16 lg:py-24"
      >
        <div className="space-y-8">
          <h2 className="text-[#FFC107] text-3xl lg:text-5xl">
            Como fazemos
          </h2>

          <div className="space-y-6 text-base lg:text-lg leading-relaxed">
            <p>
              nós transformamos o processo de cobrança em um
              fluxo{" "}
              <span className="font-semibold">
                automático, digital e inteligente
              </span>
              .
            </p>

            <p>
              Conectamos{" "}
              <span className="font-semibold">
                tecnologia, dados e comportamento
              </span>{" "}
              para gerir toda a sua carteira de inadimplentes —
              desde o primeiro contato até o pagamento efetivo —{" "}
              <span className="font-semibold">
                sem esforço manual, sem planilhas e sem
                complicação
              </span>
              .
            </p>

            <p>
              A nossa plataforma realiza{" "}
              <span className="font-semibold">
                toda a jornada de recuperação de crédito
              </span>{" "}
              de forma integrada:
            </p>

            <div className="space-y-4 pl-6">
              <div className="flex items-start gap-4">
                <span className="text-[#FFC107] text-xl">
                  ➤
                </span>
                <div>
                  <p className="font-semibold">
                    Upload da base de inadimplentes
                  </p>
                  <p className="text-[#A8FFF0]/80">
                    (em CSV/Excel). Validação automática dos
                    dados e segmentação por faixa de atraso.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-[#FFC107] text-xl">
                  ➤
                </span>
                <div>
                  <p className="font-semibold">
                    Disparos multicanais
                  </p>
                  <p className="text-[#A8FFF0]/80">
                    (WhatsApp, Voz, E-mail e SMS) com mensagens
                    inteligentes e personalizadas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-[#FFC107] text-xl">
                  ➤
                </span>
                <div>
                  <p className="font-semibold">
                    Pagamentos integrados
                  </p>
                  <p className="text-[#A8FFF0]/80">
                    via Pix, Boleto e Cartão (Mercado Pago ou
                    PicPay).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-[#FFC107] text-xl">
                  ➤
                </span>
                <div>
                  <p className="font-semibold">
                    Conciliação automática
                  </p>
                  <p className="text-[#A8FFF0]/80">
                    e dashboards hierárquicos (Diretor, Gerente,
                    Operador e Cliente).
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xl pt-6">
              Tudo isso com{" "}
              <span className="font-semibold text-[#FFC107]">
                IA de aprendizado
              </span>
              ,{" "}
              <span className="font-semibold text-[#FFC107]">
                criptografia total
              </span>
              , e uma operação{" "}
              <span className="font-semibold text-[#FFC107]">
                100% em conformidade com a LGPD
              </span>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Plataforma Córdoba Section */}
      <section
        id="plataforma"
        className="relative py-0 overflow-hidden bg-[#2E1C80]"
      >
        {/* Barra Amarela Superior */}
        <div className="w-full h-24 lg:h-32 bg-[#FFC107]"></div>

        <div className="relative mx-auto max-w-7xl px-6 pb-16 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center -mt-8">
            {/* Lado Esquerdo - Título e Pontos */}
            <div className="space-y-8">
              <div>
                <h2 className="text-[#FFC107] text-5xl lg:text-7xl leading-tight mb-2">
                  PLATAFORMA
                </h2>
                <h3 className="text-[#FFC107] text-5xl lg:text-7xl leading-tight">
                  CORDOBA
                </h3>
              </div>

              {/* Pontos Decorativos */}
              <div className="flex gap-6 pt-4">
                <div className="grid grid-cols-4 gap-4">
                  <div className="w-4 h-4 rounded-full bg-[#A8FFF0]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#A8FFF0]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#A8FFF0]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#A8FFF0]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#A8FFF0]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#A8FFF0]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#A8FFF0]"></div>
                  <div className="w-4 h-4 rounded-full bg-[#A8FFF0]"></div>
                </div>
              </div>
            </div>

            {/* Lado Direito - Imagem do Monitor */}
            <div className="flex justify-center lg:justify-end">
              <img
                src={plataformaCordoba}
                alt="Plataforma Córdoba - Dashboard de Acompanhamento"
                className="max-w-full h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios da Plataforma Section */}
      <section className="bg-[#F5F5F5] text-[#1E1E1E] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-[#2E1C80] text-4xl lg:text-5xl mb-4">
              Por que escolher a Plataforma Córdoba?
            </h2>
            <p className="text-xl text-[#1E1E1E]/80 max-w-3xl mx-auto">
              Uma solução completa que transforma a gestão de
              cobrança em um processo simples, inteligente e
              eficiente
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-[#2E1C80] to-[#1a1050] text-[#A8FFF0] rounded-2xl p-8 space-y-4 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-[#FFC107] rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-[#1E1E1E]" />
              </div>
              <h3 className="text-2xl lg:text-3xl">
                Resultados Mensuráveis
              </h3>
              <p className="text-lg text-[#A8FFF0]/90">
                Dashboards em tempo real com KPIs específicos
                para cada nível hierárquico. Acompanhe a
                evolução da recuperação de crédito com dados
                precisos e acionáveis.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-[#FFC107] to-[#FFD54F] text-[#1E1E1E] rounded-2xl p-8 space-y-4 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-[#2E1C80] rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-[#FFC107]" />
              </div>
              <h3 className="text-2xl lg:text-3xl">
                Automação Inteligente
              </h3>
              <p className="text-lg text-[#1E1E1E]/90">
                Elimine tarefas manuais e processos repetitivos.
                Nossa IA aprende com cada interação e otimiza
                continuamente suas estratégias de cobrança.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-br from-[#A8FFF0] to-[#8de5d8] text-[#1E1E1E] rounded-2xl p-8 space-y-4 hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-[#2E1C80] rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-[#A8FFF0]" />
              </div>
              <h3 className="text-2xl lg:text-3xl">
                Segurança e Conformidade
              </h3>
              <p className="text-lg text-[#1E1E1E]/90">
                100% em conformidade com LGPD, criptografia de
                ponta a ponta e auditoria completa de todas as
                operações. Seus dados estão seguros.
              </p>
            </div>

            {/* Card 4 */}
            <div className="relative overflow-hidden rounded-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1730382624761-af8112d26209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm93dGglMjBjaGFydCUyMHN1Y2Nlc3MlMjBidXNpbmVzc3xlbnwxfHx8fDE3NjIzODgzNjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Crescimento e Sucesso"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E1C80] via-[#2E1C80]/60 to-transparent flex items-end p-8">
                <div className="space-y-2">
                  <div className="w-16 h-16 bg-[#FFC107] rounded-full flex items-center justify-center mb-4">
                    <Target className="w-8 h-8 text-[#1E1E1E]" />
                  </div>
                  <h3 className="text-2xl lg:text-3xl text-[#A8FFF0]">
                    Foco em Resultados
                  </h3>
                  <p className="text-lg text-[#A8FFF0]/90">
                    Aumente suas taxas de recuperação com
                    estratégias baseadas em dados e
                    comportamento do cliente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section
        id="companhia"
        className="mx-auto max-w-7xl px-6 py-16 lg:py-24"
      >
        <div className="space-y-8">
          <h2 className="text-[#FFC107] text-3xl lg:text-5xl">
            Propósito, Missão e Visão
          </h2>

          <div className="space-y-4 text-base lg:text-lg leading-relaxed">
            <p>
              <span className="font-semibold">Propósito:</span>{" "}
              Recuperar crédito com eficiência e empatia.
            </p>
            <p>
              <span className="font-semibold">Missão:</span>{" "}
              Automatizar e simplificar o processo de
              recuperação de crédito no Brasil.
            </p>
            <p>
              <span className="font-semibold">Visão:</span> Ser
              referência em soluções de cobrança inteligente.
            </p>
            <p>
              <span className="font-semibold">Valores:</span>{" "}
              Transparência, Tecnologia, Ética, Inovação e
              Resultados.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="solucoes"
        className="mx-auto max-w-7xl px-6 py-16 lg:py-24"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            title="Segmentação Inteligente"
            description="Segmente sua base de clientes automaticamente com critérios personalizados e distribuição inteligente."
          />
          <FeatureCard
            title="Comunicação Multicanal"
            description="Dispare mensagens via WhatsApp e voz com templates personalizáveis e acompanhamento em tempo real."
          />
          <FeatureCard
            title="Dashboards Hierárquicos"
            description="Visualize métricas e KPIs específicos para cada nível: Diretor, Gerente, Operador e Cliente."
          />
          <FeatureCard
            title="Esteiras de Cobrança"
            description="Configure fluxos automatizados de cobrança com scripts personalizados e regras de negócio."
          />
          <FeatureCard
            title="Integração de Pagamentos"
            description="Receba pagamentos via Mercado Pago e PicPay com conciliação automática e gestão financeira."
          />
          <FeatureCard
            title="Relatórios e Auditoria"
            description="Gere relatórios completos e mantenha logs de auditoria em conformidade com a LGPD."
          />
        </div>
      </section>

      {/* Porque contar com CORDOBA Section */}
      <section
        id="porque-cordoba"
        className="bg-[#2E1C80] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-[#FFC107] text-4xl lg:text-5xl mb-12">
            Porque contar com CORDOBA
          </h2>

          <div className="space-y-6">
            {/* Essência no Cliente */}
            <div className="bg-[#F5F5F5] text-[#1E1E1E] rounded-lg px-8 py-6">
              <h3 className="text-lg lg:text-xl mb-2 text-[#2E1C80]">
                ESSÊNCIA NO CLIENTE
              </h3>
              <p className="text-base lg:text-lg italic">
                Soluções customizadas para atender cada cliente
                de forma única e exclusiva.
              </p>
            </div>

            {/* Estratégias com foco */}
            <div className="bg-[#A8FFF0]/10 border border-[#A8FFF0]/30 rounded-lg px-8 py-6">
              <p className="text-base lg:text-lg italic">
                Estratégias com foco em agregar
                <br />
                Valor para o negócio dos nossos clientes.
              </p>
            </div>

            {/* Acompanhamento */}
            <div className="bg-[#F5F5F5] text-[#1E1E1E] rounded-lg px-8 py-6">
              <p className="text-base lg:text-lg">
                ACOMPANHAMENTO DE TODO A SUA OPERAÇÃO
                <br />
                EM TEMPO REAL E ON-LINE
              </p>
            </div>

            {/* Resolução Complexas */}
            <div className="bg-[#F5F5F5] text-[#1E1E1E] rounded-lg px-8 py-6">
              <p className="text-base lg:text-lg">
                RESOLUÇÃO COMPLEXAS DE
                <br />
                FORMA ÁGIL E SIMPLES
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <Button 
                onClick={onNavigateToLogin}
                className="bg-[#FFC107] text-[#1E1E1E] hover:bg-[#FFD54F] px-12 py-6 text-lg uppercase"
              >
                CONTRATE AGORA
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário de Contato Section */}
      <section id="contato" className="bg-[#2E1C80] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Lado Esquerdo - Texto */}
            <div className="bg-[#FFC107] text-[#1E1E1E] rounded-lg px-8 py-12 space-y-6">
              <div>
                <h2 className="text-3xl lg:text-4xl mb-2">CORDOBA</h2>
                <p className="text-sm">INTELIGÊNCIA EM RECUPERAÇÃO DE CRÉDITO</p>
              </div>

              <div className="space-y-4 text-base lg:text-lg">
                <p>
                  <span className="uppercase">POSSIBILITAMOS AOS NOSSOS CLIENTES ESTAREM TOTALMENTE FOCADOS EM SEUS</span>{' '}
                  <span className="text-2xl">NEGÓCIOS.</span>
                </p>
                <p className="uppercase">
                  PERMITINDO QUE O SEU TIME ATUE DE FORMA ESTRATÉGICA.
                </p>
                <p className="uppercase">
                  TENDO A GARANTIA DE QUE TODO O TRABALHO DE COBRANÇA{' '}
                  <span className="text-xl">SERÁ FEITO POR NÓS.</span>
                </p>
                <p className="uppercase">
                  PARA QUE VOCÊ GANHE AGILIDADE NO ATENDIMENTO DOS SEUS CLIENTES AUMENTANDO A SUA{' '}
                  <span className="text-2xl">RENTABILIDADE.</span>
                </p>
              </div>

              <div className="pt-8 space-y-2">
                <p className="text-sm uppercase">
                  BASTA PREENCHER O FORMULÁRIO QUE A NOSSA EQUIPE ENTRARÁ EM CONTATO PARA CRIAR O SEU LOGIN E LIBERAR O TESTE EM NOSSA PLATAFORMA
                </p>
              </div>

              <div className="space-y-3 pt-6">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5" />
                  <a href="mailto:sucesso.cliente@numy.com.br" className="hover:underline">
                    sucesso.cliente@numy.com.br
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  <a href="tel:+553130469603" className="hover:underline">
                    (31) 3046-9603
                  </a>
                </div>
              </div>
            </div>

            {/* Lado Direito - Formulário */}
            <div className="bg-[#F5F5F5] rounded-lg px-8 py-12">
              <form className="space-y-6">
                <div>
                  <label className="text-sm text-[#1E1E1E] mb-1 block">Nome*</label>
                  <Input 
                    type="text" 
                    required 
                    className="w-full border-[#1E1E1E]/30"
                  />
                </div>

                <div>
                  <label className="text-sm text-[#1E1E1E] mb-1 block">Sobrenome*</label>
                  <Input 
                    type="text" 
                    required 
                    className="w-full border-[#1E1E1E]/30"
                  />
                </div>

                <div>
                  <label className="text-sm text-[#1E1E1E] mb-1 block">Email*</label>
                  <Input 
                    type="email" 
                    required 
                    className="w-full border-[#1E1E1E]/30"
                  />
                </div>

                <div>
                  <label className="text-sm text-[#1E1E1E] mb-1 block">Empresa*</label>
                  <Input 
                    type="text" 
                    required 
                    className="w-full border-[#1E1E1E]/30"
                  />
                </div>

                <div>
                  <label className="text-sm text-[#1E1E1E] mb-1 block">Segmento*</label>
                  <Select>
                    <SelectTrigger className="w-full border-[#1E1E1E]/30">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="varejo">Varejo</SelectItem>
                      <SelectItem value="servicos">Serviços</SelectItem>
                      <SelectItem value="industria">Indústria</SelectItem>
                      <SelectItem value="financeiro">Financeiro</SelectItem>
                      <SelectItem value="saude">Saúde</SelectItem>
                      <SelectItem value="educacao">Educação</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm text-[#1E1E1E] mb-1 block">Cargo*</label>
                  <Select>
                    <SelectTrigger className="w-full border-[#1E1E1E]/30">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diretor">Diretor</SelectItem>
                      <SelectItem value="gerente">Gerente</SelectItem>
                      <SelectItem value="coordenador">Coordenador</SelectItem>
                      <SelectItem value="analista">Analista</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm text-[#1E1E1E] mb-1 block">Telefone*</label>
                  <Input 
                    type="tel" 
                    required 
                    className="w-full border-[#1E1E1E]/30"
                  />
                </div>

                <div>
                  <label className="text-sm text-[#1E1E1E] mb-1 block">Mensagem*</label>
                  <Textarea 
                    required 
                    rows={4}
                    className="w-full border-[#1E1E1E]/30 resize-none"
                  />
                </div>

                <div className="flex items-start gap-2">
                  <Checkbox id="consent" />
                  <label htmlFor="consent" className="text-xs text-[#1E1E1E]">
                    Eu concordo em receber comunicações.
                  </label>
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-[#FFC107] text-[#1E1E1E] hover:bg-[#FFD54F] py-6 text-lg uppercase"
                >
                  ENVIAR
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="demonstracao" className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="bg-[#A8FFF0]/5 border border-[#A8FFF0]/20 rounded-2xl px-8 py-16 text-center space-y-6">
          <h2 className="text-[#FFC107] text-3xl lg:text-4xl">
            Pronto para revolucionar sua gestão de cobrança?
          </h2>
          <p className="text-lg lg:text-xl max-w-3xl mx-auto">
            Agende uma demonstração gratuita e descubra como nossa plataforma pode transformar seus resultados.
          </p>
          <Button
            onClick={onNavigateToLogin}
            className="bg-[#FFC107] text-[#1E1E1E] hover:bg-[#FFD54F] px-12 py-6 text-lg"
          >
            Começar Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2E1C80] border-t border-[#A8FFF0]/10 mt-16">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="text-[#FFC107] text-xl mb-4">CÓRDOBA FINTECH</h3>
              <p className="text-sm text-[#A8FFF0]/70">
                Inteligência em Recuperação de Crédito
              </p>
            </div>

            {/* Redes Sociais */}
            <div>
              <div className="bg-[#1E1E1E] rounded-lg px-6 py-4 inline-block mb-4">
                <h4 className="text-[#A8FFF0] uppercase mb-3 text-sm">REDES SOCIAIS</h4>
                <div className="flex gap-3">
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#1877F2] rounded flex items-center justify-center hover:opacity-80 transition-opacity"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5 text-white" />
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#1DA1F2] rounded flex items-center justify-center hover:opacity-80 transition-opacity"
                    aria-label="Twitter"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://youtube.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#FF0000] rounded flex items-center justify-center hover:opacity-80 transition-opacity"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>

              <div className="bg-[#FFC107] text-[#1E1E1E] rounded-lg px-6 py-3 inline-block space-y-1">
                <p className="text-sm uppercase">FICA</p>
                <p className="text-sm uppercase">FACEBOOK</p>
                <p className="text-sm uppercase">INSTAGRAM</p>
                <p className="text-sm uppercase">YOUTUBE</p>
              </div>
            </div>

            {/* Políticas */}
            <div className="space-y-3">
              <a 
                href="#politica-seguranca" 
                className="block bg-[#1E1E1E] text-[#FFC107] rounded-lg px-6 py-3 uppercase text-sm hover:bg-[#1E1E1E]/80 transition-colors"
              >
                POLÍTICA DE SEGURANÇA DE DADOS
              </a>
              <a 
                href="#politica-qualidade" 
                className="block bg-[#1E1E1E] text-[#FFC107] rounded-lg px-6 py-3 uppercase text-sm hover:bg-[#1E1E1E]/80 transition-colors"
              >
                POLÍTICA DE QUALIDADE
              </a>
            </div>
          </div>

          <div className="border-t border-[#A8FFF0]/10 pt-8 text-center text-sm text-[#A8FFF0]/60">
            © {new Date().getFullYear()} Córdoba Fintech. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-[#A8FFF0]/5 border border-[#A8FFF0]/20 rounded-xl p-6 hover:bg-[#A8FFF0]/10 transition-colors">
      <h3 className="text-[#FFC107] text-xl mb-3">{title}</h3>
      <p className="text-[#A8FFF0]/80 text-sm">{description}</p>
    </div>
  );
}
