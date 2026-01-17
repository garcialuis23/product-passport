import { createClient } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import { QRCodeSVG } from 'qrcode.react'
import Link from 'next/link'

// 1. CAMBIO AQUÍ: Definimos params como una Promise
interface ProductPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  // 2. CAMBIO AQUÍ: Desempaquetamos el ID usando await antes de nada
  const { id } = await params;

  const supabase = createClient()
  
  // 3. CAMBIO AQUÍ: Usamos la variable 'id' limpia en la consulta
  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id) 
    .single()

  // Si hay error o no existe, mostramos página 404
  if (error || !product) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8 flex flex-col items-center">
      {/* Botón volver */}
      <div className="w-full max-w-2xl mb-8">
        <Link href="/" className="text-blue-400 hover:text-blue-300 flex items-center gap-2">
          ← Volver al inventario
        </Link>
      </div>

      {/* Tarjeta de Pasaporte Digital */}
      <div className="bg-white text-slate-900 rounded-2xl overflow-hidden shadow-2xl max-w-2xl w-full flex flex-col md:flex-row">
        
        {/* Columna Izquierda: Imagen (Placeholder) */}
        <div className="bg-slate-100 p-8 flex items-center justify-center md:w-1/3 border-r border-slate-200">
             {/* Usamos el QR como "imagen" principal por ahora */}
             <div className="bg-white p-4 rounded-xl shadow-sm">
                <QRCodeSVG 
                   value={product.digital_id} // El contenido del QR es el ID Digital único
                   size={150}
                   level={"H"} // Nivel de corrección de errores alto
                />
                <p className="text-center text-xs text-slate-400 mt-2 font-mono">SCAN ME</p>
             </div>
        </div>

        {/* Columna Derecha: Datos */}
        <div className="p-8 md:w-2/3">
          <div className="flex justify-between items-start mb-4">
             <div>
                <h1 className="text-2xl font-bold text-slate-800">{product.name}</h1>
                <p className="text-slate-500 text-sm mt-1">Authentic Product</p>
             </div>
             <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-bold">
                VERIFIED
             </span>
          </div>

          <p className="text-slate-600 mb-6 leading-relaxed">
            {product.description}
          </p>

          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Digital Identity</h3>
            <p className="font-mono text-sm text-slate-700 break-all">
                {product.digital_id}
            </p>
          </div>

          <div className="mt-6 flex gap-4 text-sm text-slate-400">
             <p>Created: {new Date(product.created_at).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </main>
  )
}