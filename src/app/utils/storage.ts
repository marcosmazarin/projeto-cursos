// Utilitários para gerenciar localStorage e sincronização

export interface ConsultorData {
  nomeConsultor: string;
  certificadora: string;
  regional: string;
  polo: string;
}

export interface VendaData {
  curso: string;
  campanha: string;
  valorMatricula: string;
  recebeMaterial: string;
  dataInicioAulas: string;
  dataVencimentoBoleto: string;
}

export interface AlunoData {
  nomeCompleto: string;
  cpf: string;
  telefone: string;
  email: string;
  rg: string;
  orgaoExpedidor: string;
  ufOrgao: string;
  dataNascimento: string;
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
}

export interface PendingSyncData {
  aluno: AlunoData;
  consultor: ConsultorData;
  venda: VendaData;
  timestamp: string;
}

export const getConsultorData = (): ConsultorData | null => {
  const data = localStorage.getItem("consultorData");
  return data ? JSON.parse(data) : null;
};

export const getVendaData = (): VendaData | null => {
  const data = localStorage.getItem("vendaData");
  return data ? JSON.parse(data) : null;
};

export const getAlunoData = (): Partial<AlunoData> | null => {
  const data = localStorage.getItem("alunoData");
  return data ? JSON.parse(data) : null;
};

export const getPendingSyncData = (): PendingSyncData | null => {
  const data = localStorage.getItem("pendingSyncData");
  return data ? JSON.parse(data) : null;
};

export const clearAllData = () => {
  localStorage.removeItem("consultorData");
  localStorage.removeItem("vendaData");
  localStorage.removeItem("alunoData");
  localStorage.removeItem("pendingSyncData");
};

export const hasPendingSync = (): boolean => {
  return localStorage.getItem("pendingSyncData") !== null;
};

// Simula sincronização com servidor
export const syncWithServer = async (): Promise<boolean> => {
  const pendingData = getPendingSyncData();
  
  if (!pendingData) {
    return false;
  }

  // Simula chamada de API
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Dados sincronizados:", pendingData);
      localStorage.removeItem("pendingSyncData");
      resolve(true);
    }, 2000);
  });
};
