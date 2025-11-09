import { Building2, Phone, Globe, Mail, User } from 'lucide-react';
import companyInfoImage from 'figma:asset/e72ed2cd9198deda1c55b6f42dbdb2c8960d1ffb.png';

export function CompanyInfo() {
  return (
    <div className="min-h-screen bg-[#2E1C80] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Círculo com informações */}
        <div className="relative">
          {/* Imagem de fundo */}
          <img 
            src={companyInfoImage} 
            alt="Córdoba - Informações da Empresa"
            className="w-full h-auto"
          />
        </div>

        {/* Informações adicionais abaixo */}
        <div className="mt-12 bg-white/5 backdrop-blur-sm border border-[#A8FFF0]/20 rounded-2xl p-8">
          <h3 className="text-[#FFC107] text-2xl mb-6 text-center">
            Outras Informações
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-[#FFC107] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[#A8FFF0] text-sm opacity-80">Endereço</p>
                  <p className="text-[#A8FFF0]">
                    Rua Jaceguai, 208, Prado<br />
                    Belo Horizonte - MG<br />
                    CEP 30411040
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#FFC107] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[#A8FFF0] text-sm opacity-80">Telefone Principal</p>
                  <p className="text-[#A8FFF0]">(31) 3046-9603</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-[#FFC107] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[#A8FFF0] text-sm opacity-80">Website</p>
                  <a 
                    href="http://www.cordona.com.br" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#A8FFF0] hover:text-[#FFC107] transition-colors"
                  >
                    www.cordona.com.br
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#FFC107] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[#A8FFF0] text-sm opacity-80">E-mail Comercial</p>
                  <a 
                    href="mailto:Comercial@cordoba.com.br"
                    className="text-[#A8FFF0] hover:text-[#FFC107] transition-colors"
                  >
                    Comercial@cordoba.com.br
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contato Welson Reis */}
          <div className="mt-8 pt-6 border-t border-[#A8FFF0]/20">
            <div className="flex items-center gap-3 mb-4">
              <User className="w-5 h-5 text-[#FFC107]" />
              <h4 className="text-[#A8FFF0] text-lg">Welson Reis</h4>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4 ml-8">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#FFC107] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[#A8FFF0] text-sm opacity-80">Telefone</p>
                  <p className="text-[#A8FFF0]">(31) 97519-5359</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#FFC107] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[#A8FFF0] text-sm opacity-80">E-mail</p>
                  <a 
                    href="mailto:Welson.reis@numy.ycom.br"
                    className="text-[#A8FFF0] hover:text-[#FFC107] transition-colors"
                  >
                    Welson.reis@numy.ycom.br
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
