import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Card } from "../../components/Card";
import { ProgressIndicator } from "../../components/ProgressIndicator";

interface FormData {
  nomeCompleto: string;
  cpf: string;
  telefone: string;
  email: string;
}

export function DadosPessoaisBasico() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    nomeCompleto: "",
    cpf: "",
    telefone: "",
    email: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem("alunoData");
    if (savedData) {
      const data = JSON.parse(savedData);
      setFormData({
        nomeCompleto: data.nomeCompleto || "",
        cpf: data.cpf || "",
        telefone: data.telefone || "",
        email: data.email || "",
      });
    }
  }, []);

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    return numbers
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    return numbers
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{4})\d+?$/, "$1");
  };

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setFormData({ ...formData, cpf: formatted });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData({ ...formData, telefone: formatted });
  };

  const isFormValid = () => {
    return (
      formData.nomeCompleto.trim() !== "" &&
      formData.cpf.replace(/\D/g, "").length === 11 &&
      formData.telefone.replace(/\D/g, "").length >= 10 &&
      formData.email.includes("@")
    );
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
      navigate("/offline/documentos");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <ProgressIndicator currentStep={2} totalSteps={5} />
        </div>

        <Card>
          <div className="mb-6">
            <h2 className="text-card-foreground mb-2">Dados Pessoais Básicos</h2>
            <p className="text-card-foreground opacity-70">
              Preencha as informações básicas do aluno
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nome Completo"
              placeholder="Digite o nome completo"
              value={formData.nomeCompleto}
              onChange={(e) =>
                setFormData({ ...formData, nomeCompleto: e.target.value })
              }
              required
            />

            <Input
              label="CPF"
              placeholder="000.000.000-00"
              value={formData.cpf}
              onChange={handleCPFChange}
              maxLength={14}
              required
            />

            <Input
              label="Telefone"
              placeholder="(00) 00000-0000"
              value={formData.telefone}
              onChange={handlePhoneChange}
              maxLength={15}
              required
            />

            <Input
              label="E-mail"
              type="email"
              placeholder="email@exemplo.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/offline/welcome")}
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