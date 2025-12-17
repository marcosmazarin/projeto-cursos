import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { Card } from "../../components/Card";
import { ProgressIndicator } from "../../components/ProgressIndicator";

interface FormData {
  rg: string;
  orgaoExpedidor: string;
  ufOrgao: string;
  dataNascimento: string;
}

export function DocumentosDadosPessoais() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    rg: "",
    orgaoExpedidor: "",
    ufOrgao: "",
    dataNascimento: "",
  });
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const savedData = localStorage.getItem("alunoData");
    if (savedData) {
      const data = JSON.parse(savedData);
      setFormData({
        rg: data.rg || "",
        orgaoExpedidor: data.orgaoExpedidor || "",
        ufOrgao: data.ufOrgao || "",
        dataNascimento: data.dataNascimento || "",
      });
    }
  }, []);

  const orgaosExpedidores = [
    { value: "ssp", label: "SSP" },
    { value: "detran", label: "DETRAN" },
    { value: "pf", label: "Polícia Federal" },
    { value: "pm", label: "Polícia Militar" },
    { value: "pc", label: "Polícia Civil" },
  ];

  const estados = [
    { value: "AC", label: "Acre" },
    { value: "AL", label: "Alagoas" },
    { value: "AP", label: "Amapá" },
    { value: "AM", label: "Amazonas" },
    { value: "BA", label: "Bahia" },
    { value: "CE", label: "Ceará" },
    { value: "DF", label: "Distrito Federal" },
    { value: "ES", label: "Espírito Santo" },
    { value: "GO", label: "Goiás" },
    { value: "MA", label: "Maranhão" },
    { value: "MT", label: "Mato Grosso" },
    { value: "MS", label: "Mato Grosso do Sul" },
    { value: "MG", label: "Minas Gerais" },
    { value: "PA", label: "Pará" },
    { value: "PB", label: "Paraíba" },
    { value: "PR", label: "Paraná" },
    { value: "PE", label: "Pernambuco" },
    { value: "PI", label: "Piauí" },
    { value: "RJ", label: "Rio de Janeiro" },
    { value: "RN", label: "Rio Grande do Norte" },
    { value: "RS", label: "Rio Grande do Sul" },
    { value: "RO", label: "Rondônia" },
    { value: "RR", label: "Roraima" },
    { value: "SC", label: "Santa Catarina" },
    { value: "SP", label: "São Paulo" },
    { value: "SE", label: "Sergipe" },
    { value: "TO", label: "Tocantins" },
  ];

  const calculateAge = (birthDate: string): number => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }

    return age;
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setFormData({ ...formData, dataNascimento: newDate });

    if (newDate) {
      const age = calculateAge(newDate);
      if (age < 18) {
        setErrorMessage("O aluno deve ter pelo menos 18 anos.");
      } else {
        setErrorMessage("");
      }
    } else {
      setErrorMessage("");
    }
  };

  const isFormValid = () => {
    if (
      formData.rg.trim() === "" ||
      formData.orgaoExpedidor === "" ||
      formData.ufOrgao === "" ||
      formData.dataNascimento === ""
    ) {
      return false;
    }

    // Validar idade mínima
    const age = calculateAge(formData.dataNascimento);
    return age >= 18;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      const savedData = localStorage.getItem("alunoData");
      const existingData = savedData ? JSON.parse(savedData) : {};
      localStorage.setItem(
        "alunoData",
        JSON.stringify({ ...existingData, ...formData })
      );
      navigate("/offline/endereco");
    } else {
      setErrorMessage("Preencha todos os campos obrigatórios.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <ProgressIndicator currentStep={3} totalSteps={5} />
        </div>

        <Card>
          <div className="mb-6">
            <h2 className="text-card-foreground mb-2">Documentos e Dados Pessoais</h2>
            <p className="text-card-foreground opacity-70">
              Informe os dados de identificação do aluno
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="RG"
              placeholder="Digite o número do RG"
              value={formData.rg}
              onChange={(e) => setFormData({ ...formData, rg: e.target.value })}
              required
            />

            <Select
              label="Órgão Expedidor"
              options={orgaosExpedidores}
              value={formData.orgaoExpedidor}
              onChange={(value) => setFormData({ ...formData, orgaoExpedidor: value })}
              placeholder="Selecione o órgão"
            />

            <Select
              label="UF do Órgão"
              options={estados}
              value={formData.ufOrgao}
              onChange={(value) => setFormData({ ...formData, ufOrgao: value })}
              placeholder="Selecione o estado"
            />

            <div>
              <label className="text-foreground mb-2 block">Data de Nascimento</label>
              <Input
                type="date"
                value={formData.dataNascimento}
                onChange={handleDateChange}
                required
              />
            </div>

            {errorMessage && (
              <p className="text-red-500 text-sm mt-2">{errorMessage}</p>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/offline/dados-basicos")}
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