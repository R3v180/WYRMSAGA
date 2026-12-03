'use client'
// Escena 3D de combate (docs 04, 05, 12, 13): mesa, cartas planas, SALTO firma, jefe PNG B1-B4
import * as THREE from 'three'
import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { CARD_BY_ID, SAGAS, artPath, fieldPath } from '@/lib/game/data'
import { slotX, slotZ, partPos, type Battle } from '@/lib/game/engine'

export interface FloatItem {
  x: number
  y: number
  z: number
  text: string
  color: string
  ttl: number
  max: number
}
export interface ImpactItem {
  x: number
  z: number
  hex: string
  big: boolean
}
export interface SceneUnit {
  uid: string
  id: string
  x: number
  z: number
  y: number
  tx: number
  tz: number
  jumpT: number
  jumpDur: number
  jumpFrom: { x: number; z: number }
  jumpTo: { x: number; z: number }
  arcH: number
  hp: number
  hpMax: number
  shield: number
  dead: boolean
  deadT: number
  flash: number
  burn: number
  hex: string
  faceKey: string
  isStar: boolean
  side: 'ally' | 'enemy'
}

export class CombatSceneState {
  units = new Map<string, SceneUnit>()
  boss = {
    active: false,
    st: 1 as 1 | 2 | 3 | 4,
    dragon: 'BRA',
    flash: 0,
    headHp: 1,
    headMax: 1,
    wingsHp: 1,
    wingsMax: 1,
    heartHp: 1,
    heartMax: 1,
  }
  fieldSaga = 'BRA'
  floats: FloatItem[] = []
  impacts: ImpactItem[] = []
  shake = 0
  fxGroup: THREE.Group | null = null
  trailAcc = 0
}

const texLoader = new THREE.TextureLoader()
const texCache = new Map<string, THREE.Texture>()
function loadTex(url: string): THREE.Texture {
  let t = texCache.get(url)
  if (!t) {
    t = texLoader.load(url)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 4
    texCache.set(url, t)
  }
  return t
}

/** cara de carta compuesta por código (marco + stats + arte) */
const faceCache = new Map<string, THREE.CanvasTexture>()
function cardFaceTexture(id: string, stars: number, atq: number, hpMax: number): THREE.CanvasTexture {
  const key = `${id}|${stars}|${hpMax}`
  const cached = faceCache.get(key)
  if (cached) return cached
  const def = CARD_BY_ID[id]
  const hex = SAGAS[def?.saga || 'NEU']?.hex || '#a89a86'
  const canvas = document.createElement('canvas')
  canvas.width = 224
  canvas.height = 314
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  faceCache.set(key, tex)
  const draw = () => {
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, 224, 314)
    const grad = ctx.createLinearGradient(0, 0, 224, 314)
    grad.addColorStop(0, '#2a2138')
    grad.addColorStop(1, '#171122')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 224, 314)
    // arte
    const art = texCache.get(artPath(id))?.image as HTMLImageElement | undefined
    if (art && art.complete && art.naturalWidth) {
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(13, 36, 198, 198, 10)
      ctx.clip()
      const s = Math.max(198 / art.naturalWidth, 198 / art.naturalHeight)
      ctx.drawImage(art, 13 + (198 - art.naturalWidth * s) / 2, 36 + (198 - art.naturalHeight * s) / 2, art.naturalWidth * s, art.naturalHeight * s)
      const shade = ctx.createLinearGradient(0, 150, 0, 234)
      shade.addColorStop(0, 'rgba(0,0,0,0)')
      shade.addColorStop(1, 'rgba(0,0,0,0.7)')
      ctx.fillStyle = shade
      ctx.fillRect(13, 36, 198, 198)
      ctx.restore()
    } else {
      ctx.fillStyle = hex + '40'
      ctx.fillRect(13, 36, 198, 198)
    }
    // marco
    ctx.strokeStyle = stars > 0 ? '#e8b23c' : hex
    ctx.lineWidth = stars > 0 ? 8 : 5
    ctx.strokeRect(4, 4, 216, 306)
    if (stars === 2) {
      ctx.strokeStyle = '#ffd76a'
      ctx.lineWidth = 3
      ctx.strokeRect(0, 0, 224, 314)
    }
    // nombre y stats
    ctx.fillStyle = '#f2e9d8'
    ctx.font = 'bold 20px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText((def?.nameEs || id).toUpperCase().slice(0, 17), 112, 260, 204)
    ctx.font = '900 30px Georgia, serif'
    ctx.textAlign = 'left'
    ctx.fillStyle = '#ff9d7a'
    ctx.fillText(String(atq), 22, 300)
    ctx.textAlign = 'right'
    ctx.fillStyle = '#8be26f'
    ctx.fillText(String(hpMax), 202, 300)
    tex.needsUpdate = true
  }
  draw()
  const img = new Image()
  img.onload = () => {
    if (!texCache.has(artPath(id))) texCache.set(artPath(id), texLoader.load(artPath(id), draw))
    draw()
  }
  img.src = artPath(id)
  if (texCache.has(artPath(id))) {
    // ya cacheada: redibujar tras un tick por si la imagen ya estaba
    requestAnimationFrame(draw)
  }
  return tex
}

