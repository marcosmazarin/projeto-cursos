import React from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { ProgressIndicator } from "../../components/ProgressIndicator";
import { CheckCircle2, Database, RefreshCw } from "lucide-react";

export function Conclusao() {
  const navigate = useNavigate();

  const handleNovaVenda = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <ProgressIndicator currentStep={5} totalSteps={5} />
        </div>

        <Card>
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 rounded-full mb-4">
              <CheckCircle2 className="w-12 h-12 text-accent" />
            </div>
            <h1 className="text-card-foreground mb-2">Cadastro Concluído!</h1>
            <p className="text-card-foreground opacity-70">
              O aluno foi cadastrado com sucesso
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="bg-accent/10 border border-accent rounded-[var(--radius)] p-4">
              <div className="flex items-start gap-3 mb-3">
                <Database className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-card-foreground mb-1">Armazenamento Local</h3>
                  <p className="text-card-foreground opacity-70">
                    Os dados foram salvos localmente no dispositivo.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary rounded-[var(--radius)] p-4">
              <div className="flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-card-foreground mb-1">Sincronização Automática</h3>
                  <p className="text-card-foreground opacity-70">
                    Quando o dispositivo estiver online, os dados serão sincronizados
                    automaticamente com o servidor.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-4 mb-6">
            <h3 className="text-card-foreground mb-3">Status da Sincronização</h3>
            <div className="flex items-center justify-between bg-muted rounded-[var(--radius)] px-4 py-3">
              <span className="text-card-foreground">Pendente de sincronização</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                <span className="text-card-foreground opacity-70">Offline</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button onClick={handleNovaVenda} className="w-full">
              Iniciar Nova Venda
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/connectivity-check")}
              className="w-full"
            >
              Voltar ao Menu
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}