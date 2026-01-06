
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[#0B5FCD] min-h-screen flex flex-col items-center justify-around">
      <div className="flex flex-col  justify-center items-center">
        <h1 className="text-white text-4xl font-bold">Proteje JF</h1>
        <h2 className="text-white text-lg">Sistema de Denúncias </h2>
      </div>
      <div className="flex flex-col w-10/12 gap-3 text-center">
        <Link href="/login" className="bg-white flex flex-col flex-start text-[#0B5FCD] rounded-xl border border-white p-2.5 font-bold text-xl">Entrar</Link>
        <Link href="/registrar-denuncia" className="text-white flex flex-col flex-start bg-[#0B5FCD] rounded-xl border border-white p-2.5 font-bold text-xl">Registrar uma Denúncia Anônima</Link>
      </div>
    </div>
  );
}
