'use client'
// Carta 2D con marco por código (doc 12: arte PNG + marco/coste/números por código)
import { CARD_BY_ID, RARITY_INFO, ROLE_INFO, SAGAS, artPath } from '@/lib/game/data'
import type { CardInst } from '@/lib/game/types'
import { cn } from '@/lib/utils'
import { useLang } from '@/hooks/useT'
import { Shield, Swords, Heart, Weight, Crown, Sparkles } from 'lucide-react'

const ROLE_ICON: Record<string, React.ReactNode> = {
  Tanque: <Shield className="h-3 w-3" aria-hidden />,
  DPS: <Swords className="h-3 w-3" aria-hidden />,
  Soporte: <Heart className="h-3 w-3" aria-hidden />,
  Pesada: <Weight className="h-3 w-3" aria-hidden />,
  Unica: <Crown className="h-3 w-3" aria-hidden />,
}

export function Card2D({
  inst,
  size = 'md',
  selected,
  glow,
  className,
  showPrice,
  onClick,
  draggable,
  onPointerDown,
  ariaLabel,
}: {
  inst: CardInst
  size?: 'xs' | 'sm' | 'md' | 'lg'
  selected?: boolean
  glow?: boolean
  className?: string
  showPrice?: number
  onClick?: () => void
  draggable?: boolean
  onPointerDown?: (e: React.PointerEvent) => void
  ariaLabel?: string
}) {
  const lang = useLang()
  const def = CARD_BY_ID[inst.id]
  if (!def) return null
  const saga = SAGAS[def.saga]
  const rarity = RARITY_INFO[def.rarity === 'G' ? 'G' : def.rarity]
  const name = lang === 'es' ? def.nameEs : def.nameEn
  const roleInfo = ROLE_INFO[def.role]
  const sizes = {
    xs: { w: 'w-12', text: 'text-[8px]', badge: 'text-[9px]' },
    sm: { w: 'w-16', text: 'text-[9px]', badge: 'text-[10px]' },
    md: { w: 'w-[70px]', text: 'text-[10px]', badge: 'text-[11px]' },
    lg: { w: 'w-[92px]', text: 'text-xs', badge: 'text-sm' },
  }[size]
  return (
    <div
      className={cn('ws-card-frame relative select-none touch-manipulation', sizes.w, 'aspect-[5/7]', selected && 'ring-2 ring-[var(--accent)] scale-[1.03]', glow && 'ws-clink', className)}
      data-stars={inst.stars}
      style={{ ['--saga-c' as string]: saga?.hex || '#a89a86' }}
      onClick={onClick}
      onPointerDown={onPointerDown}
      draggable={draggable}
      role={onClick ? 'button' : undefined}
      aria-label={ariaLabel || `${name}, ${saga?.nameEs}, ataque ${inst.atq}, vida ${inst.hp}`}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick()
        }
      }}
    >
      <div className="absolute inset-[6%] rounded-md overflow-hidden bg-black/30">
        { }
        <img src={artPath(def.id)} alt="" loading="lazy" draggable={false} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
      </div>
      {/* coste */}
      <div className="absolute top-[3%] left-[5%] w-[26%] aspect-square rounded-full bg-[#1a1420]/90 border border-[var(--gold)]/70 flex items-center justify-center font-bold text-[var(--gold)]" style={{ fontSize: 'clamp(9px, 2.6vw, 15px)' }} aria-hidden>
        {showPrice !== undefined ? showPrice : inst.cost}
      </div>
      {/* rareza */}
      <div className="absolute top-[4%] right-[6%] flex items-center gap-[2px]" style={{ color: rarity?.hex }} aria-hidden>
        {inst.stars > 0 ? (
          Array.from({ length: inst.stars }).map((_, i) => <Sparkles key={i} className="h-3 w-3 text-[var(--gold)]" />)
        ) : (
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: rarity?.hex }} />
        )}
      </div>
      {/* rol */}
      <div className="absolute top-[26%] right-[7%] text-white/80" aria-label={roleInfo?.nameEs}>
        {ROLE_ICON[def.role]}
      </div>
      {/* nombre */}
      <div className={cn('absolute left-0 right-0 bottom-[24%] px-1 text-center font-semibold leading-tight text-white drop-shadow', sizes.text)} style={{ textShadow: '0 1px 3px #000' }}>
        {name}
      </div>
      {/* ATQ / PV */}
      <div className="absolute bottom-[5%] left-0 right-0 px-[6%] flex items-center justify-between text-white font-bold" style={{ fontSize: 'clamp(10px, 2.9vw, 17px)' }}>
        <span className="flex items-center gap-0.5 rounded px-1 bg-black/60 border border-[#e2543b]/60">
          <Swords className="h-3 w-3 text-[#ff9d7a]" aria-hidden />
          {inst.atq}
        </span>
        <span className="flex items-center gap-0.5 rounded px-1 bg-black/60 border border-[#59c96a]/60">
          <Heart className="h-3 w-3 text-[#8be26f]" aria-hidden />
          {inst.hp}
        </span>
      </div>
    </div>
  )
}
