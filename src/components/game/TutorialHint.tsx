'use client'
// Tutorial (doc 08 §Tutorial): pistas contextuales sobre la tienda
import { useGame } from '@/lib/store'
import { useT } from '@/hooks/useT'
import { MousePointerClick } from 'lucide-react'

export function TutorialHint() {
  const { t } = useT()
  const run = useGame((s) => s.run)
  if (!run || run.mode !== 'tutorial') return null
  const hasCards = run.board.some((c) => c) || run.bench.some((c) => c)
  const onBoard = run.board.some((c) => c)
  let title = ''
  let body = ''
  let hint = ''
  if (!hasCards) {
    title = t('tut.step1.title')
    body = t('tut.step1.body')
    hint = t('tut.hintBuy')
  } else if (!onBoard) {
    title = t('tut.step2.title')
    body = t('tut.step2.body')
    hint = t('tut.hintPlace')
  } else {
    title = t('tut.step3.title')
    body = t('tut.step3.body')
    hint = t('tut.hintBattle')
  }
  return (
    <div className="ws-panel px-4 py-3 mb-2 border-[var(--gold)]/60 relative overflow-hidden" role="status" aria-live="polite">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--gold)]" aria-hidden />
      <h2 className="font-display font-bold text-[var(--gold)] text-sm">{title}</h2>
      <p className="text-xs text-muted-foreground leading-snug mt-0.5">{body}</p>
      <p className="text-[11px] mt-1.5 flex items-center gap-1.5 text-[var(--gold)]">
        <MousePointerClick className="h-3.5 w-3.5 animate-bounce" aria-hidden />
        {hint}
      </p>
    </div>
  )
}
