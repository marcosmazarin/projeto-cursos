import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { ProgressIndicator } from "../../components/ProgressIndicator";
import { Upload, FileText, X, CheckCircle } from "lucide-react";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  preview?: string;
}

interface DocumentsData {
  rg?: UploadedFile;
  historicoEscolar?: UploadedFile;
}

export function EnvioDocumentos() {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState<DocumentsData>({});
  const [dragActive, setDragActive] = useState<"rg" | "historico" | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem("alunoData");
    if (savedData) {
      const data = JSON.parse(savedData);
      if (data.documentos) {
        setDocuments(data.documentos);
      }
    }
  }, []);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "rg" | "historicoEscolar"
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file, type);
    }
  };

  const processFile = (file: File, type: "rg" | "historicoEscolar") => {
    // Valida tipo de arquivo
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];
    if (!validTypes.includes(file.type)) {
      alert("Formato de arquivo inválido. Use JPG, PNG ou PDF.");
      return;
    }

    // Valida tamanho (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Arquivo muito grande. O tamanho máximo é 5MB.");
      return;
    }

    const uploadedFile: UploadedFile = {
      name: file.name,
      size: file.size,
      type: file.type,
    };

    // Se for imagem, cria preview
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        uploadedFile.preview = reader.result as string;
        setDocuments({ ...documents, [type]: uploadedFile });
      };
      reader.readAsDataURL(file);
    } else {
      setDocuments({ ...documents, [type]: uploadedFile });
    }
  };

  const handleDrag = (e: React.DragEvent, type: "rg" | "historicoEscolar") => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(type);
    } else if (e.type === "dragleave") {
      setDragActive(null);
    }
  };

  const handleDrop = (e: React.DragEvent, type: "rg" | "historicoEscolar") => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(null);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file, type);
    }
  };

  const removeDocument = (type: "rg" | "historicoEscolar") => {
    const newDocuments = { ...documents };
    delete newDocuments[type];
    setDocuments(newDocuments);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const savedData = localStorage.getItem("alunoData");
    const existingData = savedData ? JSON.parse(savedData) : {};
    const completeData = { ...existingData, documentos: documents };
    localStorage.setItem("alunoData", JSON.stringify(completeData));

    // Marca como pendente de sincronização
    localStorage.setItem(
      "pendingSyncData",
      JSON.stringify({
        aluno: completeData,
        consultor: JSON.parse(localStorage.getItem("consultorData") || "{}"),
        venda: JSON.parse(localStorage.getItem("vendaData") || "{}"),
        timestamp: new Date().toISOString(),
      })
    );

    navigate("/offline/conclusao");
  };

  const UploadZone = ({
    type,
    label,
    id,
  }: {
    type: "rg" | "historicoEscolar";
    label: string;
    id: string;
  }) => {
    const document = documents[type];
    const isActive = dragActive === type;

    return (
      <div>
        <label className="block mb-2 text-card-foreground">{label}</label>
        <input
          type="file"
          id={id}
          accept="image/jpeg,image/jpg,image/png,application/pdf"
          onChange={(e) => handleFileSelect(e, type)}
          className="hidden"
        />

        {!document ? (
          <label
            htmlFor={id}
            className={`block border-2 border-dashed rounded-[var(--radius)] p-6 text-center cursor-pointer transition-all ${
              isActive
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary hover:bg-muted"
            }`}
            onDragEnter={(e) => handleDrag(e, type)}
            onDragLeave={(e) => handleDrag(e, type)}
            onDragOver={(e) => handleDrag(e, type)}
            onDrop={(e) => handleDrop(e, type)}
          >
            <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-card-foreground mb-1">
              Clique para selecionar ou arraste aqui
            </p>
            <p className="text-card-foreground opacity-70">
              JPG, PNG ou PDF (máx. 5MB)
            </p>
          </label>
        ) : (
          <div className="border border-border rounded-[var(--radius)] p-4">
            <div className="flex items-start gap-3">
              {document.preview ? (
                <img
                  src={document.preview}
                  alt="Preview"
                  className="w-16 h-16 object-cover rounded-[var(--radius-input)] flex-shrink-0"
                />
              ) : (
                <div className="w-16 h-16 bg-muted rounded-[var(--radius-input)] flex items-center justify-center flex-shrink-0">
                  <FileText className="w-8 h-8 text-muted-foreground" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-card-foreground truncate">{document.name}</p>
                    <p className="text-card-foreground opacity-70">
                      {formatFileSize(document.size)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeDocument(type)}
                    className="text-destructive hover:text-destructive/80 transition-colors flex-shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-accent">Arquivo carregado</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <ProgressIndicator currentStep={4} totalSteps={5} />
        </div>

        <Card>
          <div className="mb-6">
            <h2 className="text-card-foreground mb-2">Envio de Documentos</h2>
            <p className="text-card-foreground opacity-70">
              Envie os documentos do aluno (opcional)
            </p>
          </div>

          <div className="bg-primary/10 border border-primary rounded-[var(--radius)] p-4 mb-6">
            <p className="text-card-foreground">
              Esta etapa é opcional. Você pode continuar e enviar os documentos posteriormente.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <UploadZone type="rg" label="RG (Documento de Identidade)" id="rg-upload" />

            <UploadZone
              type="historicoEscolar"
              label="Histórico Escolar"
              id="historico-upload"
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/offline/endereco")}
                className="flex-1"
              >
                Voltar
              </Button>
              <Button type="submit" className="flex-1">
                Continuar
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}