const floatTexCache = new Map<string, THREE.CanvasTexture>()
function floatTexture(text: string, color: string): THREE.CanvasTexture {
  const key = text + color
  let t = floatTexCache.get(key)
  if (!t) {
    const c = document.createElement('canvas')
    c.width = 220
    c.height = 100
    const ctx = c.getContext('2d')!
    ctx.font = '900 62px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 11
    ctx.strokeStyle = 'rgba(0,0,0,0.92)'
    ctx.strokeText(text, 110, 52)
    ctx.fillStyle = color
    ctx.fillText(text, 110, 52)
    t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    floatTexCache.set(key, t)
  }
  return t
}

export function CombatScene({ sceneState, quality, reduceMotion }: { sceneState: CombatSceneState; quality: 'auto' | 'low' | 'med' | 'high'; reduceMotion: boolean }) {
  const low = quality === 'low'
  return (
    <Canvas
      dpr={low ? 1 : quality === 'high' ? 2 : [1, 1.75]}
      camera={{ position: [0, 5.3, 5.9], fov: 44, near: 0.1, far: 40 }}
      gl={{ antialias: !low, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#0e0a15']} />
      <fog attach="fog" args={['#0e0a15', 9, 20]} />
      <ambientLight intensity={0.8} color="#d8c8ff" />
      <directionalLight position={[2, 8, 4]} intensity={1.3} color="#fff2d8" />
      <pointLight position={[0, 2.2, 2]} intensity={16} color="#e8b23c" distance={9} />
      <Table sceneState={sceneState} />
      <Units sceneState={sceneState} reduceMotion={reduceMotion} low={low} />
      <BossQuad sceneState={sceneState} />
      <Fx sceneState={sceneState} />
      <CameraRig sceneState={sceneState} reduceMotion={reduceMotion} />
    </Canvas>
  )
}

function Table({ sceneState }: { sceneState: CombatSceneState }) {
  const fieldTex = useMemo(() => loadTex(fieldPath(sceneState.fieldSaga)), [sceneState.fieldSaga])
  return (
    <group>
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 16]} />
        <meshBasicMaterial color="#0e0a15" />
      </mesh>
      <mesh position={[0, 0.001, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9.2, 8.6]} />
        <meshBasicMaterial map={fieldTex} color="#8f83a6" transparent opacity={0.62} />
      </mesh>
      <mesh position={[0, 0.002, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.6, 8, 48]} />
        <meshBasicMaterial color="#0a0710" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function Units({ sceneState, reduceMotion, low }: { sceneState: CombatSceneState; reduceMotion: boolean; low: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((state, dt) => {
    const g = groupRef.current
    if (!g) return
    const time = state.clock.elapsedTime
    for (const [uid, u] of sceneState.units) {
      let mesh = g.getObjectByName('u-' + uid) as THREE.Group | undefined
      if (u.dead && u.deadT > 1.2) {
        if (mesh) g.remove(mesh)
        sceneState.units.delete(uid)
        continue
      }
      if (!mesh) {
        mesh = makeUnitMesh(u, low)
        g.add(mesh)
      }
      let x: number, z: number, y: number
      if (u.jumpT > 0) {
        const t = 1 - u.jumpT
        x = u.jumpFrom.x + (u.jumpTo.x - u.jumpFrom.x) * t
        z = u.jumpFrom.z + (u.jumpTo.z - u.jumpFrom.z) * t
        y = Math.sin(Math.PI * t) * u.arcH
        mesh.rotation.x = -Math.sin(Math.PI * t) * 0.55
        // estela de saga
        sceneState.trailAcc += dt
        if (sceneState.fxGroup && sceneState.trailAcc > 0.05) {
          sceneState.trailAcc = 0
          const tr = new THREE.Mesh(new THREE.CircleGeometry(0.09, 8), new THREE.MeshBasicMaterial({ color: u.hex, transparent: true, opacity: 0.5, depthWrite: false }))
          tr.rotation.x = -Math.PI / 2
          tr.position.set(x, 0.45 + y * 0.55, z)
          tr.userData.ttl = 0.9
          sceneState.fxGroup.add(tr)
        }
      } else {
        // interpolar hacia su casilla (empujes/summons)
        u.x += (u.tx - u.x) * Math.min(1, dt * 10)
        u.z += (u.tz - u.z) * Math.min(1, dt * 10)
        x = u.x
        z = u.z
        y = reduceMotion ? 0 : Math.sin(time * 2.2 + u.tx * 3 + u.tz) * 0.015
        mesh.rotation.x = 0
        mesh.rotation.z = 0
      }
      if (u.dead) {
        u.deadT += dt
        mesh.rotation.z = Math.min(1.5, u.deadT * 3)
        const op = Math.max(0, 1 - u.deadT / 1.15)
        mesh.traverse((o) => {
          const m = (o as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined
          if (m) {
            m.transparent = true
            m.opacity = op
          }
        })
      }
      mesh.position.set(x, y + 0.001, z)
      const squash = u.flash > 0 ? 1 + u.flash * 0.25 : 1
      mesh.scale.set(squash, 2 - squash, squash)
      const art = mesh.getObjectByName('art') as THREE.Mesh | undefined
      if (art) {
        const mat = art.material as THREE.MeshBasicMaterial
        if (u.flash > 0) mat.color.setScalar(1 + u.flash * 1.8)
        else mat.color.setScalar(0.92)
      }
      const hpBar = mesh.getObjectByName('hpbar') as THREE.Mesh | undefined
      if (hpBar) {
        const pct = Math.max(0.02, u.hp / Math.max(1, u.hpMax))
        hpBar.scale.x = pct
        hpBar.position.x = -(1 - pct) * 0.32
        const mat = hpBar.material as THREE.MeshBasicMaterial
        mat.color.set(pct > 0.5 ? '#59c96a' : pct > 0.25 ? '#e8b23c' : '#e2543b')
      }
      const shieldRing = mesh.getObjectByName('shield')
      if (shieldRing) shieldRing.visible = !u.dead && u.shield > 0
      const burnFx = mesh.getObjectByName('burn')
      if (burnFx) burnFx.visible = !u.dead && u.burn > 0
      u.flash = Math.max(0, u.flash - dt * 5)
    }
  })
  return <group ref={groupRef} />
}

function makeUnitMesh(u: SceneUnit, low: boolean): THREE.Group {
  const g = new THREE.Group()
  g.name = 'u-' + u.uid
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.33, low ? 12 : 20), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.45, depthWrite: false }))
  shadow.rotation.x = -Math.PI / 2
  shadow.name = 'shadow'
  g.add(shadow)
  const tex = cardFaceTexture(u.id, u.isStar ? 1 : 0, CARD_BY_ID[u.id]?.atq || 2, CARD_BY_ID[u.id]?.hp || 3)
  void tex
  const realTex = faceCache.get(u.faceKey)
  const art = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.87), new THREE.MeshBasicMaterial({ map: realTex, toneMapped: false }))
  art.rotation.x = -Math.PI / 2.35
  art.position.set(0, 0.42, 0)
  art.name = 'art'
  g.add(art)
  const barBg = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.075), new THREE.MeshBasicMaterial({ color: '#101018' }))
  barBg.rotation.x = -Math.PI / 2
  barBg.position.set(0, 0.02, -0.52)
  g.add(barBg)
  const hpBar = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.05), new THREE.MeshBasicMaterial({ color: '#59c96a' }))
  hpBar.rotation.x = -Math.PI / 2
  hpBar.position.set(0, 0.021, -0.52)
  hpBar.name = 'hpbar'
  g.add(hpBar)
  const shield = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.41, 24), new THREE.MeshBasicMaterial({ color: '#5fb7e8', transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }))
  shield.rotation.x = -Math.PI / 2
  shield.position.y = 0.12
  shield.visible = false
  shield.name = 'shield'
  g.add(shield)
  const burn = new THREE.Mesh(new THREE.CircleGeometry(0.19, 10), new THREE.MeshBasicMaterial({ color: '#ff7a2a', transparent: true, opacity: 0.5, depthWrite: false }))
  burn.rotation.x = -Math.PI / 2
  burn.position.set(0, 0.015, 0)
  burn.visible = false
  burn.name = 'burn'
  g.add(burn)
  return g
}

