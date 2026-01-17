import { createClient } from '@/lib/supabase'
import Link from 'next/link'

export default async function Home() {
  // 1. Iniciamos el cliente
  const supabase = createClient()

  // 2. Pedimos los productos a la base de datos
  // Fíjate que si escribes mal 'products', TypeScript te avisará.
  const { data: products, error } = await supabase
    .from('products')
    .select('*')

  if (error) {
    console.error('Error cargando productos:', error)
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      {/* Contenedor principal para limitar el ancho y centrar todo el bloque en pantalla grande */}
      <div className="max-w-6xl mx-auto">

        {/* Título Principal de la Marca (Centrado arriba) */}
        <h1 className="text-4xl font-bold text-center mb-12">
          Product<span className="text-blue-500">Passport</span>
        </h1>

        {/* --- AQUÍ VA TU CÓDIGO NUEVO --- */}
        {/* Usamos flex y justify-between para separar Título (izq) y Botón (der) */}
        <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-200">
            Inventario en tiempo real
          </h2>
          <Link
            href="/products/create"
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            {/* Icono plus opcional */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Nuevo Producto
          </Link>
        </div>
        {/* ------------------------------- */}

        {/* Grid de Productos (El código que ya tenías) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products?.map((product) => (
            <Link href={`/products/${product.id}`} key={product.id} className="block group">
              {/* ... tu tarjeta de producto ... */}
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 group-hover:border-blue-500 transition-all h-full flex flex-col justify-between">
                {/* Contenido de la tarjeta */}
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-mono">ID: {product.digital_id?.slice(0, 8)}...</span>
                  <span className="bg-green-900 text-green-300 text-xs px-2 py-1 rounded-full">Activo</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  )
}