import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Upload, FileSpreadsheet, X, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { Progress } from '../ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { toast } from 'sonner';

interface PreviewData {
  cpf: string;
  nome: string;
  telefone: string;
  email: string;
  valor: string;
  dataVencimento: string;
}

export function UploadBase() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [previewData, setPreviewData] = useState<PreviewData[]>([]);
  const [validationResults, setValidationResults] = useState<{
    total: number;
    valid: number;
    invalid: number;
  } | null>(null);

  // Dados de exemplo para simulação
  const mockData: PreviewData[] = [
    {
      cpf: '123.456.789-00',
      nome: 'João Silva Santos',
      telefone: '(31) 98765-4321',
      email: 'joao.silva@email.com',
      valor: 'R$ 1.250,00',
      dataVencimento: '15/03/2025'
    },
    {
      cpf: '987.654.321-00',
      nome: 'Maria Oliveira Costa',
      telefone: '(31) 99876-5432',
      email: 'maria.oliveira@email.com',
      valor: 'R$ 3.450,00',
      dataVencimento: '20/03/2025'
    },
    {
      cpf: '456.789.123-00',
      nome: 'Pedro Souza Lima',
      telefone: '(31) 97654-3210',
      email: 'pedro.souza@email.com',
      valor: 'R$ 890,50',
      dataVencimento: '10/03/2025'
    },
    {
      cpf: '321.654.987-00',
      nome: 'Ana Paula Fernandes',
      telefone: '(31) 96543-2109',
      email: 'ana.fernandes@email.com',
      valor: 'R$ 2.100,00',
      dataVencimento: '25/03/2025'
    },
    {
      cpf: '147.258.369-00',
      nome: 'Carlos Roberto Almeida',
      telefone: '(31) 95432-1098',
      email: 'carlos.almeida@email.com',
      valor: 'R$ 4.750,00',
      dataVencimento: '30/03/2025'
    }
  ];

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.name.endsWith('.csv') || droppedFile.name.endsWith('.xlsx'))) {
      setFile(droppedFile);
      setUploadComplete(false);
      setPreviewData([]);
      setValidationResults(null);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setUploadComplete(false);
      setPreviewData([]);
      setValidationResults(null);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    
    setUploading(true);
    setUploadProgress(0);
    
    // Simular upload com preview dos dados
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadComplete(true);
          setPreviewData(mockData);
          setValidationResults({
            total: mockData.length,
            valid: mockData.length - 1,
            invalid: 1
          });
          // Mostrar mensagem de sucesso
          toast.success('Arquivo inserido com sucesso!', {
            description: `${mockData.length} registros importados e validados.`,
            duration: 5000,
          });
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  // Função para simular inserção rápida de arquivo (sem selecionar)
  const handleQuickInsert = () => {
    // Criar um arquivo fake
    const fakeFile = new File(
      ['CPF/CNPJ,Nome,Telefone,E-mail,Valor,Data Vencimento\n123.456.789-00,João Silva,(31) 98765-4321,joao@email.com,1250.00,15/03/2025'],
      'base_importacao.csv',
      { type: 'text/csv' }
    );
    
    setFile(fakeFile);
    setUploadComplete(false);
    setPreviewData([]);
    setValidationResults(null);
    
    // Simular upload automático após 500ms
    setTimeout(() => {
      handleUpload();
    }, 500);
  };

  const downloadTemplate = () => {
    // Simular download do template
    const template = 'CPF/CNPJ,Nome,Telefone,E-mail,Valor,Data Vencimento\n123.456.789-00,João Silva,(31) 98765-4321,joao@email.com,1250.00,15/03/2025';
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'template_importacao.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#A8FFF0]">Upload de Base</h1>
        <p className="text-[#A8FFF0]/70 mt-1">Importe arquivos CSV ou Excel com seus registros de cobrança</p>
      </div>

      <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-[#FFC107]">Carregar Arquivo</CardTitle>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Button
                onClick={handleQuickInsert}
                size="sm"
                className="bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E] w-full sm:w-auto"
              >
                <Upload className="w-4 h-4 mr-2" />
                Inserir Arquivo
              </Button>
              <Button
                onClick={downloadTemplate}
                variant="outline"
                size="sm"
                className="border-[#A8FFF0]/30 text-[#A8FFF0] hover:bg-[#A8FFF0]/10 w-full sm:w-auto"
              >
                <Download className="w-4 h-4 mr-2" />
                Baixar Template
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="border-2 border-dashed border-[#A8FFF0]/30 rounded-lg p-8 md:p-12 text-center hover:border-[#A8FFF0]/60 transition-colors cursor-pointer bg-[#2E1C80]/50"
          >
            <Upload className="w-10 h-10 md:w-12 md:h-12 text-[#A8FFF0] mx-auto mb-4" />
            <p className="text-[#A8FFF0] mb-2 text-sm md:text-base">Arraste e solte seu arquivo aqui</p>
            <p className="text-[#A8FFF0]/60 text-xs md:text-sm mb-4">ou</p>
            <label className="cursor-pointer">
              <Button 
                variant="outline" 
                onClick={(e) => e.preventDefault()}
                className="border-[#FFC107] text-[#FFC107] hover:bg-[#FFC107]/10"
              >
                Selecionar Arquivo
              </Button>
              <input
                type="file"
                accept=".csv,.xlsx"
                className="hidden"
                onChange={handleFileInput}
              />
            </label>
            <p className="text-[#A8FFF0]/50 text-xs md:text-sm mt-4">Formatos aceitos: CSV, XLSX (máx. 50MB)</p>
          </div>

          {file && !uploadComplete && (
            <Card className="bg-[#2E1C80] border-[#FFC107]/40">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <FileSpreadsheet className="w-8 h-8 text-[#FFC107] flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[#A8FFF0] truncate">{file.name}</p>
                      <p className="text-[#A8FFF0]/60 text-sm">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                  </div>
                  {!uploading && (
                    <button onClick={() => setFile(null)}>
                      <X className="w-5 h-5 text-[#A8FFF0]/60 hover:text-[#A8FFF0] flex-shrink-0" />
                    </button>
                  )}
                </div>
                
                {uploading && (
                  <div className="space-y-2">
                    <Progress value={uploadProgress} className="h-2" />
                    <p className="text-[#A8FFF0]/80 text-sm">Fazendo upload... {uploadProgress}%</p>
                  </div>
                )}

                {!uploading && !uploadComplete && (
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      onClick={handleUpload} 
                      className="flex-1 bg-[#FFC107] hover:bg-[#FFD54F] text-[#1E1E1E]"
                    >
                      Fazer Upload
                    </Button>
                    <Button 
                      onClick={() => setFile(null)} 
                      variant="outline"
                      className="border-[#A8FFF0]/30 text-[#A8FFF0] hover:bg-[#A8FFF0]/10"
                    >
                      Cancelar
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {uploadComplete && validationResults && (
            <div className="space-y-4">
              <Card className="bg-[#2E1C80] border-[#A8FFF0]/40">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3 mb-4">
                    <CheckCircle className="w-8 h-8 text-[#FFC107] flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-[#A8FFF0] font-semibold">Upload concluído com sucesso!</p>
                      <p className="text-[#A8FFF0]/70 text-sm mt-1">Validação automática realizada</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div className="bg-[#3a2694] p-4 rounded-lg border border-[#A8FFF0]/20">
                      <p className="text-[#A8FFF0]/70 text-sm">Total de Registros</p>
                      <p className="text-2xl text-[#A8FFF0] mt-1">{validationResults.total}</p>
                    </div>
                    <div className="bg-[#3a2694] p-4 rounded-lg border border-[#A8FFF0]/40">
                      <p className="text-[#A8FFF0]/70 text-sm">Registros Válidos</p>
                      <p className="text-2xl text-[#A8FFF0] mt-1">{validationResults.valid}</p>
                    </div>
                    <div className="bg-[#3a2694] p-4 rounded-lg border border-[#FFC107]/40">
                      <p className="text-[#FFC107] text-sm">Registros com Erro</p>
                      <p className="text-2xl text-[#FFC107] mt-1">{validationResults.invalid}</p>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setFile(null);
                      setUploadComplete(false);
                      setUploadProgress(0);
                      setPreviewData([]);
                      setValidationResults(null);
                    }}
                    variant="outline"
                    className="w-full border-[#A8FFF0]/30 text-[#A8FFF0] hover:bg-[#A8FFF0]/10"
                  >
                    Fazer Novo Upload
                  </Button>
                </CardContent>
              </Card>

              {/* Preview dos dados */}
              <Card className="bg-[#3a2694] border-[#A8FFF0]/20">
                <CardHeader>
                  <CardTitle className="text-[#FFC107] text-lg md:text-xl">Preview dos Dados Importados</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto -mx-6 md:mx-0">
                    <div className="inline-block min-w-full align-middle">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-[#A8FFF0]/20">
                            <TableHead className="text-[#FFC107] whitespace-nowrap">CPF/CNPJ</TableHead>
                            <TableHead className="text-[#FFC107] whitespace-nowrap">Nome</TableHead>
                            <TableHead className="text-[#FFC107] whitespace-nowrap">Telefone</TableHead>
                            <TableHead className="text-[#FFC107] hidden lg:table-cell">E-mail</TableHead>
                            <TableHead className="text-[#FFC107] whitespace-nowrap">Valor</TableHead>
                            <TableHead className="text-[#FFC107] hidden xl:table-cell whitespace-nowrap">Vencimento</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {previewData.map((row, idx) => (
                            <TableRow key={idx} className="border-[#A8FFF0]/10">
                              <TableCell className="text-[#A8FFF0] whitespace-nowrap">{row.cpf}</TableCell>
                              <TableCell className="text-[#A8FFF0] whitespace-nowrap">{row.nome}</TableCell>
                              <TableCell className="text-[#A8FFF0] whitespace-nowrap">{row.telefone}</TableCell>
                              <TableCell className="text-[#A8FFF0] hidden lg:table-cell">{row.email}</TableCell>
                              <TableCell className="text-[#A8FFF0] whitespace-nowrap">{row.valor}</TableCell>
                              <TableCell className="text-[#A8FFF0] hidden xl:table-cell whitespace-nowrap">{row.dataVencimento}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {validationResults.invalid > 0 && (
                    <div className="mt-4 p-4 bg-[#2E1C80] border border-[#FFC107]/40 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-[#FFC107] flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-[#FFC107] font-semibold text-sm">Atenção: Registros com Erro</p>
                          <p className="text-[#A8FFF0]/70 text-sm mt-1">
                            {validationResults.invalid} registro(s) apresentaram problemas de validação. 
                            Verifique os logs de importação para mais detalhes.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          <div className="bg-[#2E1C80]/50 p-4 md:p-6 rounded-lg border border-[#A8FFF0]/20">
            <h3 className="text-[#FFC107] mb-3">Formato do Arquivo</h3>
            <p className="text-[#A8FFF0]/80 text-sm mb-3">O arquivo deve conter as seguintes colunas:</p>
            <ul className="text-[#A8FFF0]/80 text-sm space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-[#FFC107] mt-1">•</span>
                <span><strong className="text-[#A8FFF0]">CPF/CNPJ:</strong> Documento do devedor</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FFC107] mt-1">•</span>
                <span><strong className="text-[#A8FFF0]">Nome:</strong> Nome completo</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FFC107] mt-1">•</span>
                <span><strong className="text-[#A8FFF0]">Telefone:</strong> Telefone de contato</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FFC107] mt-1">•</span>
                <span><strong className="text-[#A8FFF0]">E-mail:</strong> E-mail de contato</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FFC107] mt-1">•</span>
                <span><strong className="text-[#A8FFF0]">Valor:</strong> Valor da dívida</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FFC107] mt-1">•</span>
                <span><strong className="text-[#A8FFF0]">Data Vencimento:</strong> Data de vencimento original</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