function BossQuad({ sceneState }: { sceneState: CombatSceneState }) {
  const ref = useRef<THREE.Group>(null)
  const b = sceneState.boss
  const tex = useMemo(() => (b.active ? loadTex(`/art/bosses/${b.dragon}/${b.dragon}_B${b.st}.png`) : null), [b.dragon, b.st, b.active])
  useFrame((state, dt) => {
    const g = ref.current
    if (!g) return
    g.visible = b.active
    if (!b.active) return
    g.position.y = 1.66 + Math.sin(state.clock.elapsedTime * 1.3) * 0.05
    g.rotation.z = Math.sin(state.clock.elapsedTime * 0.6) * 0.014
    const mesh = g.children[0] as THREE.Mesh
    const mat = mesh.material as THREE.MeshBasicMaterial
    if (b.flash > 0) {
      mat.color.setRGB(1 + b.flash * 1.6, 1, 1)
      b.flash = Math.max(0, b.flash - dt * 4)
    } else mat.color.setScalar(1)
  })
  if (!b.active) return null
  return (
    <group ref={ref} position={[0, 1.66, -2.6]}>
      <mesh>
        <planeGeometry args={[4.7, 3.13]} />
        <meshBasicMaterial map={tex || undefined} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, -1.68, -0.02]}>
        <planeGeometry args={[5.6, 1.3]} />
        <meshBasicMaterial color="#c23a4a" transparent opacity={0.13 } depthWrite={false} />
      </mesh>
    </group>
  )
}

