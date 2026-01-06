"use client";

import { useState } from "react";
import { Search, CheckCircle, AlertCircle, Clock, MapPin, User, FileText } from "lucide-react";

interface Denuncia {
  id: string;
  protocolo: string;
  tipo: string;
  status: "pendente" | "em_analise" | "resolvido";
  localizacao: string;
  data: string;
  descricao: string;
  anonima: boolean;
  nomeReportante?: string;
}

export default function TratarCaso() {
  const [busca, setBusca] = useState("");
  const [denunciaSelecionada, setDenunciaSelecionada] = useState<Denuncia | null>(null);
  const [observacoes, setObservacoes] = useState("");
  const [orgaoSelecionado, setOrgaoSelecionado] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Dados mockados para exemplo
  const denuncias: Denuncia[] = [
    {
      id: "1",
      protocolo: "DN-123456",
      tipo: "Mendicância",
      status: "pendente",
      localizacao: "Av. Rio Branco, próximo ao Banco",
      data: "05/01/2026",
      descricao: "Pessoa em situação de vulnerabilidade pedindo ajuda na porta do estabelecimento",
      anonima: false,
      nomeReportante: "Maria Silva"
    },
    {
      id: "2",
      protocolo: "DN-789012",
      tipo: "Mendicância",
      status: "em_analise",
      localizacao: "Praça Central, próximo à fonte",
      data: "04/01/2026",
      descricao: "Grupo de pessoas em situação de rua necessitando de assistência",
      anonima: true
    },
    {
      id: "3",
      protocolo: "DN-345678",
      tipo: "Situação de Risco",
      status: "pendente",
      localizacao: "Rua XV de Novembro, nº 200",
      data: "05/01/2026",
      descricao: "Criança em possível situação de vulnerabilidade",
      anonima: false,
      nomeReportante: "João Santos"
    }
  ];

  const denunciasFiltradas = denuncias.filter(
    (d) =>
      d.protocolo.toLowerCase().includes(busca.toLowerCase()) ||
      d.localizacao.toLowerCase().includes(busca.toLowerCase())
  );

  const handleSelecionarDenuncia = (denuncia: Denuncia) => {
    setDenunciaSelecionada(denuncia);
    setObservacoes("");
    setOrgaoSelecionado("");
  };

  const handleAtualizarStatus = (novoStatus: "em_analise" | "resolvido") => {
    if (denunciaSelecionada) {
      // Aqui você faria a atualização no backend
      console.log(`Atualizando ${denunciaSelecionada.protocolo} para ${novoStatus}`);
      console.log(`Observações: ${observacoes}`);
      console.log(`Órgão responsável: ${orgaoSelecionado}`);
      setShowModal(true);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pendente":
        return "bg-yellow-100 text-yellow-800";
      case "em_analise":
        return "bg-blue-100 text-blue-800";
      case "resolvido":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pendente":
        return <AlertCircle className="w-4 h-4" />;
      case "em_analise":
        return <Clock className="w-4 h-4" />;
      case "resolvido":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusTexto = (status: string) => {
    switch (status) {
      case "pendente":
        return "Pendente";
      case "em_analise":
        return "Em Análise";
      case "resolvido":
        return "Resolvido";
      default:
        return status;
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6 mb-8">
        <h1 className="text-3xl font-bold text-[#0B5FCD] mb-6">
          Gerenciar Denúncias
        </h1>

        {/* Barra de Busca */}
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por protocolo ou localização..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5FCD] text-black"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lista de Denúncias */}
          <div className="bg-white rounded-lg shadow-md p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Denúncias Recentes
            </h2>
            <div className="space-y-3">
              {denunciasFiltradas.map((denuncia) => (
                <div
                  key={denuncia.id}
                  onClick={() => handleSelecionarDenuncia(denuncia)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                    denunciaSelecionada?.id === denuncia.id
                      ? "border-[#0B5FCD] bg-blue-50"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold text-[#0B5FCD]">
                      {denuncia.protocolo}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${getStatusColor(
                        denuncia.status
                      )}`}
                    >
                      {getStatusIcon(denuncia.status)}
                      {getStatusTexto(denuncia.status)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{denuncia.tipo}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    {denuncia.localizacao}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">{denuncia.data}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Detalhes da Denúncia */}
          <div className="bg-white rounded-lg shadow-md p-6">
            {denunciaSelecionada ? (
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    Detalhes do Caso
                  </h2>
                  <span className="text-[#0B5FCD] font-semibold text-lg">
                    {denunciaSelecionada.protocolo}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <FileText className="w-5 h-5 text-gray-500 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-gray-700">
                        Tipo:
                      </p>
                      <p className="text-gray-600">{denunciaSelecionada.tipo}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-gray-500 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-gray-700">
                        Localização:
                      </p>
                      <p className="text-gray-600">
                        {denunciaSelecionada.localizacao}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <User className="w-5 h-5 text-gray-500 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-gray-700">
                        Denunciante:
                      </p>
                      <p className="text-gray-600">
                        {denunciaSelecionada.anonima
                          ? "Anônimo"
                          : denunciaSelecionada.nomeReportante}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      Descrição:
                    </p>
                    <p className="text-gray-600 bg-gray-50 p-3 rounded-md">
                      {denunciaSelecionada.descricao}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      Status Atual:
                    </p>
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${getStatusColor(
                        denunciaSelecionada.status
                      )}`}
                    >
                      {getStatusIcon(denunciaSelecionada.status)}
                      {getStatusTexto(denunciaSelecionada.status)}
                    </span>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-2">Encaminhar para Órgão Responsável:
                    </label>
                    <select
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5FCD] text-black bg-white"
                      value={orgaoSelecionado}
                      onChange={(e) => setOrgaoSelecionado(e.target.value)}
                    >
                      <option value="">Selecione um órgão...</option>
                      <option value="CRAS">CRAS - Centro de Referência de Assistência Social</option>
                      <option value="CREAS">CREAS - Centro de Referência Especializado de Assistência Social</option>
                      <option value="Conselho Tutelar">Conselho Tutelar</option>
                      <option value="Assistência Social">Secretaria de Assistência Social</option>
                      <option value="Saúde Mental">Centro de Atenção Psicossocial (CAPS)</option>
                      <option value="Guarda Municipal">Guarda Municipal</option>
                      <option value="Defensoria Pública">Defensoria Pública</option>
                      <option value="Ministério Público">Ministério Público</option>
                    </select>
                  </div>

                  

                  <div className="flex gap-3 pt-4">
                    {denunciaSelecionada.status === "pendente" && (
                      <button
                        onClick={() => handleAtualizarStatus("em_analise")}
                        className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                      >
                        Iniciar Análise
                      </button>
                    )}
                    {denunciaSelecionada.status !== "resolvido" && (
                      <button
                        onClick={() => handleAtualizarStatus("resolvido")}
                        className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
                      >
                        Marcar como Resolvido
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <FileText className="w-16 h-16 mb-4" />
                <p className="text-lg">Selecione uma denúncia para ver os detalhes</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-11/12 shadow-xl">
            <div className="flex items-center justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
              Atualização Realizada!
            </h2>
            <p className="text-center text-gray-600 mb-6">
              O status da denúncia foi atualizado com sucesso.
            </p>
            <button
              onClick={() => {
                setShowModal(false);
                setDenunciaSelecionada(null);
              }}
              className="w-full bg-[#0B5FCD] text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}