import Link from "next/link";

export default function Login() {
  return (
    <div className="bg-[#0B5FCD] min-h-screen flex flex-col items-center justify-evenly">
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-white text-4xl font-bold">Proteje JF</h1>
        <h2 className="text-white text-lg">Sistema de Denúncias </h2>
      </div>
      <div className="flex flex-col items-center justify-around bg-white w-10/12 rounded-xl px-2 py-14 gap-12">
        <h2 className="text-[#0B5FCD] text-2xl font-bold">EFETUAR LOGIN</h2>
        <div className="flex flex-col w-11/12 gap-3">
            <input className="bg-[#EFE7E7] flex flex-col flex-start text-black rounded-xl border border-white p-1 font-normal text-xl placeholder:text-lg placeholder:text-[#a1a0a0] placeholder:pl-1" placeholder="Matrícula"/>
            <input className="bg-[#EFE7E7] flex flex-col flex-start text-black rounded-xl border border-white p-1 font-normal text-xl placeholder:text-lg placeholder:text-[#a1a0a0] placeholder:pl-1" placeholder="Senha"/>
            <button className="text-white flex flex-col flex-start bg-[#0B5FCD] rounded-xl border border-white p-2.5 font-bold text-xl">Entrar</button>
        </div>
        <Link href="/" className="text-[#0b499c] bg-white font-semibold text-sm underline">Deseja fazer denúncia anônima?</Link>
      </div>
    </div>
  );
}
