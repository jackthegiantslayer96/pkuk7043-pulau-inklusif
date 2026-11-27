import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { TOPICS } from '../content/topics.js'
import { useAppStore } from '../store.js'

function NoteView({ content }) {
  return (
    <div className="note-md text-sm leading-relaxed text-[#dceef1]">
      <ReactMarkdown remarkPlugins={[remarkGfm]}
        components={{
          h1: ({children}) => <h1 className="text-xl font-bold text-[#edf7f8] mt-2 mb-3">{children}</h1>,
          h2: ({children}) => <h2 className="text-base font-semibold text-[#7ce7c4] mt-5 mb-2">{children}</h2>,
          h3: ({children}) => <h3 className="text-sm font-semibold text-[#ffd166] mt-4 mb-1.5">{children}</h3>,
          h4: ({children}) => <h4 className="text-sm font-semibold text-[#8ec5ff] mt-3 mb-1">{children}</h4>,
          p: ({children}) => <p className="mb-2 text-[#dceef1]">{children}</p>,
          ul: ({children}) => <ul className="mb-2 ml-4 list-disc space-y-1">{children}</ul>,
          ol: ({children}) => <ol className="mb-2 ml-4 list-decimal space-y-1">{children}</ol>,
          li: ({children}) => <li className="text-[#dceef1]">{children}</li>,
          strong: ({children}) => <strong className="text-[#edf7f8] font-semibold">{children}</strong>,
          hr: () => <hr className="my-4 border-white/10" />,
          table: ({children}) => <div className="overflow-x-auto mb-3"><table className="w-full text-xs border-collapse">{children}</table></div>,
          th: ({children}) => <th className="border border-white/15 bg-white/5 px-2 py-1 text-left text-[#7ce7c4]">{children}</th>,
          td: ({children}) => <td className="border border-white/10 px-2 py-1 align-top">{children}</td>,
          blockquote: ({children}) => <blockquote className="border-l-2 border-[#7ce7c4]/50 pl-3 my-2 text-[#b8d4da] italic">{children}</blockquote>,
          code: ({children}) => <code className="bg-white/10 px-1 py-0.5 rounded text-[#ffd166] text-xs">{children}</code>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

export default function Overlay({ webglOk }) {
  const view = useAppStore((s) => s.view)
  const selectedTopicId = useAppStore((s) => s.selectedTopicId)
  const selectTopic = useAppStore((s) => s.selectTopic)
  const backToIsland = useAppStore((s) => s.backToIsland)
  const panelOpen = useAppStore((s) => s.panelOpen)
  const togglePanel = useAppStore((s) => s.togglePanel)
  const selected = TOPICS.find((t) => t.id === selectedTopicId) ?? TOPICS[0]
  const [tab, setTab] = useState('ringkas') // ringkas | penuh

  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="pointer-events-auto absolute left-4 top-4 right-4 md:right-auto md:w-[360px] glass rounded-2xl p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs tracking-[0.25em] text-[#7ce7c4]">PKUK7043 · PENDIDIKAN INKLUSIF</div>
            <h1 className="mt-1 text-2xl font-bold leading-tight">Pulau Inklusif 3D</h1>
            <p className="mt-1 text-sm text-[#9fc0c8]">Gabungan vibe C (pulau ilmu) + A (bilik darjah 3D). Klik nod untuk masuk topik.</p>
          </div>
          <button onClick={togglePanel} className="rounded-lg border border-white/15 px-2 py-1 text-xs text-[#d7ecef] hover:bg-white/5">
            {panelOpen ? 'Tutup' : 'Panel'}
          </button>
        </div>
        <div className="mt-3 flex gap-2">
          <button onClick={backToIsland} className={`rounded-full px-3 py-1.5 text-xs border ${view==='island'?'bg-[#7ce7c4] text-[#072018] border-[#7ce7c4]':'border-white/15 text-[#d7ecef] hover:bg-white/5'}`}>Pulau</button>
          <button onClick={() => selectTopic(selected.id)} className={`rounded-full px-3 py-1.5 text-xs border ${view==='classroom'?'bg-[#ffd166] text-[#2e2200] border-[#ffd166]':'border-white/15 text-[#d7ecef] hover:bg-white/5'}`}>Bilik Darjah</button>
          <span className="ml-auto text-xs text-[#9fc0c8] self-center">{webglOk ? '3D aktif' : 'Mod 2D'}</span>
        </div>
      </div>

      <AnimatePresence>
        {panelOpen && (
          <motion.aside initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="pointer-events-auto absolute top-4 right-4 bottom-4 w-[min(460px,calc(100%-2rem))] glass rounded-2xl p-4 flex flex-col">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ background: selected.color }} />
              <div className="text-xs text-[#9fc0c8]">Topik {selected.id} / 10</div>
              <div className="ml-auto flex gap-1">
                <button onClick={() => setTab('ringkas')} className={`px-2.5 py-1 text-xs rounded-md border ${tab==='ringkas'?'bg-[#7ce7c4]/15 border-[#7ce7c4]/40 text-[#7ce7c4]':'border-white/10 text-[#9fc0c8] hover:bg-white/5'}`}>Ringkas</button>
                <button onClick={() => setTab('penuh')} className={`px-2.5 py-1 text-xs rounded-md border ${tab==='penuh'?'bg-[#ffd166]/15 border-[#ffd166]/40 text-[#ffd166]':'border-white/10 text-[#9fc0c8] hover:bg-white/5'}`}>Nota Penuh</button>
              </div>
            </div>
            <h2 className="mt-1 text-xl font-bold leading-snug">{selected.title}</h2>
            <p className="mt-1 text-sm text-[#cfe3e7]">{selected.short}</p>

            <div className="mt-4 overflow-auto pr-1 scroll-soft space-y-4">
              {tab === 'ringkas' ? (
                <>
                  <section>
                    <div className="text-xs font-semibold tracking-wide text-[#7ce7c4]">SUBTOPIK</div>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#dceef1]">
                      {selected.subtopics.map((s, i) => <li key={i} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#ffd166] shrink-0"></span><span>{s}</span></li>)}
                    </ul>
                  </section>
                  <section className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="text-xs font-semibold tracking-wide text-[#ffd166]">CONTOH BETUL</div>
                    <p className="mt-2 text-sm text-[#dceef1] leading-relaxed">{selected.example}</p>
                  </section>
                  <section>
                    <div className="text-xs font-semibold tracking-wide text-[#8ec5ff]">HOTSPOT BILIK DARJAH</div>
                    <div className="mt-2 space-y-2">
                      {selected.hotspots.map((h) => (
                        <div key={h.id} className="rounded-lg border border-white/10 p-2.5">
                          <div className="text-sm font-medium text-[#edf7f8]">{h.label}</div>
                          <div className="text-xs text-[#9fc0c8] mt-1 leading-relaxed">{h.text}</div>
                        </div>
                      ))}
                    </div>
                  </section>
                  <button onClick={() => setTab('penuh')} className="w-full rounded-lg border border-[#7ce7c4]/30 bg-[#7ce7c4]/10 px-3 py-2 text-sm text-[#7ce7c4] hover:bg-[#7ce7c4]/15">
                    Buka Nota Penuh (terperinci + contoh)
                  </button>
                </>
              ) : (
                <NoteView content={selected.content} />
              )}

              <section>
                <div className="text-xs font-semibold tracking-wide text-[#9fc0c8]">SEMUA TOPIK</div>
                <div className="mt-2 grid grid-cols-1 gap-1.5">
                  {TOPICS.map((t) => (
                    <button key={t.id} onClick={() => { selectTopic(t.id); setTab('ringkas') }}
                      className={`text-left rounded-lg px-3 py-2 text-sm border transition ${t.id===selected.id?'border-[#7ce7c4]/50 bg-[#7ce7c4]/10 text-[#edf7f8]':'border-white/8 hover:bg-white/5 text-[#cfe3e7]'}`}>
                      <span className="text-[#9fc0c8] mr-2">{t.id}.</span>{t.title}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <div className="pointer-events-auto absolute left-4 bottom-4 glass rounded-xl px-3 py-2 text-xs text-[#9fc0c8] max-w-[min(420px,calc(100%-2rem))]">
        <span className="text-[#7ce7c4] font-semibold">Aksesibiliti:</span> kandungan boleh dibaca dalam panel; 3D bukan satu-satunya cara akses. Hormat <code>prefers-reduced-motion</code>.
      </div>
    </div>
  )
}
