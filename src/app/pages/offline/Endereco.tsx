import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Card } from "../../components/Card";
import { ProgressIndicator } from "../../components/ProgressIndicator";
import { Search } from "lucide-react";

interface FormData {
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
}

export function Endereco() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    cep: "",
    logradouro: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
  });
  const [isSearchingCEP, setIsSearchingCEP] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem("alunoData");
    if (savedData) {
      const data = JSON.parse(savedData);
      setFormData({
        cep: data.cep || "",
        logradouro: data.logradouro || "",
        numero: data.numero || "",
        complemento: data.complemento || "",
        bairro: data.bairro || "",
        cidade: data.cidade || "",
        estado: data.estado || "",
      });
    }
  }, []);

  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    return numbers.replace(/(\d{5})(\d)/, "$1-$2").replace(/(-\d{3})\d+?$/, "$1");
  };

  const handleCEPChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCEP(e.target.value);
    setFormData({ ...formData, cep: formatted });

    // Simula busca de CEP quando completo
    if (formatted.replace(/\D/g, "").length === 8) {
      searchCEP(formatted);
    }
  };

  const searchCEP = async (cep: string) => {
    setIsSearchingCEP(true);
    
    // Simula busca de CEP - em produção, usar API real
    setTimeout(() => {
      setFormData({
        ...formData,
        cep,
        logradouro: "Avenida Paulista",
        bairro: "Bela Vista",
        cidade: "São Paulo",
        estado: "SP",
      });
      setIsSearchingCEP(false);
    }, 800);
  };

  const isFormValid = () => {
    return (
      formData.cep.replace(/\D/g, "").length === 8 &&
      formData.logradouro.trim() !== "" &&
      formData.numero.trim() !== "" &&
      formData.bairro.trim() !== "" &&
      formData.cidade.trim() !== "" &&
      formData.estado.trim() !== ""
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      const savedData = localStorage.getItem("alunoData");
      const existingData = savedData ? JSON.parse(savedData) : {};
      const completeData = { ...existingData, ...formData };
      localStorage.setItem("alunoData", JSON.stringify(completeData));
      
      navigate("/offline/envio-documentos");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <ProgressIndicator currentStep={4} totalSteps={5} />
        </div>

        <Card>
          <div className="mb-6">
            <h2 className="text-card-foreground mb-2">Endereço</h2>
            <p className="text-card-foreground opacity-70">
              Informe o endereço completo do aluno
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Input
                label="CEP"
                placeholder="00000-000"
                value={formData.cep}
                onChange={handleCEPChange}
                maxLength={9}
                required
              />
              {isSearchingCEP && (
                <div className="absolute right-4 top-11 flex items-center gap-2">
                  <Search className="w-4 h-4 text-primary animate-pulse" />
                  <span className="text-muted-foreground">Buscando...</span>
                </div>
              )}
            </div>

            <Input
              label="Logradouro"
              placeholder="Rua, avenida, travessa, etc."
              value={formData.logradouro}
              onChange={(e) => setFormData({ ...formData, logradouro: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Número"
                placeholder="Nº"
                value={formData.numero}
                onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                required
              />

              <Input
                label="Complemento"
                placeholder="Apto, sala, etc."
                value={formData.complemento}
                onChange={(e) => setFormData({ ...formData, complemento: e.target.value })}
              />
            </div>

            <Input
              label="Bairro"
              placeholder="Digite o bairro"
              value={formData.bairro}
              onChange={(e) => setFormData({ ...formData, bairro: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Cidade"
                placeholder="Digite a cidade"
                value={formData.cidade}
                onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                required
              />

              <Input
                label="Estado"
                placeholder="UF"
                value={formData.estado}
                onChange={(e) => setFormData({ ...formData, estado: e.target.value.toUpperCase() })}
                maxLength={2}
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/offline/documentos")}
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
    </div>
  );
}