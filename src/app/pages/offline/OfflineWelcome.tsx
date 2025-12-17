import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { ProgressIndicator } from "../../components/ProgressIndicator";
import { UserPlus, WifiOff } from "lucide-react";

export function OfflineWelcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <ProgressIndicator currentStep={1} totalSteps={5} />
        </div>

        <Card>
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-full mb-4">
              <UserPlus className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-card-foreground mb-4">Bem-vindo!</h1>
            <p className="text-card-foreground opacity-70">
              Vamos iniciar o cadastro do aluno. O processo está dividido em etapas para facilitar
              o preenchimento.
            </p>
          </div>

          <div className="bg-destructive/10 border border-destructive rounded-[var(--radius)] p-4 mb-6 flex gap-3">
            <WifiOff className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-card-foreground mb-1">
                <strong>Modo Offline</strong>
              </p>
              <p className="text-card-foreground opacity-70">
                Os dados serão salvos localmente e sincronizados automaticamente quando o
                dispositivo estiver online.
              </p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="text-card-foreground">Dados Pessoais Básicos</h4>
                <p className="text-card-foreground opacity-70">Nome, CPF, telefone e e-mail</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="text-card-foreground">Documentos</h4>
                <p className="text-card-foreground opacity-70">RG, órgão expedidor e data de nascimento</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="text-card-foreground">Endereço</h4>
                <p className="text-card-foreground opacity-70">
                  CEP, logradouro, número, complemento, bairro, cidade e estado
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                4
              </div>
              <div>
                <h4 className="text-card-foreground">Envio de Documentos (Opcional)</h4>
                <p className="text-card-foreground opacity-70">
                  Upload de RG e Histórico Escolar
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => navigate("/configuracao-venda")}
              className="flex-1"
            >
              Voltar
            </Button>
            <Button onClick={() => navigate("/offline/dados-basicos")} className="flex-1">
              Iniciar Cadastro
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}