'use client' // 👈 Importante: Esto convierte la página en interactiva

import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function CreateProduct() {
  const router = useRouter()
  const supabase = createClient()
  
  const [loading, setLoading] = useState(false)

  // Función que maneja el envío del formulario
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    // 1. Capturamos los datos del formulario de forma nativa
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const imageUrl = formData.get('imageUrl') as string

    // 2. Enviamos a Supabase
    // Nota: El 'digital_id' se genera automático en la BBDD, no hace falta enviarlo
    const { error } = await supabase
      .from('products')
      .insert({
        name,
        description,
        image_url: imageUrl || 'https://via.placeholder.com/300', // Imagen por defecto si no ponen nada
      })

    if (error) {
      alert('Error al crear: ' + error.message)
      setLoading(false)
    } else {
      // 3. Éxito: Volvemos a la home y refrescamos los datos
      router.push('/')
      router.refresh()
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8 flex justify-center">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-8">Registrar Nuevo Item</h1>
        
        <form onSubmit={handleSubmit} className="bg-slate-900 p-8 rounded-xl border border-slate-800 space-y-6">
          
          {/* Campo Nombre */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Nombre del Producto</label>
            <input 
              name="name"
              required
              type="text" 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ej: Zapatillas Cyberpunk 2077"
            />
          </div>

          {/* Campo Descripción */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Descripción</label>
            <textarea 
              name="description"
              required
              rows={3}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Detalles técnicos, materiales..."
            />
          </div>

          {/* Campo URL Imagen (Por ahora texto simple) */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">URL de Imagen</label>
            <input 
              name="imageUrl"
              type="url" 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="https://..."
            />
            <p className="text-xs text-slate-500 mt-1">Pega un enlace de imagen de Google por ahora.</p>
          </div>

          {/* Botones */}
          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={() => router.back()}
              className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg text-sm font-medium transition-colors"
            >
              {loading ? 'Guardando...' : 'Crear Producto'}
            </button>
          </div>

        </form>
      </div>
    </main>
  )
}