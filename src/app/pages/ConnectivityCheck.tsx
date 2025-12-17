import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Wifi, WifiOff, AlertCircle } from "lucide-react";

export function ConnectivityCheck() {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState<boolean | null>(null);

  const handleOnlineClick = () => {
    setIsOnline(true);
    setTimeout(() => {
      navigate("/online-flow");
    }, 500);
  };

  const handleOfflineClick = () => {
    setIsOnline(false);
    setTimeout(() => {
      navigate("/offline/welcome");
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card>
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
              <Wifi className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-card-foreground mb-2">Verificação de Conectividade</h2>
            <p className="text-card-foreground opacity-70">
              Verifique se o dispositivo está online ou offline
            </p>
          </div>

          <div className="bg-accent/10 border border-accent rounded-[var(--radius)] p-4 mb-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-card-foreground">
              <strong>MVP:</strong> Use os botões abaixo para simular o status de conectividade
              do dispositivo.
            </p>
          </div>

          {isOnline === null && (
            <div className="space-y-4">
              <Button
                onClick={handleOnlineClick}
                className="w-full flex items-center justify-center gap-2"
              >
                <Wifi className="w-5 h-5" />
                Simular: Dispositivo Online
              </Button>

              <Button
                onClick={handleOfflineClick}
                variant="secondary"
                className="w-full flex items-center justify-center gap-2"
              >
                <WifiOff className="w-5 h-5" />
                Simular: Dispositivo Offline
              </Button>
            </div>
          )}

          {isOnline === true && (
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-full mb-4">
                <Wifi className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-foreground mb-2">Conectado!</h3>
              <p className="text-muted-foreground">Redirecionando para o fluxo online...</p>
            </div>
          )}

          {isOnline === false && (
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-destructive/20 rounded-full mb-4">
                <WifiOff className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="text-foreground mb-2">Offline</h3>
              <p className="text-muted-foreground">Redirecionando para o cadastro offline...</p>
            </div>
          )}

          <div className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/configuracao-venda")}
              className="w-full"
            >
              Voltar
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}