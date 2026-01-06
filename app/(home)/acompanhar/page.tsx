'use client';

import React, { useState } from 'react';

export default function ConsultaStatus() {
  const [protocolo, setProtocolo] = useState('');
  const [status, setStatus] = useState<null | string>(null);

  const buscarStatus = () => {
    setStatus("Em Análise - Sua denúncia foi recebida e um agente está verificando as informações.");
  };

  return (
    <div className="w-full min-h-screen bg-white flex justify-center">
        <div className="w-10/12 p-6 bg-white shadow-lg rounded-2xl border border-blue-100 mt-10 flex flex-col  ">
            <h2 className="text-2xl font-bold text-blue-900 mb-4 text-center">Acompanhar minha Denúncia</h2>
            <p className="text-sm text-gray-600 mb-6 text-center">
                Insira o número gerado no momento do seu registro para verificar o andamento. 
            </p>
            
            <div className="space-y-4">
                <input
                type="text"
                placeholder="Ex: #12345ABC"
                className="w-full p-3 border-2 border-gray-200 placeholder:text-zinc-400 text-black rounded-lg focus:border-blue-500 outline-none transition-all"
                onChange={(e) => setProtocolo(e.target.value)}
                />
                <button 
                onClick={buscarStatus}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition shadow-md"
                >
                Consultar Status
                </button>
            </div>

            {status && (
                <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg animate-fade-in">
                <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">Status Atual:</span>
                <p className="text-blue-900 mt-1 font-medium">{status}</p>
                </div>
            )}
        </div>
    </div>
  );
}