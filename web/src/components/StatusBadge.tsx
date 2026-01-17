import React from 'react'

interface StatusBadgeProps {
  status: 'active' | 'verified' | 'archived'
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    active: 'bg-green-900 text-green-300',
    verified: 'bg-blue-100 text-blue-800',
    archived: 'bg-gray-700 text-gray-400'
  }

  const labels = {
    active: 'Activo',
    verified: 'VERIFIED',
    archived: 'Archivado'
  }

  return (
    <span 
      role="status" // Esto ayuda al test a encontrar el elemento
      className={`${styles[status]} text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wider`}
    >
      {labels[status]}
    </span>
  )
}