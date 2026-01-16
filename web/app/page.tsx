export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-900 text-white">
      <h1 className="text-4xl font-bold mb-4">
        Product<span className="text-blue-500">Passport</span>
      </h1>
      <p className="text-xl text-gray-400">
        Digital Identity Platform
      </p>
      
      <div className="mt-8 p-4 border border-gray-700 rounded-lg">
        <p>Estado del sistema: <span className="text-green-400 font-mono">Conectado</span></p>
      </div>
    </main>
  )
}