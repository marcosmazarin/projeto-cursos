import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { Loader2, Wifi, ExternalLink } from "lucide-react";

export function OnlineFlow() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simula carregamento
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card>
          <div className="text-center">
            {isLoading ? (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                </div>
                <h2 className="text-card-foreground mb-2">Conectando...</h2>
                <p className="text-card-foreground opacity-70">
                  Aguarde enquanto estabelecemos conexão com o servidor
                </p>
              </>
            ) : (
              <>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-full mb-4">
                  <Wifi className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-foreground mb-2">Fluxo Online</h2>
                <p className="text-muted-foreground mb-6">
                  Integração com endpoint externo em desenvolvimento
                </p>

                <div className="bg-muted rounded-[var(--radius)] p-4 mb-6 text-left">
                  <h3 className="mb-2 text-foreground">Próximos Passos:</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <ExternalLink className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span>Configurar endpoint de API externo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ExternalLink className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span>Implementar envio de dados do consultor e venda</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ExternalLink className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span>Processar resposta e exibir confirmação</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={() => navigate("/connectivity-check")}
                    variant="outline"
                    className="w-full"
                  >
                    Voltar
                  </Button>
                  <Button
                    onClick={() => navigate("/")}
                    className="w-full"
                  >
                    Iniciar Nova Venda
                  </Button>
                </div>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}