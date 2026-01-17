import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import StatusBadge from '@/components/StatusBadge'

describe('StatusBadge Component', () => {
  
  // Test 1: Comprobar estado "active"
  it('renderiza el texto correcto para estado active', () => {
    render(<StatusBadge status="active" />)
    
    // Buscamos un elemento que tenga el texto "Activo"
    const badge = screen.getByText('Activo')
    
    // Aserción: Esperamos que esté en el documento
    expect(badge).toBeInTheDocument()
    // Aserción: Esperamos que tenga la clase de color verde
    expect(badge).toHaveClass('bg-green-900')
  })

  // Test 2: Comprobar estado "verified"
  it('renderiza el texto correcto para estado verified', () => {
    render(<StatusBadge status="verified" />)
    
    const badge = screen.getByText('VERIFIED')
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveClass('text-blue-800')
  })
})