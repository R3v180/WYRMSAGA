'use client'
// Códice (doc 07 §6): cartas vistas, dragones, héroes
import { useMemo, useState } from 'react'
import { useGame } from '@/lib/store'
import { useT, useLang } from '@/hooks/useT'
import { CARDS, CARD_BY_ID, DRAGONS, HEROES, RELICS, SAGAS, artPath, RARITY_INFO } from '@/lib/game/data'
import { ChevronLeft, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function CodexScreen() {
  const { t } = useT()
  const lang = useLang()
  const setScreen = useGame((s) => s.setScreen)
  const profile = useGame((s) => s.profile)
  const [tab, setTab] = useState<'cards' | 'dragons' | 'heroes' | 'relics'>('cards')
  const [q, setQ] = useState('')
  const [sel, setSel] = useState<string | null>(null)

  const cards = useMemo(() => CARDS.filter((c) => (lang === 'es' ? c.nameEs : c.nameEn).toLowerCase().includes(q.toLowerCase()) || c.id.toLowerCase().includes(q.toLowerCase())), [q, lang])

  return (
    <div className="flex-1 flex flex-col max-w-lg w-full mx-auto px-4 pb-6">
      <header className="flex items-center gap-3 py-2">
        <button className="ws-btn ws-btn-ghost p-2.5" onClick={() => setScreen('menu')} aria-label={t('common.back')}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-xl font-bold text-[var(--gold)]">{t('codex.title')}</h1>
      </header>
      <div className="flex gap-2 mb-2">
        {(['cards', 'dragons', 'heroes', 'relics'] as const).map((k) => (
          <button key={k} className={cn('ws-btn py-2 px-3 text-xs flex-1', tab === k ? 'ws-btn-gold' : 'ws-btn-ghost')} onClick={() => setTab(k)}>
            {t(`codex.${k === 'cards' ? 'cards' : k}`)}
          </button>
        ))}
      </div>
      {tab === 'cards' && (
        <div className="ws-panel flex items-center gap-2 px-3 py-2 mb-2">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
          <input className="bg-transparent outline-none text-sm w-full" placeholder={t('common.search')} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t('common.search')} />
        </div>
      )}
      <div className="flex-1 overflow-y-auto ws-scroll max-h-[calc(100dvh-220px)]">
        {tab === 'cards' && (
          <div className="grid grid-cols-4 gap-2">
            {cards.map((c) => {
              const seen = profile.seenCards.includes(c.id)
              return (
                <button
                  key={c.id}
                  className={cn('relative rounded-lg overflow-hidden border', seen ? 'border-[var(--border)]' : 'border-transparent opacity-45 grayscale')}
                  onClick={() => setSel(c.id)}
                  aria-label={lang === 'es' ? c.nameEs : c.nameEn}
                >
                  { }
                  <img src={artPath(c.id)} alt="" loading="lazy" className="w-full aspect-square object-cover" />
                  {!seen && <span className="absolute inset-0 flex items-center justify-center text-2xl">🔒</span>}
                  <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[8px] py-0.5 truncate px-1">{lang === 'es' ? c.nameEs : c.nameEn}</span>
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full" style={{ background: RARITY_INFO[c.rarity]?.hex }} aria-hidden />
                </button>
              )
            })}
          </div>
        )}
        {tab === 'dragons' && (
          <div className="grid gap-2">
            {DRAGONS.map((d) => {
              const slain = profile.slainDragons.includes(d.id)
              return (
                <button key={d.id} className={cn('ws-panel p-3 flex items-center gap-3 text-left', !slain && 'opacity-60')} onClick={() => setSel('dragon-' + d.id)}>
                  { }
                  <img src={`/art/bosses/${d.id}/${d.id}_B${slain ? 4 : 1}.png`} alt="" className="w-28 rounded-lg object-cover border border-[var(--gold)]/30" />
                  <div>
                    <div className="font-display font-bold">{lang === 'es' ? d.nameEs : d.nameEn}</div>
                    <p className="text-[11px] text-muted-foreground">{slain ? (lang === 'es' ? d.loreEs : d.loreEn) : t('codex.notSlain')}</p>
                    <span className="text-[10px] text-[var(--gold)]">{slain ? '✓ ' + t('codex.slain') : '—'}</span>
                  </div>
                </button>
              )
            })}
          </div>
        )}
        {tab === 'heroes' && (
          <div className="grid grid-cols-3 gap-2">
            {HEROES.map((h) => (
              <button key={h.id} className="relative rounded-lg overflow-hidden border border-[var(--border)]" onClick={() => setSel('hero-' + h.id)}>
                { }
                <img src={artPath(h.id)} alt={lang === 'es' ? h.nameEs : h.nameEn} loading="lazy" className="w-full aspect-square object-cover" />
                <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] py-0.5 truncate px-1">{lang === 'es' ? h.nameEs : h.nameEn}</span>
                <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full border border-black/50" style={{ background: SAGAS[h.saga].hex }} aria-hidden />
              </button>
            ))}
          </div>
        )}
        {tab === 'relics' && (
          <div className="grid grid-cols-4 gap-2">
            {RELICS.map((r) => (
              <button key={r.id} className="rounded-lg overflow-hidden border border-[var(--border)]" onClick={() => setSel('relic-' + r.id)} title={lang === 'es' ? r.nameEs : r.nameEn}>
                { }
                <img src={artPath(r.id)} alt={lang === 'es' ? r.nameEs : r.nameEn} loading="lazy" className="w-full aspect-square object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      {/* detalle */}
      {sel && <CodexDetail id={sel} onClose={() => setSel(null)} />}
    </div>
  )
}

function CodexDetail({ id, onClose }: { id: string; onClose: () => void }) {
  const { t } = useT()
  const lang = useLang()
  let title = ''
  let art = ''
  let lore = ''
  let meta = ''
  if (id.startsWith('dragon-')) {
    const d = DRAGONS.find((x) => 'dragon-' + x.id === id)!
    title = lang === 'es' ? d.nameEs : d.nameEn
    art = `/art/bosses/${d.id}/${d.id}_B1.png`
    lore = lang === 'es' ? d.loreEs : d.loreEn
    meta = ''
  } else if (id.startsWith('hero-')) {
    const h = HEROES.find((x) => 'hero-' + x.id === id)!
    title = lang === 'es' ? h.nameEs : h.nameEn
    art = artPath(h.id)
    lore = lang === 'es' ? h.loreEs : h.loreEn
    meta = (lang === 'es' ? h.passive.descEs : h.passive.descEn) + ' · ' + (lang === 'es' ? h.active.descEs : h.active.descEn)
  } else if (id.startsWith('relic-')) {
    const r = RELICS.find((x) => 'relic-' + x.id === id)!
    title = lang === 'es' ? r.nameEs : r.nameEn
    art = artPath(r.id)
    lore = lang === 'es' ? r.descEs : r.descEn
    meta = ''
  } else {
    const c = CARD_BY_ID[id]
    if (c) {
      title = lang === 'es' ? c.nameEs : c.nameEn
      art = artPath(c.id)
      lore = lang === 'es' ? c.loreEs : c.loreEn
      meta = `${SAGAS[c.saga].nameEs} · ${c.role} · ${c.atq}/${c.hp}`
    }
  }
  return (
    <div className="fixed inset-0 z-40 bg-black/70 flex items-center justify-center p-4" onClick={onClose}>
      <div className="ws-panel p-4 rounded-2xl w-full max-w-xs flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
        { }
        <img src={art} alt={title} className="w-full rounded-xl border border-[var(--gold)]/40" />
        <h2 className="font-display font-bold text-lg">{title}</h2>
        {meta && <p className="text-xs text-[var(--gold)] text-center">{meta}</p>}
        <p className="text-xs text-muted-foreground text-center leading-snug">{lore}</p>
        <button className="ws-btn ws-btn-ghost w-full py-2 text-sm" onClick={onClose}>
          {t('common.close')}
        </button>
      </div>
    </div>
  )
}