function Fx({ sceneState }: { sceneState: CombatSceneState }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    // números flotantes nuevos
    while (sceneState.floats.length) {
      const f = sceneState.floats.shift()!
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: floatTexture(f.text, f.color), transparent: true, depthTest: false, toneMapped: false }))
      sp.userData.float = f
      sp.position.set(f.x, f.y, f.z)
      sp.scale.set(0.72, 0.34, 1)
      g.add(sp)
    }
    // impactos nuevos (ondas)
    while (sceneState.impacts.length) {
      const im = sceneState.impacts.shift()!
      const m = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.3, 26), new THREE.MeshBasicMaterial({ color: im.hex, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }))
      m.rotation.x = -Math.PI / 2
      m.position.set(im.x, 0.03, im.z)
      m.userData.ttl = 1
      m.userData.grow = im.big ? 2.6 : 1.6
      g.add(m)
    }
    for (let i = g.children.length - 1; i >= 0; i--) {
      const c = g.children[i]
      if (c instanceof THREE.Sprite) {
        const f = c.userData.float as FloatItem
        f.ttl -= dt
        f.y += dt * 1.0
        if (f.ttl <= 0) {
          g.remove(c)
          continue
        }
        c.position.set(f.x, f.y, f.z)
        ;(c.material as THREE.SpriteMaterial).opacity = Math.min(1, (f.ttl / f.max) * 1.6)
      } else {
        c.userData.ttl -= dt * 2.3
        if (c.userData.ttl <= 0) {
          g.remove(c)
          continue
        }
        const k = 1 - c.userData.ttl
        c.scale.setScalar(0.5 + k * c.userData.grow)
        const mat = (c as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined
        if (mat) mat.opacity = (1 - k) * 0.9
      }
    }
  })
  return (
    <group
      ref={(el) => {
        if (el) sceneState.fxGroup = el
      }}
    />
  )
}

