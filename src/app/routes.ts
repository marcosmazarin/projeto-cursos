import { createBrowserRouter } from "react-router";
import { ConsultorForm } from "./pages/ConsultorForm";
import { ConfiguracaoVenda } from "./pages/ConfiguracaoVenda";
import { ConnectivityCheck } from "./pages/ConnectivityCheck";
import { OnlineFlow } from "./pages/OnlineFlow";
import { OfflineWelcome } from "./pages/offline/OfflineWelcome";
import { DadosPessoaisBasico } from "./pages/offline/DadosPessoaisBasico";
import { DocumentosDadosPessoais } from "./pages/offline/DocumentosDadosPessoais";
import { Endereco } from "./pages/offline/Endereco";
import { EnvioDocumentos } from "./pages/offline/EnvioDocumentos";
import { Conclusao } from "./pages/offline/Conclusao";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: ConsultorForm,
  },
  {
    path: "/configuracao-venda",
    Component: ConfiguracaoVenda,
  },
  {
    path: "/connectivity-check",
    Component: ConnectivityCheck,
  },
  {
    path: "/online-flow",
    Component: OnlineFlow,
  },
  {
    path: "/offline/welcome",
    Component: OfflineWelcome,
  },
  {
    path: "/offline/dados-basicos",
    Component: DadosPessoaisBasico,
  },
  {
    path: "/offline/documentos",
    Component: DocumentosDadosPessoais,
  },
  {
    path: "/offline/endereco",
    Component: Endereco,
  },
  {
    path: "/offline/envio-documentos",
    Component: EnvioDocumentos,
  },
  {
    path: "/offline/conclusao",
    Component: Conclusao,
  },
]);