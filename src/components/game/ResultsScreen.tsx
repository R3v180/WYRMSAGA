'use client'
// Resultado + cofre 3D (doc 18: cofre.glb con animaciones Chest_Open/Opened)
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, useAnimations } from '@react-three/drei'
import { useGame } from '@/lib/store'
import { useT, useLang } from '@/hooks/useT'
import { CARD_BY_ID, DRAGON_BY_ID, HERO_BY_ID, RELIC_BY_ID, artPath, fieldPath } from '@/lib/game/data'
import { ghostFromRun } from '@/lib/game/ghost'
import { Card2D } from './Card2D'
import { cn } from '@/lib/utils'
import { Swords, Trophy, Coins, ChevronRight, Share2 } from 'lucide-react'
import { makeCard } from '@/lib/game/economy'
import type { BattleResult } from '@/lib/game/types'

function Chest({ onOpen, opened }: { onOpen: () => void; opened: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { scene, animations } = useGLTF('/props/cofre.glb')
  const { actions, names } = useAnimations(animations, group)
  const cloned = useMemo(() => scene.clone(true), [scene])
  useEffect(() => {
    // animación inicial: cerrado
    const idle = actions['Chest_Closed'] || actions[names[0]]
    idle?.reset().play()
  }, [actions, names])
  useEffect(() => {
    if (!opened) return
    const open = actions['Chest_Open']
    if (open) {
      const idle = actions['Chest_Closed']
      idle?.stop()
      open.reset().play()
    }
    const openedAnim = actions['Chest_Opened']
    if (openedAnim) {
      openedAnim.reset().play()
    }
  }, [opened, actions])
  useFrame((state) => {
    if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.35
  })
  return (
    <group ref={group} onClick={onOpen} scale={1.6} position={[0, -0.35, 0]}>
      <primitive object={cloned} />
    </group>
  )
}

export default function ResultsScreen() {
  const { t } = useT()
  const lang = useLang()
  const info = useGame((s) => s.lastResultInfo)
  const run = useGame((s) => s.run)
  const st = useGame()
  const settings = useGame((s) => s.settings)
  const profile = useGame((s) => s.profile)
  const [chestOpen, setChestOpen] = useState(false)
  const [published, setPublished] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const rewardCard = info?.reward?.kind === 'card' && info.reward.id ? makeCard(info.reward.id) : null

  useEffect(() => {
    if (!info) {
      st.setScreen('menu')
    }
  }, [info, st])

  if (!info) return null
  const dragon = info.dragonId ? DRAGON_BY_ID[info.dragonId] : null
  const showChest = info.huntWon
  const runEnded = !run || run.ended || run.lives <= 0

  const publishGhost = async () => {
    if (!run || settings.ghostOptOut) return
    setPublished('sending')
    try {
      let token = profile.token
      if (!token) {
        const r = await fetch('/api/auth/guest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({}) })
        const data = await r.json()
        token = data.token
        st.setProfile({ token, accountCode: data.recovery })
      }
      await fetch('/api/ghosts/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          nick: profile.nick || undefined,
          mmr: profile.mmr,
          snapshot: ghostFromRun(run),
          targeting: { pref: 'default' },
          combatMode: settings.combatMode,
          trophies: run.trophies,
          wins: run.wins,
          hunts: run.huntsWon,
        }),
      })
      setPublished('ok')
    } catch {
      setPublished('error')
    }
  }

  return (
    <div className="flex-1 flex flex-col items-center max-w-lg w-full mx-auto px-4 pb-4">
      <h1 className={cn('font-display text-3xl font-black mt-3 drop-shadow', info.won ? 'text-[var(--gold)]' : 'text-[var(--crimson)]')}>
        {info.won ? t('combat.victory') : t('combat.defeat')}
      </h1>
      {info.capped && <p className="text-[11px] text-muted-foreground">{t('combat.cap')}</p>}
      <p className="text-xs text-muted-foreground mt-1">
        {dragon
          ? info.huntWon
            ? `${t('hunt.title')} · ${lang === 'es' ? dragon.nameEs : dragon.nameEn}`
            : `${lang === 'es' ? dragon.nameEs : dragon.nameEn}`
          : info.enemyNick
            ? `${t('common.vs')} ${info.enemyNick}`
            : ''}
      </p>

      {/* cofre 3D en victoria de Cacería */}
      {showChest && (
        <div className="w-full h-56 my-2 relative">
          <Canvas camera={{ position: [0, 1.2, 3], fov: 40 }} dpr={[1, 1.75]}>
            <color attach="background" args={['#0e0a15']} />
            <ambientLight intensity={0.9} color="#ffe6c0" />
            <directionalLight position={[2, 4, 3]} intensity={2.2} color="#ffd9a0" />
            <pointLight position={[0, 1, 1.5]} intensity={9} color="#e8b23c" distance={6} />
            <Chest
              opened={chestOpen}
              onOpen={() => {
                if (!chestOpen) setChestOpen(true)
              }}
            />
          </Canvas>
          {!chestOpen && (
            <button className="absolute inset-x-0 bottom-2 mx-auto w-fit ws-btn ws-btn-gold px-6 py-2 text-sm" onClick={() => setChestOpen(true)}>
              {t('hunt.chest')}
            </button>
          )}
        </div>
      )}

      {/* recompensa */}
      {(info.reward || info.goldDelta > 0) && chestOpen === showChest && (
        <div className="ws-panel p-3 w-full flex items-center gap-3">
          {rewardCard ? (
            <>
              <Card2D inst={rewardCard} size="lg" />
              <div className="flex-1">
                <p className="text-sm font-bold text-[var(--gold)]">
                  {lang === 'es' ? CARD_BY_ID[rewardCard.id]?.nameEs : CARD_BY_ID[rewardCard.id]?.nameEn}
                </p>
                <p className="text-[11px] text-muted-foreground leading-snug">{lang === 'es' ? CARD_BY_ID[rewardCard.id]?.loreEs : CARD_BY_ID[rewardCard.id]?.loreEn}</p>
              </div>
            </>
          ) : info.reward?.kind === 'relic' && info.reward.id ? (
            <>
              { }
              <img src={artPath(info.reward.id)} alt={RELIC_BY_ID[info.reward.id]?.nameEs} className="w-16 h-16 rounded-lg object-cover border border-[var(--gold)]/50" />
              <div className="flex-1">
                <p className="text-sm font-bold text-[var(--gold)]">{lang === 'es' ? RELIC_BY_ID[info.reward.id]?.nameEs : RELIC_BY_ID[info.reward.id]?.nameEn}</p>
                <p className="text-[11px] text-muted-foreground">{t('toast.caceriaRelic')}</p>
              </div>
            </>
          ) : (
            <p className="w-full text-center text-sm text-[var(--gold)] flex items-center justify-center gap-2">
              <Coins className="h-4 w-4" aria-hidden /> +{info.goldDelta}
            </p>
          )}
        </div>
      )}

      {/* datos */}
      <div className="grid grid-cols-3 gap-2 w-full my-3 text-center">
        <div className="ws-panel py-2">
          <Trophy className="h-4 w-4 mx-auto text-[var(--gold)]" aria-hidden />
          <div className="text-lg font-bold">{info.trophies}</div>
          <div className="text-[10px] text-muted-foreground">{t('result.trophies')}</div>
        </div>
        <div className="ws-panel py-2">
          <Coins className="h-4 w-4 mx-auto text-[var(--gold)]" aria-hidden />
          <div className="text-lg font-bold">+{info.goldDelta}</div>
          <div className="text-[10px] text-muted-foreground">{t('result.goldEarned')}</div>
        </div>
        <div className="ws-panel py-2">
          <Swords className="h-4 w-4 mx-auto text-[var(--gold)]" aria-hidden />
          <div className="text-lg font-bold">{run?.huntsWon ?? 0}</div>
          <div className="text-[10px] text-muted-foreground">{t('result.huntsWon')}</div>
        </div>
      </div>
      {run && !runEnded && (
        <p className="text-xs text-muted-foreground mb-2">
          {t('common.lives')}: {run.lives} · {t('common.round')} {run.round}/10
        </p>
      )}
      <p className="text-[10px] text-muted-foreground/70 mb-3">
        {t('result.seed')}: {info.seed?.slice(0, 18)}
      </p>

      {/* publicar fantasma (fin de partida liga/diario) */}
      {runEnded && (run?.mode === 'liga' || run?.mode === 'diario') && !settings.ghostOptOut && (
        <button className="ws-btn ws-btn-ghost w-full py-3 text-sm flex items-center justify-center gap-2 mb-2" onClick={publishGhost} disabled={published !== 'idle'}>
          <Share2 className="h-4 w-4" aria-hidden />
          {published === 'ok' ? t('result.ghostPublished') : published === 'sending' ? '…' : t('result.publishGhost')}
        </button>
      )}

      <button className="ws-btn ws-btn-primary w-full py-3.5 text-lg font-display flex items-center justify-center gap-2" onClick={() => st.continueAfterResults()}>
        <ChevronRight className="h-5 w-5" aria-hidden />
        {runEnded ? t('result.menu') : t('common.continue')}
      </button>
    </div>
  )
}
