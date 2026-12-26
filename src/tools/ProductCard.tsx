import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './product-card.css'

export function ProductCard({
  name,
  status,
  preview,
  children,
  source,
}: {
  name: string
  status: string
  preview: ReactNode
  children: ReactNode
  source?: string
}) {
  return (
    <div className="product-card">
      <div className="product-heading">
        <h3>{name}</h3>
        <span>{status}</span>
      </div>
      {preview}
      {children}
      {source && (
        <a href={source} target="_blank" rel="noreferrer">
          Manufacturer dimensions <ArrowUpRight />
        </a>
      )}
    </div>
  )
}
