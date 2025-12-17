import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Select } from "../components/Select";
import { Card } from "../components/Card";
import { User } from "lucide-react";

interface FormData {
  nomeConsultor: string;
  certificadora: string;
  curso: string;
  regional: string;
  polo: string;
}

interface SelectOption {
  value: string;
  label: string;
  isFavorite?: boolean;
}

interface Certificadora {
  CertificadoraID: number;
  Sigla: string;
  Descricao: string;
  ordem: number;
  IntegraEAD: boolean;
}

interface RespostaCertificadoras {
  success: boolean;
  message: string;
  data: Certificadora[];
}

interface Curso {
  CursoID: number;
  Descricao: string;
}

interface RespostaCursos {
  success: boolean;
  message: string;
  data: Curso[];
}

interface Polo {
  ClienteID: number;
  Endereco: string;
}

interface RespostaPolos {
  success: boolean;
  message: string;
  data: Polo[];
}

export function ConsultorForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    nomeConsultor: "",
    certificadora: "",
    curso: "",
    regional: "",
    polo: "",
  });

  const [favorites, setFavorites] = useState<Record<string, string[]>>({
    certificadoras: [],
    cursos: [],
    regionais: [],
    polos: [],
  });

  const [certificadoras, setCertificadoras] = useState<SelectOption[]>([]);
  const [cursos, setCursos] = useState<SelectOption[]>([]);
  const [polos, setPolos] = useState<SelectOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingCursos, setLoadingCursos] = useState(false);
  const [loadingPolos, setLoadingPolos] = useState(false);

  useEffect(() => {
    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    const fetchCertificadoras = async () => {
      setLoading(true);
      try {
        //const response = await fetch("http://localhost:5000/api/v1/mvp/certificadoras");
        const response = await fetch("https://api-academica-v2.iesde-dev.com.br/api/v1/mvp/certificadoras");
        //const response = await fetch("https://api-academica-v2.iesde-dev.com.br/api/v1/MVP/certificadoras");

        if (!response.ok) {
          throw new Error("Erro ao buscar certificadoras");
        }
        const data: RespostaCertificadoras = await response.json();
        
        const options: SelectOption[] = data.data.map((cert) => ({
          value: cert.CertificadoraID.toString(),
          label: cert.Descricao,
          isFavorite: favorites.certificadoras.includes(cert.CertificadoraID.toString()),
        }));
        setCertificadoras(options);
      } catch (error) {
        console.error("Erro ao carregar certificadoras:", error);
        // Em caso de erro, mantém um array vazio
        setCertificadoras([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificadoras();
  }, [favorites.certificadoras]);

  useEffect(() => {
    const fetchCursos = async () => {
      if (!formData.certificadora) {
        setCursos([]);
        return;
      }

      setLoadingCursos(true);
      try {
        //const response = await fetch(`http://localhost:5000/api/v1/mvp/cursos/${formData.certificadora}`);
        const response = await fetch(`https://api-academica-v2.iesde-dev.com.br/api/v1/mvp/cursos/${formData.certificadora}`);
        
        if (!response.ok) {
          throw new Error("Erro ao buscar cursos");
        }
        const data: RespostaCursos = await response.json();
        
        const options: SelectOption[] = data.data.map((curso) => ({
          value: curso.CursoID.toString(),
          label: curso.Descricao,
          isFavorite: favorites.cursos.includes(curso.CursoID.toString()),
        }));
        setCursos(options);
        // Limpa o curso selecionado quando a certificadora muda
        setFormData(prev => ({ ...prev, curso: "" }));
      } catch (error) {
        console.error("Erro ao carregar cursos:", error);
        setCursos([]);
      } finally {
        setLoadingCursos(false);
      }
    };

    fetchCursos();
  }, [formData.certificadora, favorites.cursos]);

  useEffect(() => {
    const fetchPolos = async () => {
      if (!formData.curso) {
        setPolos([]);
        return;
      }

      setLoadingPolos(true);
      try {
        //let url = `http://localhost:5000/api/v1/mvp/polos/${formData.curso}`;
        let url = `https://api-academica-v2.iesde-dev.com.br/api/v1/mvp/polos/${formData.curso}`;
        
        // Adiciona a regional como query parameter se estiver preenchida
        if (formData.regional) {
          url += `?estado=${formData.regional}`;
        }
        
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error("Erro ao buscar polos");
        }
        const data: RespostaPolos = await response.json();
        
        console.log(data);

        const options: SelectOption[] = data.data.map((polo) => ({
          value: polo.ClienteID.toString(),
          label: polo.Endereco,
          isFavorite: favorites.polos.includes(polo.ClienteID.toString()),
        }));
        setPolos(options);
        // Limpa o polo selecionado quando o curso muda
        setFormData(prev => ({ ...prev, polo: "" }));
      } catch (error) {
        console.error("Erro ao carregar polos:", error);
        setPolos([]);
      } finally {
        setLoadingPolos(false);
      }
    };

    fetchPolos();
  }, [formData.curso, formData.regional, favorites.polos]);

  const regionais: SelectOption[] = [
    { value: "AC", label: "AC", isFavorite: favorites.regionais.includes("AC") },
    { value: "AL", label: "AL", isFavorite: favorites.regionais.includes("AL") },
    { value: "AP", label: "AP", isFavorite: favorites.regionais.includes("AP") },
    { value: "AM", label: "AM", isFavorite: favorites.regionais.includes("AM") },
    { value: "BA", label: "BA", isFavorite: favorites.regionais.includes("BA") },
    { value: "CE", label: "CE", isFavorite: favorites.regionais.includes("CE") },
    { value: "DF", label: "DF", isFavorite: favorites.regionais.includes("DF") },
    { value: "ES", label: "ES", isFavorite: favorites.regionais.includes("ES") },
    { value: "GO", label: "GO", isFavorite: favorites.regionais.includes("GO") },
    { value: "MA", label: "MA", isFavorite: favorites.regionais.includes("MA") },
    { value: "MT", label: "MT", isFavorite: favorites.regionais.includes("MT") },
    { value: "MS", label: "MS", isFavorite: favorites.regionais.includes("MS") },
    { value: "MG", label: "MG", isFavorite: favorites.regionais.includes("MG") },
    { value: "PA", label: "PA", isFavorite: favorites.regionais.includes("PA") },
    { value: "PB", label: "PB", isFavorite: favorites.regionais.includes("PB") },
    { value: "PR", label: "PR", isFavorite: favorites.regionais.includes("PR") },
    { value: "PE", label: "PE", isFavorite: favorites.regionais.includes("PE") },
    { value: "PI", label: "PI", isFavorite: favorites.regionais.includes("PI") },
    { value: "RJ", label: "RJ", isFavorite: favorites.regionais.includes("RJ") },
    { value: "RN", label: "RN", isFavorite: favorites.regionais.includes("RN") },
    { value: "RS", label: "RS", isFavorite: favorites.regionais.includes("RS") },
    { value: "RO", label: "RO", isFavorite: favorites.regionais.includes("RO") },
    { value: "RR", label: "RR", isFavorite: favorites.regionais.includes("RR") },
    { value: "SC", label: "SC", isFavorite: favorites.regionais.includes("SC") },
    { value: "SP", label: "SP", isFavorite: favorites.regionais.includes("SP") },
    { value: "SE", label: "SE", isFavorite: favorites.regionais.includes("SE") },
    { value: "TO", label: "TO", isFavorite: favorites.regionais.includes("TO") },
  ];

  const toggleFavorite = (type: "certificadoras" | "cursos" | "regionais" | "polos", value: string) => {
    const newFavorites = { ...favorites };
    if (newFavorites[type].includes(value)) {
      newFavorites[type] = newFavorites[type].filter((v) => v !== value);
    } else {
      newFavorites[type] = [...newFavorites[type], value];
    }
    setFavorites(newFavorites);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
  };

  const isFormValid = () => {
    return (
      formData.nomeConsultor.trim() !== "" &&
      formData.certificadora !== "" &&
      formData.curso !== "" &&
      formData.regional !== "" &&
      formData.polo !== ""
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      localStorage.setItem("consultorData", JSON.stringify(formData));
      navigate("/configuracao-venda");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <User className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-foreground mb-2">Identificação do Consultor</h1>
          <p className="text-foreground opacity-70">Preencha seus dados para iniciar o cadastro</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nome do Consultor"
              placeholder="Digite seu nome completo"
              value={formData.nomeConsultor}
              onChange={(e) =>
                setFormData({ ...formData, nomeConsultor: e.target.value })
              }
              required
            />

            <Select
              label="Certificadora"
              options={certificadoras}
              value={formData.certificadora}
              onChange={(value) => setFormData({ ...formData, certificadora: value })}
              placeholder={loading ? "Carregando..." : "Selecione a certificadora"}
              onToggleFavorite={(value) => toggleFavorite("certificadoras", value)}
              disabled={loading}
            />

            <Select
              label="Curso"
              options={cursos}
              value={formData.curso}
              onChange={(value) => setFormData({ ...formData, curso: value })}
              placeholder={loadingCursos ? "Carregando..." : !formData.certificadora ? "Selecione uma certificadora primeiro" : "Selecione o curso"}
              onToggleFavorite={(value) => toggleFavorite("cursos", value)}
              disabled={!formData.certificadora || loadingCursos}
            />

            <Select
              label="Regional"
              options={regionais}
              value={formData.regional}
              onChange={(value) => setFormData({ ...formData, regional: value })}
              placeholder="Selecione a regional"
              onToggleFavorite={(value) => toggleFavorite("regionais", value)}
            />

            <Select
              label="Polo"
              options={polos}
              value={formData.polo}
              onChange={(value) => setFormData({ ...formData, polo: value })}
              placeholder={loadingPolos ? "Carregando..." : !formData.curso ? "Selecione um curso primeiro" : "Selecione o polo"}
              onToggleFavorite={(value) => toggleFavorite("polos", value)}
              disabled={!formData.curso || loadingPolos}
            />

            <Button type="submit" disabled={!isFormValid()} className="w-full">
              Continuar
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}