function CameraRig({ sceneState, reduceMotion }: { sceneState: CombatSceneState; reduceMotion: boolean }) {
  const { camera } = useThree()
  useFrame(() => {
    if (sceneState.shake > 0.001) {
      sceneState.shake = Math.max(0, sceneState.shake - 0.05)
      const s = reduceMotion ? sceneState.shake * 0.25 : sceneState.shake
      camera.position.set((Math.random() - 0.5) * s * 0.24, 5.3 + (Math.random() - 0.5) * s * 0.2, 5.9)
    } else camera.position.set(0, 5.3, 5.9)
    camera.lookAt(0, 0.2, -0.5)
  })
  return null
}

/* ── helpers para CombatScreen ── */
export function makeSceneFromBattle(battle: Battle, withBoss: boolean, dragon: string, fieldSaga: string): CombatSceneState {
  const scene = new CombatSceneState()
  scene.fieldSaga = fieldSaga
  for (const u of battle.snapshotUnits()) {
    const def = CARD_BY_ID[u.id]
    const faceKey = `${u.id}|${u.stars}|${Math.max(u.hp, u.hpMax)}`
    cardFaceTexture(u.id, u.stars, u.atq, Math.max(u.hp, u.hpMax))
    scene.units.set(u.uid, {
      uid: u.uid,
      id: u.id,
      x: slotX(u.slot),
      z: slotZ(u.side, u.slot),
      y: 0,
      tx: slotX(u.slot),
      tz: slotZ(u.side, u.slot),
      jumpT: 0,
      jumpDur: 0.5,
      jumpFrom: { x: 0, z: 0 },
      jumpTo: { x: 0, z: 0 },
      arcH: 1.1,
      hp: u.hp,
      hpMax: Math.max(u.hp, u.hpMax),
      shield: u.shield,
      dead: false,
      deadT: 0,
      flash: 0,
      burn: 0,
      hex: SAGAS[def?.saga || 'NEU']?.hex || '#a89a86',
      faceKey,
      isStar: u.stars > 0,
      side: u.side,
    })
  }
  if (withBoss && battle.boss) {
    const b = battle.boss
    scene.boss.active = true
    scene.boss.dragon = dragon
    scene.boss.st = 1
    scene.boss.headHp = b.parts.head
    scene.boss.headMax = b.partsMax.head
    scene.boss.wingsHp = b.parts.wings
    scene.boss.wingsMax = b.partsMax.wings
    scene.boss.heartHp = b.parts.heart
    scene.boss.heartMax = b.partsMax.heart
  }
  return scene
}

export function spawnFloat(scene: CombatSceneState, x: number, y: number, z: number, text: string, color: string, dur = 1.1) {
  scene.floats.push({ x, y, z, text, color, ttl: dur, max: dur })
}

export function spawnImpact(scene: CombatSceneState, x: number, z: number, hex: string, big = false) {
  scene.impacts.push({ x, z, hex, big })
}

export function addSceneUnit(scene: CombatSceneState, uid: string, id: string, side: 'ally' | 'enemy', slot: number) {
  const def = CARD_BY_ID[id]
  const faceKey = `${id}|0|${def?.hp || 3}`
  cardFaceTexture(id, 0, def?.atq || 2, def?.hp || 3)
  scene.units.set(uid, {
    uid,
    id,
    x: slotX(slot),
    z: slotZ(side, slot),
    y: 0,
    tx: slotX(slot),
    tz: slotZ(side, slot),
    jumpT: 0,
    jumpDur: 0.5,
    jumpFrom: { x: 0, z: 0 },
    jumpTo: { x: 0, z: 0 },
    arcH: 0.8,
    hp: def?.hp || 3,
    hpMax: def?.hp || 3,
    shield: 0,
    dead: false,
    deadT: 0,
    flash: 0,
    burn: 0,
    hex: SAGAS[def?.saga || 'ESP']?.hex || '#4fae62',
    faceKey,
    isStar: false,
    side,
  })
}

export { partPos, slotX, slotZ }
