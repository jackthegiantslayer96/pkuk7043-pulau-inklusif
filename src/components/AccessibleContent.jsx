import { useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { TOPICS } from '../content/topics.js'

function NoteView({ content }) {
  return (
    <div className="text-[16px] leading-relaxed text-[var(--text)]">
      <ReactMarkdown remarkPlugins={[remarkGfm]}
        components={{
          h1: ({children}) => <h1 className="text-3xl font-bold mt-2 mb-4">{children}</h1>,
          h2: ({children}) => <h2 className="text-2xl font-bold text-[var(--accent)] mt-8 mb-3">{children}</h2>,
          h3: ({children}) => <h3 className="text-xl font-bold text-[var(--accent2)] mt-6 mb-2">{children}</h3>,
          h4: ({children}) => <h4 className="text-lg font-bold text-[#8ec5ff] mt-4 mb-2">{children}</h4>,
          p: ({children}) => <p className="mb-4">{children}</p>,
          ul: ({children}) => <ul className="mb-4 ml-6 list-disc space-y-2">{children}</ul>,
          ol: ({children}) => <ol className="mb-4 ml-6 list-decimal space-y-2">{children}</ol>,
          li: ({children}) => <li>{children}</li>,
          strong: ({children}) => <strong className="font-bold text-[var(--text)]">{children}</strong>,
          hr: () => <hr className="my-6 border-white/15" />,
          table: ({children}) => <div className="overflow-x-auto mb-4"><table className="w-full text-sm border-collapse">{children}</table></div>,
          th: ({children}) => <th className="border border-white/20 bg-white/5 px-3 py-2 text-left text-[var(--accent)] font-bold">{children}</th>,
          td: ({children}) => <td className="border border-white/15 px-3 py-2 align-top">{children}</td>,
          blockquote: ({children}) => <blockquote className="border-l-4 border-[var(--accent)]/60 pl-4 my-4 text-[var(--muted)]">{children}</blockquote>,
          code: ({children}) => <code className="bg-white/10 px-1.5 py-0.5 rounded text-[var(--accent2)] text-sm">{children}</code>,
        }}
      >{content}</ReactMarkdown>
    </div>
  )
}

export default function AccessibleContent({ onOpen3D, canUse3D }) {
  const [activeId, setActiveId] = useState(TOPICS[0].id)
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return TOPICS
    return TOPICS.filter(t => (t.title + ' ' + t.short + ' ' + t.subtopics.join(' ')).toLowerCase().includes(q))
  }, [query])
  const active = TOPICS.find(t => t.id === activeId) ?? TOPICS[0]

  return (
    <div className="min-h-full bg-[var(--bg)] text-[var(--text)]">
      <a className="skip-link" href="#kandungan-utama">Langkau ke kandungan utama</a>
      <header className="border-b border-white/10 bg-[var(--bg-soft)]/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--accent)]">PKUK7043 · PENDIDIKAN INKLUSIF</p>
            <h1 className="text-3xl md:text-4xl font-bold mt-1">Pulau Inklusif</h1>
            <p className="text-[var(--muted)] mt-2 max-w-3xl">Mod bacaan aksesibel. Semua 10 topik boleh dibaca tanpa 3D. {canUse3D ? 'Anda boleh hidupkan mod 3D bila-bila masa.' : 'Mod 3D tidak tersedia pada peranti ini, tetapi semua kandungan boleh diakses di sini.'}</p>
          </div>
          {canUse3D && (
            <button onClick={onOpen3D} className="min-h-[44px] px-5 py-3 rounded-lg bg-[var(--accent)] text-[#062218] font-bold hover:bg-[var(--accent-strong)]">
              Buka Mod 3D
            </button>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-6">
        <nav aria-label="Senarai topik" className="lg:sticky lg:top-4 self-start rounded-2xl border border-white/10 bg-white/5 p-4">
          <label htmlFor="cari-topik" className="block text-sm font-bold text-[var(--muted)] mb-2">Cari topik</label>
          <input
            id="cari-topik"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Contoh: UDL, RPI, tingkah laku..."
            className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#081925] px-3 py-2 text-[15px] text-[var(--text)] placeholder:text-[var(--muted)]"
          />
          <ul className="mt-4 space-y-2">
            {filtered.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => setActiveId(t.id)}
                  aria-current={activeId === t.id ? 'true' : undefined}
                  className={`w-full min-h-[44px] text-left rounded-lg px-3 py-3 border text-[15px] ${activeId === t.id ? 'bg-[var(--accent)]/15 border-[var(--accent)]/50 text-[var(--text)]' : 'border-white/10 hover:bg-white/5 text-[var(--muted)]'}`}
                >
                  <span className="font-bold mr-2">{t.id}.</span>{t.title}
                </button>
              </li>
            ))}
            {filtered.length === 0 && <li className="text-[var(--muted)] px-2 py-2">Tiada topik padan.</li>}
          </ul>
        </nav>

        <main id="kandungan-utama" tabIndex={-1} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
          <p className="text-sm font-bold text-[var(--muted)]">Topik {active.id} / 10</p>
          <h2 className="text-3xl font-bold mt-1">{active.title}</h2>
          <p className="text-lg text-[var(--muted)] mt-3">{active.short}</p>

          <section aria-labelledby="ringkasan" className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 p-4 bg-white/[0.02]">
              <h3 id="ringkasan" className="text-lg font-bold text-[var(--accent)]">Subtopik</h3>
              <ul className="mt-3 space-y-2">
                {active.subtopics.map((s, i) => <li key={i} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent2)] shrink-0" aria-hidden="true"></span><span>{s}</span></li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-[var(--accent2)]/20 p-4 bg-[var(--accent2)]/[0.05]">
              <h3 className="text-lg font-bold text-[var(--accent2)]">Contoh betul</h3>
              <p className="mt-3 leading-relaxed">{active.example}</p>
            </div>
          </section>

          <section aria-labelledby="hotspot" className="mt-6">
            <h3 id="hotspot" className="text-lg font-bold text-[#8ec5ff]">Idea bilik darjah / hotspot</h3>
            <div className="mt-3 grid md:grid-cols-2 gap-3">
              {active.hotspots.map(h => (
                <div key={h.id} className="rounded-lg border border-white/10 p-4">
                  <p className="font-bold">{h.label}</p>
                  <p className="text-[var(--muted)] mt-1">{h.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="nota-penuh" className="mt-8">
            <h3 id="nota-penuh" className="text-2xl font-bold text-[var(--accent)] mb-4">Nota penuh</h3>
            <NoteView content={active.content} />
          </section>
        </main>
      </div>
    </div>
  )
}
