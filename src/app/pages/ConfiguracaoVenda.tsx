import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Select } from "../components/Select";
import { Card } from "../components/Card";
import { Modal } from "../components/Modal";
import { ShoppingCart, Calendar, DollarSign, Wifi, WifiOff } from "lucide-react";

interface VendaData {
  campanha: string;
  valorMatricula: string;
  recebeMaterial: string;
  dataInicioAulas: string;
  dataVencimentoBoleto: string;
  mensalidade: string;
  parcelas: string;
  formaPagamentoTaxa: string;
}

export function ConfiguracaoVenda() {
  const navigate = useNavigate();
  const [vendaData, setVendaData] = useState<VendaData>({
    campanha: "",
    valorMatricula: "R$ 150,00",
    recebeMaterial: "Kit Completo + Certificado",
    dataInicioAulas: "",
    dataVencimentoBoleto: "",
    mensalidade: "R$ 350,00",
    parcelas: "12",
    formaPagamentoTaxa: "",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState<"online" | "offline" | null>(null);
  const [contatoAluno, setContatoAluno] = useState("");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const campanhas = [
    { value: "camp1", label: "Campanha Verão 2025" },
    { value: "camp2", label: "Campanha Volta às Aulas" },
    { value: "camp3", label: "Campanha Profissionalização" },
  ];

  const materialOptions = [
    { value: "sim", label: "Sim" },
    { value: "nao", label: "Não" },
  ];

  const formaPagamentoTaxaOptions = [
    { value: "boleto", label: "Boleto" },
    { value: "pix", label: "PIX" },
    { value: "link", label: "Link de Pagamento" },
    { value: "agenda", label: "Pago para Agenda Educacional" },
    { value: "isento", label: "Isento" },
  ];

  const datasInicioAulas = [
    { value: "2025-02-01", label: "01/02/2025" },
    { value: "2025-02-15", label: "15/02/2025" },
    { value: "2025-03-01", label: "01/03/2025" },
    { value: "2025-03-15", label: "15/03/2025" },
    { value: "2025-04-01", label: "01/04/2025" },
    { value: "2025-04-15", label: "15/04/2025" },
  ];

  const formatCurrency = (value: string) => {
    const numbers = value.replace(/\\D/g, "");
    const amount = Number(numbers) / 100;
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 10) {
      // (XX) XXXX-XXXX
      return numbers
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1");
    } else {
      // (XX) XXXXX-XXXX
      return numbers
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1");
    }
  };

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrency(e.target.value);
    setVendaData({ ...vendaData, valorMatricula: formatted });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setContatoAluno(formatted);
  };

  const isFormValid = () => {
    return (
      vendaData.campanha !== "" &&
      vendaData.dataInicioAulas !== "" &&
      vendaData.dataVencimentoBoleto !== "" &&
      vendaData.formaPagamentoTaxa !== ""
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      localStorage.setItem("vendaData", JSON.stringify(vendaData));
      setIsModalOpen(true);
    }
  };

  const handleModeSelection = (mode: "online" | "offline") => {
    setSelectedMode(mode);
    if (mode === "offline") {
      // Redireciona para o fluxo offline
      navigate("/offline/welcome");
    }
    // Se for online, continua na modal para preencher contato
  };

  const handleEnviarOnline = () => {
    if (contatoAluno.trim() !== "") {
      // Abre o link em uma nova aba
      window.open("https://oak-expert-12814757.figma.site/", "_blank");
      // Mostra mensagem de sucesso
      setShowSuccessMessage(true);
      // Reseta a modal após 2 segundos
      setTimeout(() => {
        setShowSuccessMessage(false);
        setIsModalOpen(false);
        setSelectedMode(null);
        setContatoAluno("");
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-4">
            <ShoppingCart className="w-8 h-8 text-secondary-foreground" />
          </div>
          <h1 className="text-foreground mb-2">Configuração da Venda</h1>
          <p className="text-foreground opacity-70">Configure os detalhes do curso a ser vendido</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Seção: Informações do Curso */}
            <div className="space-y-4">
              <Select
                label="Campanha Comercial"
                options={campanhas}
                value={vendaData.campanha}
                onChange={(value) => setVendaData({ ...vendaData, campanha: value })}
                placeholder="Selecione a campanha"
              />

              <Input
                label="Opção de material vinculado a campanha"
                value={vendaData.recebeMaterial}
                readOnly
                className="bg-muted cursor-not-allowed"
              />

              <div>
                <label className="text-foreground mb-2 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Data de Início das Aulas
                </label>
                <Select
                  value={vendaData.dataInicioAulas}
                  onChange={(value) => setVendaData({ ...vendaData, dataInicioAulas: value })}
                  options={datasInicioAulas}
                  placeholder="Selecione a data"
                />
              </div>

              <div>
                <label className="text-foreground mb-2 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Data de Vencimento do Boleto
                </label>
                <Input
                  type="date"
                  value={vendaData.dataVencimentoBoleto}
                  onChange={(e) =>
                    setVendaData({ ...vendaData, dataVencimentoBoleto: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Divisor visual */}
            <div className="border-t border-border pt-6">
              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="w-5 h-5 text-primary" />
                <h3 className="text-primary">Financeiro</h3>
              </div>

              <div className="space-y-4">
                <Input
                  label="Taxa de Adesão"
                  placeholder="R$ 0,00"
                  value={vendaData.valorMatricula}
                  readOnly
                  className="bg-muted cursor-not-allowed"
                />

                <Input
                  label="Mensalidade"
                  placeholder="R$ 0,00"
                  value={vendaData.mensalidade}
                  readOnly
                  className="bg-muted cursor-not-allowed"
                />

                <Input
                  label="Parcelas"
                  placeholder="0"
                  value={vendaData.parcelas}
                  readOnly
                  className="bg-muted cursor-not-allowed"
                />

                <Select
                  label="Forma de Pagamento - Taxa Adesão"
                  options={formaPagamentoTaxaOptions}
                  value={vendaData.formaPagamentoTaxa}
                  onChange={(value) => setVendaData({ ...vendaData, formaPagamentoTaxa: value })}
                  placeholder="Selecione"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/")}
                className="flex-1"
              >
                Voltar
              </Button>
              <Button type="submit" disabled={!isFormValid()} className="flex-1">
                Continuar
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Modal de Seleção de Modo */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="text-center">
          <h2 className="text-foreground mb-4">Selecione o modo de preenchimento do cadastro do aluno</h2>
          <p className="text-foreground opacity-70 mb-6">
            Se for <strong>online</strong>, será enviado para o contato do aluno terminar o preenchimento.<br />
            Se for <strong>offline</strong>, o cadastro continuará na próxima tela.
          </p>

          <div className="flex justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleModeSelection("online")}
              className="px-4 py-2 flex items-center justify-center"
            >
              <Wifi className="w-4 h-4 mr-2" />
              Online
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleModeSelection("offline")}
              className="px-4 py-2 flex items-center justify-center"
            >
              <WifiOff className="w-4 h-4 mr-2" />
              Offline
            </Button>
          </div>

          {selectedMode === "online" && (
            <div className="mt-6">
              <Input
                label="Contato do Aluno"
                value={contatoAluno}
                onChange={handlePhoneChange}
                placeholder="Digite o contato do aluno"
                required
              />
              <Button
                type="button"
                variant="primary"
                onClick={handleEnviarOnline}
                className="mt-4"
                disabled={contatoAluno.trim() === ""}
              >
                Enviar Online
              </Button>
              {showSuccessMessage && (
                <div className="mt-4 p-3 bg-accent/20 border border-accent rounded-[var(--radius)] text-accent">
                  ✓ Enviado com sucesso!
                </div>
              )}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}