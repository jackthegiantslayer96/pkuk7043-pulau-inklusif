import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { TOPICS } from '../content/topics.js'
import { useAppStore } from '../store.js'

function NoteView({ content }) {
  return (
    <div className="note-md text-[15px] leading-relaxed text-[var(--text)]">
      <ReactMarkdown remarkPlugins={[remarkGfm]}
        components={{
          h1: ({children}) => <h1 className="text-2xl font-bold text-[var(--text)] mt-2 mb-3">{children}</h1>,
          h2: ({children}) => <h2 className="text-lg font-bold text-[var(--accent)] mt-6 mb-2">{children}</h2>,
          h3: ({children}) => <h3 className="text-base font-bold text-[var(--accent2)] mt-4 mb-2">{children}</h3>,
          h4: ({children}) => <h4 className="text-[15px] font-bold text-[#8ec5ff] mt-3 mb-1">{children}</h4>,
          p: ({children}) => <p className="mb-3 text-[var(--text)]">{children}</p>,
          ul: ({children}) => <ul className="mb-3 ml-5 list-disc space-y-1.5">{children}</ul>,
          ol: ({children}) => <ol className="mb-3 ml-5 list-decimal space-y-1.5">{children}</ol>,
          li: ({children}) => <li className="text-[var(--text)]">{children}</li>,
          strong: ({children}) => <strong className="text-[var(--text)] font-bold">{children}</strong>,
          hr: () => <hr className="my-5 border-white/15" />,
          table: ({children}) => <div className="overflow-x-auto mb-4"><table className="w-full text-sm border-collapse">{children}</table></div>,
          th: ({children}) => <th className="border border-white/20 bg-white/5 px-3 py-2 text-left text-[var(--accent)] font-bold">{children}</th>,
          td: ({children}) => <td className="border border-white/15 px-3 py-2 align-top">{children}</td>,
          blockquote: ({children}) => <blockquote className="border-l-4 border-[var(--accent)]/60 pl-4 my-3 text-[var(--muted)]">{children}</blockquote>,
          code: ({children}) => <code className="bg-white/10 px-1.5 py-0.5 rounded text-[var(--accent2)] text-sm">{children}</code>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

export default function Overlay({ webglOk, onOpen2D }) {
  const view = useAppStore((s) => s.view)
  const selectedTopicId = useAppStore((s) => s.selectedTopicId)
  const selectTopic = useAppStore((s) => s.selectTopic)
  const backToIsland = useAppStore((s) => s.backToIsland)
  const panelOpen = useAppStore((s) => s.panelOpen)
  const togglePanel = useAppStore((s) => s.togglePanel)
  const selected = TOPICS.find((t) => t.id === selectedTopicId) ?? TOPICS[0]
  const [tab, setTab] = useState('ringkas') // ringkas | penuh

  const navBtn = "min-h-[44px] rounded-full px-4 py-2 text-sm font-bold border transition-colors focus-visible:outline focus-visible:outline-3 focus-visible:outline-[var(--focus)]"
  const tabBtn = "min-h-[44px] px-4 py-2 text-sm font-bold rounded-lg border transition-colors"

  return (
    <div className="pointer-events-none absolute inset-0">
      <a className="skip-link pointer-events-auto" href="#panel-kandungan">Langkau ke panel kandungan</a>

      <header className="pointer-events-auto absolute left-4 top-4 right-4 md:right-auto md:w-[380px] glass rounded-2xl p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.2em] text-[var(--accent)] font-bold">PKUK7043 · PENDIDIKAN INKLUSIF</p>
            <h1 className="mt-1 text-2xl font-bold leading-tight text-[var(--text)]">Pulau Inklusif 3D</h1>
            <p className="mt-2 text-[15px] text-[var(--muted)] leading-relaxed">Teroka 10 topik PKUK7043 dalam dunia 3D. Kandungan penuh juga boleh dibaca dalam panel ini.</p>
          </div>
          <button
            onClick={togglePanel}
            aria-expanded={panelOpen}
            aria-controls="panel-kandungan"
            className="min-h-[44px] min-w-[44px] rounded-lg border border-white/20 px-3 py-2 text-sm font-bold text-[var(--text)] hover:bg-white/10"
          >
            {panelOpen ? 'Tutup' : 'Panel'}
          </button>
        </div>
        <nav aria-label="Paparan utama" className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={backToIsland}
            aria-pressed={view === 'island'}
            className={`${navBtn} ${view==='island' ? 'bg-[var(--accent)] text-[#062218] border-[var(--accent)]' : 'border-white/20 text-[var(--text)] hover:bg-white/10'}`}
          >
            Pulau
          </button>
          <button
            onClick={() => selectTopic(selected.id)}
            aria-pressed={view === 'classroom'}
            className={`${navBtn} ${view==='classroom' ? 'bg-[var(--accent2)] text-[#2e2200] border-[var(--accent2)]' : 'border-white/20 text-[var(--text)] hover:bg-white/10'}`}
          >
            Bilik Darjah
          </button>
          <span className="ml-auto text-sm text-[var(--muted)] self-center" aria-live="polite">{webglOk ? '3D aktif' : 'Mod 2D'}</span>
        </nav>
        <div className="mt-3">
          <button onClick={onOpen2D} className="min-h-[44px] px-4 py-2 rounded-lg border border-white/20 text-sm font-bold text-[var(--text)] hover:bg-white/10 w-full">
            Buka Mod Bacaan Aksesibel (2D)
          </button>
        </div>
      </header>

      <AnimatePresence>
        {panelOpen && (
          <motion.aside
            id="panel-kandungan"
            role="complementary"
            aria-label="Kandungan topik"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="pointer-events-auto absolute top-4 right-4 bottom-4 w-[min(480px,calc(100%-2rem))] glass rounded-2xl p-4 flex flex-col"
          >
            <div className="flex flex-wrap items-center gap-2">
              <div className="h-3.5 w-3.5 rounded-full" style={{ background: selected.color }} aria-hidden="true" />
              <p className="text-sm text-[var(--muted)]">Topik {selected.id} / 10</p>
              <div className="ml-auto flex gap-2" role="tablist" aria-label="Mod kandungan">
                <button
                  role="tab"
                  aria-selected={tab === 'ringkas'}
                  aria-controls="tab-ringkas"
                  onClick={() => setTab('ringkas')}
                  className={`${tabBtn} ${tab==='ringkas' ? 'bg-[var(--accent)]/15 border-[var(--accent)]/50 text-[var(--accent)]' : 'border-white/15 text-[var(--muted)] hover:bg-white/5'}`}
                >
                  Ringkas
                </button>
                <button
                  role="tab"
                  aria-selected={tab === 'penuh'}
                  aria-controls="tab-penuh"
                  onClick={() => setTab('penuh')}
                  className={`${tabBtn} ${tab==='penuh' ? 'bg-[var(--accent2)]/15 border-[var(--accent2)]/50 text-[var(--accent2)]' : 'border-white/15 text-[var(--muted)] hover:bg-white/5'}`}
                >
                  Nota Penuh
                </button>
              </div>
            </div>

            <h2 className="mt-2 text-xl font-bold leading-snug text-[var(--text)]">{selected.title}</h2>
            <p className="mt-2 text-[15px] text-[var(--muted)] leading-relaxed">{selected.short}</p>

            <div className="mt-4 overflow-auto pr-1 scroll-soft space-y-5" id={tab === 'ringkas' ? 'tab-ringkas' : 'tab-penuh'} role="tabpanel">
              {tab === 'ringkas' ? (
                <>
                  <section aria-labelledby="sec-subtopik">
                    <h3 id="sec-subtopik" className="text-sm font-bold tracking-wide text-[var(--accent)]">SUBTOPIK</h3>
                    <ul className="mt-3 space-y-2 text-[15px] text-[var(--text)]">
                      {selected.subtopics.map((s, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent2)] shrink-0" aria-hidden="true"></span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section aria-labelledby="sec-contoh" className="rounded-xl border border-white/15 bg-white/5 p-4">
                    <h3 id="sec-contoh" className="text-sm font-bold tracking-wide text-[var(--accent2)]">CONTOH BETUL</h3>
                    <p className="mt-2 text-[15px] text-[var(--text)] leading-relaxed">{selected.example}</p>
                  </section>

                  <section aria-labelledby="sec-hotspot">
                    <h3 id="sec-hotspot" className="text-sm font-bold tracking-wide text-[#8ec5ff]">HOTSPOT BILIK DARJAH</h3>
                    <div className="mt-3 space-y-3">
                      {selected.hotspots.map((h) => (
                        <div key={h.id} className="rounded-lg border border-white/15 p-3">
                          <p className="text-[15px] font-bold text-[var(--text)]">{h.label}</p>
                          <p className="text-sm text-[var(--muted)] mt-1 leading-relaxed">{h.text}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <button
                    onClick={() => setTab('penuh')}
                    className="w-full min-h-[44px] rounded-lg border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-3 text-[15px] font-bold text-[var(--accent)] hover:bg-[var(--accent)]/15"
                  >
                    Buka Nota Penuh (terperinci + contoh)
                  </button>
                </>
              ) : (
                <NoteView content={selected.content} />
              )}

              <section aria-labelledby="sec-semua-topik">
                <h3 id="sec-semua-topik" className="text-sm font-bold tracking-wide text-[var(--muted)]">SEMUA TOPIK</h3>
                <div className="mt-3 grid grid-cols-1 gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => { selectTopic(t.id); setTab('ringkas') }}
                      aria-current={t.id === selected.id ? 'true' : undefined}
                      className={`min-h-[44px] text-left rounded-lg px-4 py-3 text-[15px] border transition-colors ${t.id===selected.id ? 'border-[var(--accent)]/60 bg-[var(--accent)]/10 text-[var(--text)]' : 'border-white/10 hover:bg-white/5 text-[var(--muted)]'}`}
                    >
                      <span className="text-[var(--muted)] mr-2 font-bold">{t.id}.</span>{t.title}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <div className="pointer-events-auto absolute left-4 bottom-4 glass rounded-xl px-4 py-3 text-sm text-[var(--muted)] max-w-[min(440px,calc(100%-2rem))]">
        <span className="text-[var(--accent)] font-bold">Aksesibiliti:</span> kandungan boleh dibaca dalam panel; 3D bukan satu-satunya cara akses. Laman ini hormat <code className="text-[var(--accent2)]">prefers-reduced-motion</code>.
      </div>
    </div>
  )
}
