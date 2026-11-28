import { Canvas } from '@react-three/fiber'
import { Suspense, lazy, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Overlay from './components/Overlay.jsx'
import AccessibleContent from './components/AccessibleContent.jsx'
import { useAppStore } from './store.js'

const Scene = lazy(() => import('./components/Scene.jsx'))

function Loader() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[#07131c] text-[#edf7f8]">
      <div className="glass rounded-2xl px-6 py-5 text-center" role="status" aria-live="polite">
        <div className="text-lg font-semibold">Memuat Pulau Inklusif...</div>
        <div className="mt-2 text-sm text-[#9fc0c8]">Sediakan pengalaman 3D PKUK7043</div>
      </div>
    </div>
  )
}

export default function App() {
  const view = useAppStore((s) => s.view)
  const reducedMotion = useAppStore((s) => s.reducedMotion)
  const setReducedMotion = useAppStore((s) => s.setReducedMotion)
  const contentMode = useAppStore((s) => s.contentMode)
  const setContentMode = useAppStore((s) => s.setContentMode)
  const [webglOk, setWebglOk] = useState(true)

  useEffect(() => {
    try {
      const c = document.createElement('canvas')
      const ok = !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
      setWebglOk(ok)
      if (!ok) setContentMode('2d')
    } catch {
      setWebglOk(false)
      setContentMode('2d')
    }
  }, [setContentMode])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fn = (e) => {
      setReducedMotion(e.matches)
      if (e.matches) setContentMode('2d')
    }
    setReducedMotion(mq.matches)
    mq.addEventListener?.('change', fn)
    return () => mq.removeEventListener?.('change', fn)
  }, [setReducedMotion, setContentMode])

  if (contentMode === '2d') {
    return <AccessibleContent onOpen3D={() => setContentMode('3d')} canUse3D={webglOk} />
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      <main id="main-content" className="relative h-full w-full">
        {webglOk ? (
          <Suspense fallback={<Loader />}>
            <Canvas
              shadows
              dpr={[1, 1.8]}
              camera={{ position: [0, 7, 12], fov: 45 }}
              gl={{ antialias: true, alpha: false }}
            >
              <color attach="background" args={['#07131c']} />
              <Suspense fallback={null}>
                <Scene />
              </Suspense>
            </Canvas>
          </Suspense>
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6">
            <div className="glass max-w-xl rounded-2xl p-6">
              <h1 className="text-2xl font-bold">Pulau Inklusif PKUK7043</h1>
              <p className="mt-3 text-[#9fc0c8]">WebGL tidak tersedia. Guna mod bacaan aksesibel.</p>
              <button onClick={() => setContentMode('2d')} className="mt-4 min-h-[44px] px-4 py-2 rounded-lg bg-[var(--accent)] text-[#062218] font-bold">Buka Mod Bacaan</button>
            </div>
          </div>
        )}
      </main>
      <Overlay webglOk={webglOk} onOpen2D={() => setContentMode('2d')} />
      <AnimatePresence>
        {!reducedMotion && view === 'island' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-2 text-xs text-[#9fc0c8]">
            Seret untuk orbit · Skrol untuk zoom · Klik nod topik
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
