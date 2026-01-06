"use client";

import { useState } from "react";
import {
  Image as ImageIcon,
  X,
  MailCheck,
} from "lucide-react";
import Link from "next/link";

export default function RegistrarDenuncia() {
  const [denunciaAnonima, setDenunciaAnonima] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [protocolo, setProtocolo] = useState<string>("");

  const handleToggleDenuncia = (e: React.ChangeEvent<HTMLInputElement>) =>
    setDenunciaAnonima(e.target.checked);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
  };

  const gerarProtocolo = () => {
    return `DN-${Math.floor(100000 + Math.random() * 900000)}`;
  };

  const handleEnviarDenuncia = () => {
    const novoProtocolo = gerarProtocolo();
    setProtocolo(novoProtocolo);
    setShowModal(true);
  };

  return (
    <div className="w-full min-h-screen bg-white flex justify-center relative">
      <div className="w-11/12 flex flex-col pb-20">
        <div className="px-4 py-6 flex flex-col gap-4">
          <h1 className="text-center text-[#0B5FCD] text-3xl sm:text-4xl font-bold py-8">
            Registrar Denúncia
          </h1>

          <div className="w-full p-3 rounded-md border border-[#0B5FCD] flex flex-col gap-4">
            {!denunciaAnonima && (
              <div className="flex flex-col gap-2"> 
                <span className="text-stone-500 text-lg">Nome:</span>
                <input className="bg-[#EFE7E7] text-black rounded-md border border-gray-500 p-2 text-sm placeholder:text-[#a1a0a0]" placeholder="Digite seu nome" /> 
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-[#0B5FCD] text-md font-bold">
                Fazer denúncia anônima?
              </span>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={denunciaAnonima}
                  onChange={handleToggleDenuncia}
                />
                <div
                  className={`w-12 h-6 rounded-full transition ${
                    denunciaAnonima ? "bg-[#0B5FCD]" : "bg-gray-400"
                  }`}
                />
                <div
                  className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    denunciaAnonima ? "translate-x-6" : ""
                  }`}
                />
              </label>
            </div>

            <div className="flex flex-col gap-2"> 
                <span className="text-stone-500 text-lg">Situação:</span> 
                <textarea className="bg-[#EFE7E7] text-black min-h-20 rounded-md border border-gray-500 p-2 text-sm placeholder:text-[#a1a0a0]" placeholder="Descreva a situação" /> 
            </div>

            <div className="flex flex-col gap-2">
                <span className="text-stone-500 text-lg">Localização:</span> 
                <textarea className="bg-[#EFE7E7] text-black min-h-20 rounded-md border border-gray-500 p-2 text-sm placeholder:text-[#a1a0a0]" placeholder="Descreva a localização, se possível, utilizando pontos de referência" />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-stone-500 text-lg">Adicionar foto/vídeo:</span>

              <label
                htmlFor="fileUpload"
                className="min-h-[6rem] bg-[#EFE7E7] rounded-md border border-stone-500
                           flex items-center justify-center cursor-pointer relative"
              >
                {preview ? (
                  <>
                    {file?.type.startsWith("video") ? (
                      <video
                        src={preview}
                        controls
                        className="w-full h-40 object-cover rounded-md"
                      />
                    ) : (
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-40 object-cover rounded-md"
                      />
                    )}
                    <button
                      type="button"
                      onClick={removeFile}
                      className="absolute top-2 right-2 bg-white p-1 rounded-full"
                    >
                      <X size={16} className="text-red-600" />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <ImageIcon size={28} />
                    <span className="text-sm">Clique para adicionar</span>
                  </div>
                )}
              </label>

              <input
                id="fileUpload"
                type="file"
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <div className="flex justify-center pt-4">
              <button
                onClick={handleEnviarDenuncia}
                className="w-full sm:w-10/12 py-2 bg-[#0B5FCD] rounded-lg text-white text-xl"
              >
                Enviar Denúncia
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-11/12 max-w-md rounded-lg p-6 relative text-center">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-zinc-900"
            >
              <X size={22} />
            </button>

            <MailCheck size={48} className="mx-auto text-[#0B5FCD]" />

            <h2 className="text-xl font-bold mt-4 text-black">
              Denúncia enviada com sucesso!
            </h2>

            <p className="mt-2 text-gray-600">
              Seu número de protocolo é:
            </p>

            <p className="mt-1 text-lg font-bold text-black mb-4">
              {protocolo}
            </p>

            <Link
              href="/acompanhar"
              className=" w-full bg-[#0B5FCD] text-white p-2 rounded-md"
            >
              Acompanhar denúncia
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
