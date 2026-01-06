export default function AdminDashboard() {
  return (
    <div className="p-6 bg-white min-h-screen">
      <header className="mb-8">
        <h1 className="text-2xl font-black text-slate-900">Visão Geral do Município</h1>
        <p className="text-slate-500 text-sm">Dados para planejamento de políticas públicas. </p>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <StatCard label="Total Mensal" value="1.240" color="bg-blue-600" />
        <StatCard label="Resolvidos" value="89%" color="bg-green-500" />
      </div>

      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="font-bold text-slate-800 mb-4 px-2">Mapa de Calor (Ocorrências)</h2>
        <div className="relative h-64 bg-slate-200 rounded-2xl overflow-hidden flex items-center justify-center">
          <div className="absolute w-32 h-32 bg-red-500 rounded-full blur-[40px] opacity-60 top-10 left-20"></div>
          <div className="absolute w-20 h-20 bg-orange-400 rounded-full blur-[30px] opacity-50 bottom-10 right-20"></div>
          <p className="text-xs font-bold text-slate-500 z-10 uppercase tracking-widest text-center">Zona Urbana de<br/>Juiz de Fora</p>
        </div>
        <p className="text-[10px] text-slate-400 mt-4 px-2 leading-tight">
          As áreas em vermelho indicam maior concentração de denúncias de mendicância.
        </p>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <div className={`${color} p-5 rounded-3xl text-white shadow-lg`}>
      <p className="text-[10px] font-bold uppercase opacity-80 mb-1">{label}</p>
      <p className="text-2xl font-black">{value}</p>
    </div>
  );
}
