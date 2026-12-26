// app/test-loading/page.tsx
import { Suspense } from 'react'
import Loading from '@/app/loading'

async function SlowContent() {
  await new Promise((r) => setTimeout(r, 5000))
  return <div>Contenu chargé</div>
}

export default function TestLoadingPage() {
  return (
    <Suspense fallback={<Loading />}>
      <SlowContent />
    </Suspense>
  )
}