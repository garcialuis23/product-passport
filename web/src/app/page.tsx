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
    <main className="flex min-h-screen flex-col items-center p-24 bg-slate-900 text-white">
      <h1 className="text-4xl font-bold mb-8">
        Product<span className="text-blue-500">Passport</span>
      </h1>

      <div className="w-full max-w-4xl">
        <h2 className="text-2xl font-semibold mb-4 text-gray-200">Inventario en tiempo real</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products?.map((product) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="block group"
            >
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 group-hover:border-blue-500 transition-all h-full flex flex-col justify-between">

                {/* Contenido principal */}
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {product.description}
                  </p>
                </div>

                {/* Footer de la tarjeta */}
                <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center">
                  <span className="text-xs text-slate-500 font-mono">
                    ID: {product.digital_id ? product.digital_id.slice(0, 8) : 'N/A'}...
                  </span>
                  <span className="bg-green-900 text-green-300 text-xs px-2 py-1 rounded-full">
                    Activo
                  </span>
                </div>

              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}