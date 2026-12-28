import { Suspense } from 'react'
import PortfolioImagesContent from './PortfolioImagesContent'

export default function PortfolioImagesPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center italic">Chargement…</div>}>
      <PortfolioImagesContent />
    </Suspense>
  )
}