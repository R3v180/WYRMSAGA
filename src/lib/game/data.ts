// WYRMSAGA — catálogo v1 (doc 06). Nombres, stats y habilidades = fuente de verdad.
import type { CardDef, DragonDef, HeroDef, RelicDef, SigilDef, SpellDef, SagaId } from './types'

export const RULES_VERSION = 'wyrmsaga-v1.0'

export const SAGAS: Record<
  SagaId,
  { nameEs: string; nameEn: string; kwEs: string; kwEn: string; kw: string; hex: string; hex2: string; dragon: string }
> = {
  BRA: { nameEs: 'Casa Brasa', nameEn: 'Brasa House', kwEs: 'Ardor', kwEn: 'Blaze', kw: 'ardor', hex: '#e2543b', hex2: '#ffb35c', dragon: 'Ignarax' },
  ESC: { nameEs: 'Orden Escarcha', nameEn: 'Frost Order', kwEs: 'Helada', kwEn: 'Chill', kw: 'helada', hex: '#5fb7e8', hex2: '#d9f2ff', dragon: 'Glaciarion' },
  ESP: { nameEs: 'Pacto Espina', nameEn: 'Thorn Pact', kwEs: 'Brote', kwEn: 'Bloom', kw: 'brote', hex: '#4fae62', hex2: '#d9c26a', dragon: 'Verdaroth' },
  TOR: { nameEs: 'Cónclave Tormenta', nameEn: 'Storm Conclave', kwEs: 'Cadena', kwEn: 'Chain', kw: 'cadena', hex: '#9a6cf0', hex2: '#6ee7f0', dragon: 'Tempestrix' },
  OSA: { nameEs: 'Legión Osaria', nameEn: 'Osseous Legion', kwEs: 'Eco', kwEn: 'Echo', kw: 'eco', hex: '#7fd8c2', hex2: '#b9a6e8', dragon: 'Morthadar' },
  ORO: { nameEs: 'Gremio Áureo', nameEn: 'Golden Guild', kwEs: 'Botín', kwEn: 'Loot', kw: 'botin', hex: '#e8b23c', hex2: '#e86a3c', dragon: 'Aurumbra' },
  NEU: { nameEs: 'Neutrales', nameEn: 'Neutrals', kwEs: '—', kwEn: '—', kw: '', hex: '#a89a86', hex2: '#d8cbb8', dragon: '' },
  FIN: { nameEs: 'El Eclipse', nameEn: 'The Eclipse', kwEs: '—', kwEn: '—', kw: '', hex: '#2b2340', hex2: '#e8b23c', dragon: 'Eclipsa' },
}

function C(
  id: string,
  saga: SagaId,
  rarity: CardDef['rarity'],
  cost: number,
  atq: number,
  hp: number,
  role: CardDef['role'],
  ability: CardDef['ability'],
  nameEs: string,
  nameEn: string,
  loreEs: string,
  loreEn: string,
): CardDef {
  return { id, saga, rarity, cost, atq, hp, role, ability, nameEs, nameEn, loreEs, loreEn }
}

export const CARDS: CardDef[] = [
  // ─── Casa Brasa ───
  C('BRA_C01', 'BRA', 'C', 3, 2, 3, 'DPS', { onDeath: [{ t: 'dmgNearest', n: 1 }] }, 'Imp de Ceniza', 'Cinder Imp', 'Nace de las ascuas de la forja; muerte suya, chispa para ti.', 'Born from forge embers; its death is a spark for you.'),
  C('BRA_C02', 'BRA', 'C', 3, 1, 5, 'Tanque', { onAttacked: [{ t: 'burnAttacker', n: 1 }] }, 'Salamandra de Lava', 'Lava Salamander', 'Su piel rezuma magma: acariciarla sale caro.', 'Its skin seeps magma; petting it comes at a price.'),
  C('BRA_C03', 'BRA', 'R', 4, 4, 4, 'DPS', { onJump: [{ t: 'firstJumpAtq', n: 2 }] }, 'Lancero Brasero', 'Ember Lancer', 'El primer lance siempre arde más.', 'The first thrust always burns brightest.'),
  C('BRA_C04', 'BRA', 'R', 4, 3, 6, 'Pesada', { onJump: [{ t: 'wave', pct: 25 }] }, 'Forjador', 'Forgekeeper', 'Cada golpe suyo retiembla en el yunque.', 'Every blow of his rings again on the anvil.'),
  C('BRA_C05', 'BRA', 'E', 5, 5, 5, 'Soporte', { aura: [{ t: 'atqAdjacent', n: 1 }] }, 'Piromante', 'Pyromancer', 'El fuego que guía también calienta a los suyos.', 'The fire that guides also warms its own.'),
  C('BRA_C06', 'BRA', 'E', 5, 6, 5, 'DPS', { target: 'lowest' }, 'Sabueso Volcánico', 'Volcanic Hound', 'Huele la herida más débil desde la otra orilla.', 'It smells the weakest wound from the far shore.'),
  C('BRA_C07', 'BRA', 'E', 5, 4, 8, 'Tanque', { aura: [{ t: 'atqSaga', saga: 'BRA', n: 1 }] }, 'Comandante Brasa', 'Brasa Commander', 'Su sola presencia enciende a la Casa.', 'Its mere presence sets the House ablaze.'),
  C('BRA_C08', 'BRA', 'D', 6, 8, 10, 'Pesada', { onJump: [{ t: 'breath', n: 3, s: 2 }], replaceJump: true }, 'Dragón Joven Brasa', 'Brasa Young Dragon', 'Aún no es colosal, pero ya escupe como uno.', 'Not colossal yet, but it spits like one.'),
  // ─── Orden Escarcha ───
  C('ESC_C01', 'ESC', 'C', 3, 2, 3, 'Soporte', { onAttacked: [{ t: 'delayAttacker', s: 1 }] }, 'Búho de Nieve', 'Snow Owl', 'Quien lo golpea respira hielo un instante.', 'Whoever strikes it breathes ice for a moment.'),
  C('ESC_C02', 'ESC', 'C', 3, 3, 3, 'DPS', { onJump: [{ t: 'ifFirstAtq', n: 1 }] }, 'Zorro Ártico', 'Arctic Fox', 'Si ataca primero, la ventaja es suya.', 'If it strikes first, the edge is theirs.'),
  C('ESC_C03', 'ESC', 'R', 4, 2, 7, 'Tanque', { onEnter: [{ t: 'shieldSelf', n: 2 }] }, 'Centinela de Escarcha', 'Frost Sentinel', 'El escudo se forma con el primer vaho.', 'The shield forms with the first breath of mist.'),
  C('ESC_C04', 'ESC', 'R', 4, 5, 5, 'Pesada', { onJump: [{ t: 'wave', pct: 20 }] }, 'Cazador Yeti', 'Yeti Hunter', 'Su carga despeja la ladera entera.', 'Its charge clears the whole slope.'),
  C('ESC_C05', 'ESC', 'E', 5, 5, 4, 'DPS', { onJump: [{ t: 'pierce', n: 1 }] }, 'Arquera Blanca', 'White Archer', 'Sus flechas no conocen escudo.', 'Her arrows know no shield.'),
  C('ESC_C06', 'ESC', 'E', 5, 6, 6, 'DPS', { onHit: [{ t: 'delayTarget', s: 2 }] }, 'Lobo Glacial', 'Glacial Wolf', 'Su mordedura deja el reloj del rival helado.', 'Its bite freezes the rival\u2019s clock.'),
  C('ESC_C07', 'ESC', 'E', 5, 3, 7, 'Soporte', { onEnter: [{ t: 'freezeEnemy', s: 1 }] }, 'Dama del Invierno', 'Winter Lady', 'Llega, mira, y algo deja de moverse.', 'She arrives, gazes, and something stops moving.'),
  C('ESC_C08', 'ESC', 'D', 6, 7, 11, 'Pesada', { onJump: [{ t: 'breathDelay', n: 4 }], replaceJump: true }, 'Dragón Joven Escarcha', 'Frost Young Dragon', 'Su aliento no mata: hace eterno el instante.', 'Its breath doesn\u2019t kill: it makes the moment eternal.'),
  // ─── Pacto Espina ───
  C('ESP_C01', 'ESP', 'C', 3, 1, 4, 'Soporte', { onEnter: [{ t: 'healAlly', n: 2 }] }, 'Brote Vivo', 'Living Sprout', 'Crece hacia quien lo necesita.', 'It grows toward whoever needs it.'),
  C('ESP_C02', 'ESP', 'C', 3, 2, 4, 'Soporte', { onJump: [{ t: 'healWounded', n: 2 }] }, 'Espíritu Ciervo', 'Deer Spirit', 'Salta y, al caer, brota una curación.', 'It leaps and, on landing, a healing blooms.'),
  C('ESP_C03', 'ESP', 'R', 4, 3, 5, 'Soporte', { onCombatStart: [{ t: 'hpSaga', saga: 'ESP', n: 3 }] }, 'Druida Errante', 'Wandering Druid', 'Camina y el bosque lo sigue.', 'It walks and the forest follows.'),
  C('ESP_C04', 'ESP', 'R', 4, 4, 6, 'Pesada', { onAttacked: [{ t: 'retaliate', n: 1 }] }, 'Jabalí de Espinas', 'Thorn Boar', 'Cada golpe recibido devuelve una espina.', 'Every blow received returns a thorn.'),
  C('ESP_C05', 'ESP', 'E', 5, 3, 10, 'Tanque', { onEnter: [{ t: 'tauntSelf' }], aura: [] }, 'Guardián Roble', 'Oak Guardian', 'El roble no esquiva: convence.', 'The oak doesn\u2019t dodge: it convinces.'),
  C('ESP_C06', 'ESP', 'E', 5, 6, 5, 'DPS', { onJump: [{ t: 'vsWounded', n: 2 }] }, 'Cazadora Espina', 'Thorn Huntress', 'Nunca persigue a quien sangra: le espera.', 'She never chases the bleeding: she waits.'),
  C('ESP_C07', 'ESP', 'E', 5, 5, 8, 'Pesada', { onDeath: [{ t: 'summonSprout', n: 2 }] }, 'Hidra del Pantano', 'Marsh Hydra', 'Córtala y el pantano responde.', 'Cut it and the marsh answers.'),
  C('ESP_C08', 'ESP', 'D', 6, 7, 12, 'Tanque', { onEnter: [{ t: 'summonSprout', n: 2 }] }, 'Dragón Joven Espina', 'Thorn Young Dragon', 'Donde pisa, el bosque se alista.', 'Where it lands, the forest enlists.'),
  // ─── Cónclave Tormenta ───
  C('TOR_C01', 'TOR', 'C', 3, 2, 2, 'DPS', { onHit: [{ t: 'chain', pct: 100, n: 1 }] }, 'Duende Nube', 'Cloud Sprite', 'Su chispa nunca viaja sola.', 'Its spark never travels alone.'),
  C('TOR_C02', 'TOR', 'C', 3, 3, 3, 'DPS', { onJump: [{ t: 'ifFirstAtq', n: 1 }] }, 'Gato Chispa', 'Spark Cat', 'El primer zarpazo trae tormenta.', 'The first swipe carries the storm.'),
  C('TOR_C03', 'TOR', 'R', 4, 3, 4, 'Soporte', { aura: [{ t: 'initiativeAdjacent', n: 1 }] }, 'Aprendiz Tormenta', 'Storm Apprentice', 'Acelera el pulso de quienes flanquean.', 'It quickens the pulse of those flanking it.'),
  C('TOR_C04', 'TOR', 'R', 4, 5, 3, 'DPS', { onCombatStart: [{ t: 'selfInitiative', n: 3 }] }, 'Halcón Trueno', 'Thunder Falcon', 'Antes del trueno, él ya está ahí.', 'Before the thunder, it is already there.'),
  C('TOR_C05', 'TOR', 'E', 5, 5, 5, 'DPS', { onHit: [{ t: 'chain', pct: 40 }] }, 'Hechicera Arco', 'Arc Sorceress', 'Su arco no dispara flechas: conductos.', 'Her bow fires no arrows: conduits.'),
  C('TOR_C06', 'TOR', 'E', 5, 4, 9, 'Pesada', { onEnter: [{ t: 'pushImmune' }] }, 'Gólem de Tormenta', 'Storm Golem', 'El rayo lo forjó; nada lo mueve.', 'Lightning forged it; nothing moves it.'),
  C('TOR_C07', 'TOR', 'E', 5, 6, 6, 'Soporte', { aura: [{ t: 'chainSaga', saga: 'TOR', pct: 30 }] }, 'Archimago', 'Archmage', 'Bajo su manto, todas las tormentas se hablan.', 'Under his mantle, all storms speak to each other.'),
  C('TOR_C08', 'TOR', 'D', 6, 8, 9, 'DPS', { onJump: [{ t: 'lightning3', n: 4 }], replaceJump: true }, 'Dragón Joven Tormenta', 'Storm Young Dragon', 'Un destino, tres golpeados.', 'One fate, three struck.'),
  // ─── Legión Osaria ───
  C('OSA_C01', 'OSA', 'C', 3, 2, 2, 'DPS', { onDeath: [{ t: 'atqRandomAlly', n: 1 }] }, 'Rata Ósea', 'Bone Rat', 'Su final alimenta a la Legión.', 'Its end feeds the Legion.'),
  C('OSA_C02', 'OSA', 'C', 3, 1, 4, 'Soporte', { onEnter: [{ t: 'shieldAlly', n: 1 }] }, 'Fantasma Linterna', 'Lantern Ghost', 'Una luz pequeña para la larga noche.', 'A small light for the long night.'),
  C('OSA_C03', 'OSA', 'R', 4, 3, 6, 'Tanque', { onDeath: [{ t: 'selfEcho', pct: 40 }] }, 'Soldado de Hueso', 'Bone Soldier', 'Juró caer dos veces.', 'It swore to fall twice.'),
  C('OSA_C04', 'OSA', 'R', 4, 3, 5, 'Soporte', { aura: [{ t: 'echoBoost', n: 10 }] }, 'Guardián de Tumbas', 'Tomb Warden', 'Sabe leer los últimos suspiros.', 'It knows how to read last breaths.'),
  C('OSA_C05', 'OSA', 'E', 5, 4, 5, 'DPS', { onEnter: [{ t: 'silenceEnemy', s: 1 }] }, 'Banshee', 'Banshee', 'Su lamento apaga magias ajenas.', 'Her wail snuffs out foreign magic.'),
  C('OSA_C06', 'OSA', 'E', 5, 6, 6, 'Pesada', { onJump: [{ t: 'wave', pct: 20 }] }, 'Corcel Óseo', 'Skeletal Steed', 'Embestida de ultratumba.', 'A charge from beyond.'),
  C('OSA_C07', 'OSA', 'E', 5, 5, 7, 'Soporte', { onDeath: [{ t: 'reviveCommon' }] }, 'Reina Liche', 'Lich Queen', 'La muerte, en su mesa, es negociable.', 'Death, at her table, is negotiable.'),
  C('OSA_C08', 'OSA', 'D', 6, 7, 10, 'Pesada', { onJump: [{ t: 'spectralBreath', n: 3 }], replaceJump: true }, 'Dragón Joven Osario', 'Osseous Young Dragon', 'Su aliento no es aire: son voces.', 'Its breath is not air: it is voices.'),
  // ─── Gremio Áureo ───
  C('ORO_C01', 'ORO', 'C', 3, 2, 2, 'DPS', { onSurvive: [{ t: 'goldSurvive', n: 1 }] }, 'Carterista', 'Cutpurse', 'Sobrevivir también es un oficio.', 'Surviving is also a trade.'),
  C('ORO_C02', 'ORO', 'C', 3, 1, 5, 'Tanque', { onSell: [{ t: 'goldSell', n: 1 }] }, 'Lagarto de Carga', 'Pack Lizard', 'Se despide con las bolsas llenas.', 'It says goodbye with full bags.'),
  C('ORO_C03', 'ORO', 'R', 4, 5, 3, 'DPS', { onDeath: [{ t: 'dmgAdjacentEnemies', n: 2 }] }, 'Goblin Bombardero', 'Bomber Goblin', 'Su última entrega es explosiva.', 'Its final delivery is explosive.'),
  C('ORO_C04', 'ORO', 'R', 4, 3, 7, 'Tanque', { onEnter: [{ t: 'shieldSelf', n: 2 }] }, 'Guardia de Caravana', 'Caravan Guard', 'Primera regla: proteger el cargamento.', 'First rule: protect the cargo.'),
  C('ORO_C05', 'ORO', 'E', 5, 4, 5, 'Soporte', { shop: [{ t: 'shopDiscount', n: 1 }] }, 'Zorro Mercader', 'Merchant Fox', 'Conoce el precio antes que tú.', 'It knows the price before you do.'),
  C('ORO_C06', 'ORO', 'E', 5, 6, 6, 'Pesada', { onCombatStart: [{ t: 'atqIfGold', n: 2, s: 10 }] }, 'Capitán Mercenario', 'Mercenary Captain', 'Su lealtad pesa diez monedas.', 'Its loyalty weighs ten coins.'),
  C('ORO_C07', 'ORO', 'E', 5, 4, 7, 'Soporte', { shop: [{ t: 'interestMax', n: 1 }] }, 'Maestra del Gremio', 'Guild Mistress', 'Ella firma los mejores contratos.', 'She signs the best contracts.'),
  C('ORO_C08', 'ORO', 'D', 6, 7, 10, 'Pesada', { onKill: [{ t: 'stealGold', n: 2 }] }, 'Dragón Joven Áureo', 'Golden Young Dragon', 'Mata, cobra, sonríe.', 'It kills, collects, smiles.'),
  // ─── Neutrales ───
  C('NEU_C01', 'NEU', 'C', 3, 2, 3, 'Soporte', { onEnter: [{ t: 'atqRandomAlly', n: 1 }] }, 'Bardo Errante', 'Wandering Bard', 'Una copla y el ánimo sube.', 'One verse and morale rises.'),
  C('NEU_C02', 'NEU', 'R', 4, 5, 4, 'DPS', { onAttacked: [{ t: 'retaliate', n: 1 }] }, 'Espadachín Viajero', 'Traveling Swordsman', 'Contesta cortés, pero contesta.', 'He answers politely, but he answers.'),
  C('NEU_C03', 'NEU', 'R', 4, 2, 5, 'Soporte', { onEnter: [{ t: 'healWounded', n: 3 }] }, 'Gnomo Herbolario', 'Herbalist Gnome', 'Su zurrón huele a bosque y a remedio.', 'His satchel smells of forest and remedy.'),
  C('NEU_C04', 'NEU', 'E', 5, 3, 9, 'Tanque', { onEnter: [{ t: 'firstHitShield', n: 2 }] }, 'Gárgola', 'Gargoyle', 'La piedra aprendió a aguantar.', 'Stone learned to endure.'),
  C('NEU_C05', 'NEU', 'E', 5, 6, 6, 'DPS', { target: 'flying' }, 'Grifo', 'Griffin', 'Ataca donde nadie mira: desde arriba.', 'It strikes where no one looks: from above.'),
  C('NEU_C06', 'NEU', 'E', 5, 5, 7, 'Pesada', { onJump: [{ t: 'vsBoss', n: 3 }] }, 'Veterano Mata-dragones', 'Veteran Dragonslayer', 'La cicatriz es un mapa de cacerías.', 'The scar is a map of hunts.'),
]

export const CARD_BY_ID: Record<string, CardDef> = Object.fromEntries(CARDS.map((c) => [c.id, c]))

export const HEROES: HeroDef[] = [
  { id: 'BRA_H1', saga: 'BRA', nameEs: 'Kaelith Forjajama', nameEn: 'Kaelith Flameforge', passive: { k: 'auraAtqSaga', saga: 'BRA', n: 1, descEs: 'Tus cartas Brasa tienen +1 ATQ.', descEn: 'Your Brasa cards gain +1 ATK.' }, active: { k: 'areaDmg', n: 4, descEs: '4 de daño en área pequeña (2 enemigos).', descEn: '4 damage in a small area (2 enemies).' }, loreEs: 'Forjó su fama con el martillo y su suerte con el fuego.', loreEn: 'She forged her fame with a hammer and her luck with fire.' },
  { id: 'BRA_H2', saga: 'BRA', nameEs: 'Rhogar Brazaceniza', nameEn: 'Rhogar Ashbrand', passive: { k: 'heavyPush', n: 1, descEs: 'Tus Pesadas empujan 1 casilla extra.', descEn: 'Your Heavies push 1 extra slot.' }, active: { k: 'shieldAlly', n: 4, descEs: 'Escudo 4 a un aliado.', descEn: 'Shield 4 to one ally.' }, loreEs: 'Donde él golpea, el suelo cambia de dueño.', loreEn: 'Where he strikes, the ground changes owners.' },
  { id: 'ESC_H1', saga: 'ESC', nameEs: 'Sylvara Cuervoblanco', nameEn: 'Sylvara Whitecrow', passive: { k: 'firstEnemyInitDown', n: 1, descEs: 'El primer enemigo tiene −1 iniciativa.', descEn: 'The first enemy has −1 initiative.' }, active: { k: 'freezeOne', n: 1, descEs: 'Congela 1 enemigo.', descEn: 'Freeze 1 enemy.' }, loreEs: 'Predijo tres inviernos y no falló ninguno.', loreEn: 'She predicted three winters and missed none.' },
  { id: 'ESC_H2', saga: 'ESC', nameEs: 'Ormund Ventisca', nameEn: 'Ormund Blizzard', passive: { k: 'tanksHp', n: 2, descEs: 'Tus Tanques tienen +2 PV.', descEn: 'Your Tanks gain +2 HP.' }, active: { k: 'shieldFront', n: 3, descEs: 'Escudo 3 a tu fila delantera.', descEn: 'Shield 3 to your front row.' }, loreEs: 'Su muro de escudos resistió unaavalanche entera.', loreEn: 'His shield wall held an entire avalanche.' },
  { id: 'ESP_H1', saga: 'ESP', nameEs: 'Tamsin Raíznegra', nameEn: 'Tamsin Blackroot', passive: { k: 'healsUp', n: 1, descEs: 'Tus curas hacen +1.', descEn: 'Your heals do +1.' }, active: { k: 'healOne', n: 5, descEs: 'Cura 5 a un aliado.', descEn: 'Heal 5 to one ally.' }, loreEs: 'Habla con raíces que recuerdan más que los elfos.', loreEn: 'She talks to roots that remember more than elves do.' },
  { id: 'ESP_H2', saga: 'ESP', nameEs: 'Fenrick Espina', nameEn: 'Fenrick Thorn', passive: { k: 'huntGold', n: 1, descEs: '+1 de oro si ganas la Cacería.', descEn: '+1 gold if you win the Hunt.' }, active: { k: 'summonSprout', n: 2, descEs: 'Invoca un brote 2/4.', descEn: 'Summons a 2/4 sprout.' }, loreEs: 'Le debe medio bosque y lo paga con creces.', loreEn: 'He owes the forest half its life and pays with interest.' },
  { id: 'TOR_H1', saga: 'TOR', nameEs: 'Isolde Clamatormentas', nameEn: 'Isolde Stormcaller', passive: { k: 'chainUp', n: 10, descEs: 'Tus efectos de Cadena son +10%.', descEn: 'Your Chain effects gain +10%.' }, active: { k: 'boltOne', n: 6, descEs: 'Rayo de 6 a uno.', descEn: '6-damage bolt to one target.' }, loreEs: 'La tormenta la llama por su nombre.', loreEn: 'The storm calls her by name.' },
  { id: 'TOR_H2', saga: 'TOR', nameEs: 'Magister Valdrik', nameEn: 'Magister Valdrik', passive: { k: 'rerollFirst', n: 1, descEs: 'El primer reroll de cada ronda cuesta −1.', descEn: 'The first reroll each round costs −1.' }, active: { k: 'extraJump', n: 1, descEs: 'Un aliado salta de inmediato.', descEn: 'One ally jumps immediately.' }, loreEs: 'Enseña al tiempo a repetirse.', loreEn: 'He teaches time to repeat itself.' },
  { id: 'OSA_H1', saga: 'OSA', nameEs: 'Mordecai Guardatumba', nameEn: 'Mordecai Tombkeeper', passive: { k: 'echoUp', n: 15, descEs: 'Tu Eco del caído hace +15%.', descEn: 'Your Echo of the Fallen gains +15%.' }, active: { k: 'reviveOne', n: 2, descEs: 'Revive 1 aliado con 2 PV.', descEn: 'Revive 1 ally with 2 HP.' }, loreEs: 'Guarda las tumbas y las llaves.', loreEn: 'He keeps the tombs and their keys.' },
  { id: 'OSA_H2', saga: 'OSA', nameEs: 'Lysandra Velada', nameEn: 'Lysandra the Veiled', passive: { k: 'supportsAtq', n: 1, descEs: 'Tus Soportes tienen +1 ATQ.', descEn: 'Your Supports gain +1 ATK.' }, active: { k: 'fearOne', n: 1, descEs: 'Un enemigo no salta en su próximo turno.', descEn: 'One enemy skips its next jump.' }, loreEs: 'Nadie recuerda su rostro; su rival, ni su turno.', loreEn: 'No one recalls her face; her rival, not even its turn.' },
  { id: 'ORO_H1', saga: 'ORO', nameEs: 'Grizzlebolt', nameEn: 'Grizzlebolt', passive: { k: 'incomeUp', n: 1, descEs: '+1 de oro en cada ingreso.', descEn: '+1 gold on each income.' }, active: { k: 'doubleInterest', n: 1, descEs: 'Duplica tu interés de esta ronda.', descEn: 'Double this round\u2019s interest.' }, loreEs: 'Cuenta monedas como otros cuentan ovejas.', loreEn: 'He counts coins the way others count sheep.' },
  { id: 'ORO_H2', saga: 'ORO', nameEs: 'Capitana Vesper', nameEn: 'Captain Vesper', passive: { k: 'atqIfGoldAura', n: 2, s: 8, descEs: 'Tus cartas tienen +2 ATQ si tienes ≥8 de oro.', descEn: 'Your cards gain +2 ATK if you hold ≥8 gold.' }, active: { k: 'stealShopCard', n: 1, descEs: 'Roba 1 carta de la tienda gratis.', descEn: 'Steal 1 shop card for free.' }, loreEs: 'Cobra por adelantado y por detrás.', loreEn: 'She charges upfront and behind.' },
]

export const HERO_BY_ID: Record<string, HeroDef> = Object.fromEntries(HEROES.map((h) => [h.id, h]))

export const SPELLS: SpellDef[] = [
  { id: 'SPL_01', cost: 2, nameEs: 'Bola de Fuego', nameEn: 'Fireball', descEs: '5 de daño a un enemigo.', descEn: '5 damage to one enemy.', eff: [{ t: 'dmgOne', n: 5 }], targeting: 'enemy' },
  { id: 'SPL_02', cost: 2, nameEs: 'Nova de Escarcha', nameEn: 'Frost Nova', descEs: 'Retrasa a todos los enemigos.', descEn: 'Delays all enemies.', eff: [{ t: 'delayAll', s: 2 }], targeting: 'allEnemies' },
  { id: 'SPL_03', cost: 1, nameEs: 'Flor Sanadora', nameEn: 'Healing Bloom', descEs: 'Cura 4 a un aliado.', descEn: 'Heal 4 to one ally.', eff: [{ t: 'healOne', n: 4 }], targeting: 'ally' },
  { id: 'SPL_04', cost: 2, nameEs: 'Cadena de Rayos', nameEn: 'Chain Lightning', descEs: '3/2/1 a tres objetivos.', descEn: '3/2/1 to three targets.', eff: [{ t: 'chainLightning', n: 3 }], targeting: 'enemy' },
  { id: 'SPL_05', cost: 2, nameEs: 'Invocar Espíritus', nameEn: 'Summon Spirits', descEs: 'Eco inmediato: 3 de daño.', descEn: 'Immediate echo: 3 damage.', eff: [{ t: 'spiritEcho', n: 3 }], targeting: 'none' },
  { id: 'SPL_06', cost: 1, nameEs: 'Lluvia de Oro', nameEn: 'Rain of Gold', descEs: '+2 de oro al final del combate.', descEn: '+2 gold at battle end.', eff: [{ t: 'goldEnd', n: 2 }], targeting: 'none' },
  { id: 'SPL_07', cost: 1, nameEs: 'Escudo de Luz', nameEn: 'Radiant Shield', descEs: 'Escudo 5 a un aliado.', descEn: 'Shield 5 to one ally.', eff: [{ t: 'shieldOne', n: 5 }], targeting: 'ally' },
  { id: 'SPL_08', cost: 3, nameEs: 'Meteorito', nameEn: 'Meteor', descEs: '8 de daño a un enemigo.', descEn: '8 damage to one enemy.', eff: [{ t: 'dmgOne', n: 8 }], targeting: 'enemy' },
  { id: 'SPL_09', cost: 2, nameEs: 'Distorsión', nameEn: 'Distortion', descEs: 'Un aliado salta ahora mismo.', descEn: 'One ally jumps right now.', eff: [{ t: 'jumpNow' }], targeting: 'ally' },
  { id: 'SPL_10', cost: 2, nameEs: 'Niebla Venenosa', nameEn: 'Poison Mist', descEs: '2 de daño y 2 de quemadura a todos.', descEn: '2 damage and 2 burn to all.', eff: [{ t: 'poisonAll', n: 2 }], targeting: 'allEnemies' },
  { id: 'SPL_11', cost: 1, nameEs: 'Grito de Guerra', nameEn: 'War Cry', descEs: '+2 ATQ a todos 1 salto.', descEn: '+2 ATK to all for 1 jump.', eff: [{ t: 'atqAll', n: 2 }], targeting: 'allAllies' },
  { id: 'SPL_12', cost: 3, nameEs: 'Llamada del Dragón', nameEn: 'Dragon\u2019s Call', descEs: '+4 ATQ a un Dragón joven 1 salto.', descEn: '+4 ATK to a Young Dragon for 1 jump.', eff: [{ t: 'atqDragonAlly', n: 4 }], targeting: 'dragonAlly' },
]

export const SPELL_BY_ID: Record<string, SpellDef> = Object.fromEntries(SPELLS.map((s) => [s.id, s]))

export const RELICS: RelicDef[] = [
  { id: 'REL_01', nameEs: 'Collar de Diente', nameEn: 'Fang Collar', descEs: '+1 ATQ a Dragones jóvenes.', descEn: '+1 ATK to Young Dragons.', k: 'dragonAtq', n: 1 },
  { id: 'REL_02', nameEs: 'Reloj de Arena', nameEn: 'Hourglass', descEs: '+1 pin de tienda.', descEn: '+1 shop pin.', k: 'extraPin', n: 1 },
  { id: 'REL_03', nameEs: 'Corona Doblada', nameEn: 'Bent Crown', descEs: 'Todos tus aliados +1 PV.', descEn: 'All allies gain +1 HP.', k: 'allHp', n: 1 },
  { id: 'REL_04', nameEs: 'Tomo Ancestral', nameEn: 'Ancestral Tome', descEs: '1 hechizo cuesta −1 (mín 1).', descEn: '1 spell costs −1 (min 1).', k: 'spellDiscount', n: 1 },
  { id: 'REL_05', nameEs: 'Cuerno de Guerra', nameEn: 'War Horn', descEs: 'Primer salto aliado +2 ATQ.', descEn: 'First allied jump +2 ATK.', k: 'firstJumpAtq', n: 2 },
  { id: 'REL_06', nameEs: 'Linterna Eterna', nameEn: 'Eternal Lantern', descEs: 'Altillo −1 de coste inicial.', descEn: 'Attic −1 initial cost.', k: 'atticDiscount', n: 1 },
  { id: 'REL_07', nameEs: 'Espejo Serpiente', nameEn: 'Serpent Mirror', descEs: 'Keyword nivel 2 con solo 3 cartas de saga.', descEn: 'Keyword level 2 with only 3 saga cards.', k: 'mirrorKeyword' },
  { id: 'REL_08', nameEs: 'Saco Rebosante', nameEn: 'Overflowing Sack', descEs: '+2 de oro inicial.', descEn: '+2 starting gold.', k: 'startGold', n: 2 },
  { id: 'REL_09', nameEs: 'Corazón de Cristal', nameEn: 'Crystal Heart', descEs: 'Una vez por combate: sobrevive a 0 PV con 1.', descEn: 'Once per battle: survive 0 HP with 1.', k: 'crystalHeart' },
  { id: 'REL_10', nameEs: 'Anillo Ojo-Dragón', nameEn: 'Dragon-Eye Ring', descEs: '+3 de daño en Cacería a la parte marcada.', descEn: '+3 damage on Hunts to the marked part.', k: 'huntMark', n: 3 },
  { id: 'REL_11', nameEs: 'Guantelete', nameEn: 'Gauntlet', descEs: 'Pesadas +1 ATQ.', descEn: 'Heavies +1 ATK.', k: 'heavyAtq', n: 1 },
  { id: 'REL_12', nameEs: 'Pluma de Tinta', nameEn: 'Ink Quill', descEs: '+1 reroll gratis por partida.', descEn: '+1 free reroll per run.', k: 'freeReroll', n: 1 },
]

export const RELIC_BY_ID: Record<string, RelicDef> = Object.fromEntries(RELICS.map((r) => [r.id, r]))

export const SIGILS: SigilDef[] = [
  { id: 'SIG_VINCULO', nameEs: 'Vínculo', nameEn: 'Bond', descEs: 'Ambas cartas comparten +1 ATQ.', descEn: 'Both cards share +1 ATK.', k: 'vinculo', n: 1 },
  { id: 'SIG_BASTION', nameEs: 'Bastión', nameEn: 'Bastion', descEs: 'Ambas cartas comparten +2 PV.', descEn: 'Both cards share +2 HP.', k: 'bastion', n: 2 },
  { id: 'SIG_CHISPA', nameEs: 'Chispa', nameEn: 'Spark', descEs: 'El primero que salte de las dos gana +2 ATQ ese salto.', descEn: 'Whichever jumps first gains +2 ATK that jump.', k: 'chispa', n: 2 },
  { id: 'SIG_ESPEJO', nameEs: 'Espejo', nameEn: 'Mirror', descEs: 'Si una muere, la otra gana escudo 3.', descEn: 'If one dies, the other gains shield 3.', k: 'espejo', n: 3 },
  { id: 'SIG_SAQUEO', nameEs: 'Saqueo', nameEn: 'Loot', descEs: 'Si ambas sobreviven al combate: +1 de oro.', descEn: 'If both survive the battle: +1 gold.', k: 'saqueo', n: 1 },
  { id: 'SIG_HELADA', nameEs: 'Helada menor', nameEn: 'Minor Frost', descEs: 'El enemigo que golpee a cualquiera queda retrasado.', descEn: 'Enemies striking either are delayed.', k: 'heladaMenor', s: 1 },
]

export const SIGIL_BY_ID: Record<string, SigilDef> = Object.fromEntries(SIGILS.map((s) => [s.id, s]))

// PV base de partes por dragón (ronda 3, ×1.0; escala en doc 05 §4)
export const DRAGONS: DragonDef[] = [
  { id: 'BRA', nameEs: 'Ignarax, Wyrm de la Forja', nameEn: 'Ignarax, Forge Wyrm', loreEs: 'Su aliento funde yunque, escudo y orgullo.', loreEn: 'Its breath melts anvil, shield and pride.', pattern: 'burn', parts: { head: 19, wings: 14, heart: 26 }, atk: 3, breathTargets: 3 },
  { id: 'ESC', nameEs: 'Glaciarion, Wyrm del Ventisquero', nameEn: 'Glaciarion, Blizzard Wyrm', loreEs: 'Cada aleteo adelanta el invierno un mes.', loreEn: 'Each wingbeat pulls winter a month closer.', pattern: 'freeze', parts: { head: 17, wings: 13, heart: 26 }, atk: 4, breathTargets: 2 },
  { id: 'ESP', nameEs: 'Verdaroth, Wyrm del Bosque Antiguo', nameEn: 'Verdaroth, Oldwood Wyrm', loreEs: 'La maleza pelea por él sin preguntar.', loreEn: 'The undergrowth fights for him unasked.', pattern: 'sprout', parts: { head: 18, wings: 14, heart: 26 }, atk: 4, breathTargets: 2 },
  { id: 'TOR', nameEs: 'Tempestrix, Wyrm de la Tormenta', nameEn: 'Tempestrix, Storm Wyrm', loreEs: 'Vuela entre rayos como si fueran escalones.', loreEn: 'It flies between bolts as if they were stairs.', pattern: 'chain', parts: { head: 16, wings: 13, heart: 27 }, atk: 3, breathTargets: 3 },
  { id: 'OSA', nameEs: 'Morthadar, Wyrm Osario', nameEn: 'Morthadar, Osseous Wyrm', loreEs: 'Roba ecos: los muertos le deben voces.', loreEn: 'It steals echoes: the dead owe it voices.', pattern: 'stealEcho', parts: { head: 17, wings: 14, heart: 27 }, atk: 4, breathTargets: 2 },
  { id: 'ORO', nameEs: 'Aurumbra, Wyrm del Tesoro', nameEn: 'Aurumbra, Hoard Wyrm', loreEs: 'Su lecho es moneda; su apetito, también.', loreEn: 'Its bed is coin; its appetite, too.', pattern: 'stealGold', parts: { head: 15, wings: 12, heart: 23 }, atk: 4, breathTargets: 2 },
  { id: 'FIN', nameEs: 'Eclipsa, Wyrm Ancestral', nameEn: 'Eclipsa, Ancestral Wyrm', loreEs: 'Cuando sus alas se cierran, caen las seis sagas.', loreEn: 'When its wings close, all six sagas fall.', pattern: 'eclipse', parts: { head: 20, wings: 16, heart: 29 }, atk: 5, breathTargets: 2 },
]

export const DRAGON_BY_ID: Record<string, DragonDef> = Object.fromEntries(DRAGONS.map((d) => [d.id, d]))

/** unidades invocadas (brote / eco espectral) */
export const SPROUT_ID = 'SPROUT'
export function sproutDef(side: 'ally' | 'enemy') {
  return {
    id: SPROUT_ID,
    saga: 'ESP' as SagaId,
    rarity: 'C' as const,
    cost: 1,
    atq: 2,
    hp: 3,
    role: 'Tanque' as const,
    ability: {},
    nameEs: side === 'ally' ? 'Brote aliado' : 'Brote hostil',
    nameEn: side === 'ally' ? 'Friendly Sprout' : 'Hostile Sprout',
    loreEs: 'El bosque responde.',
    loreEn: 'The forest answers.',
  }
}

export const RARITY_INFO: Record<string, { nameEs: string; nameEn: string; hex: string; atq?: number }> = {
  C: { nameEs: 'Común', nameEn: 'Common', hex: '#9aa0a6' },
  R: { nameEs: 'Rara', nameEn: 'Rare', hex: '#4fae62' },
  E: { nameEs: 'Épica', nameEn: 'Epic', hex: '#9a6cf0' },
  D: { nameEs: 'Dragón joven', nameEn: 'Young Dragon', hex: '#e2543b' },
  G: { nameEs: 'Dorada', nameEn: 'Golden', hex: '#e8b23c' },
}

export const ROLE_INFO: Record<string, { nameEs: string; nameEn: string; icon: string }> = {
  Tanque: { nameEs: 'Tanque', nameEn: 'Tank', icon: 'shield' },
  DPS: { nameEs: 'DPS', nameEn: 'DPS', icon: 'sword' },
  Soporte: { nameEs: 'Soporte', nameEn: 'Support', icon: 'heart' },
  Pesada: { nameEs: 'Pesada', nameEn: 'Heavy', icon: 'weight' },
  Unica: { nameEs: 'Única', nameEn: 'Unique', icon: 'crown' },
}

export function artPath(id: string): string {
  if (id.startsWith('SPROUT')) return '/art/esp/ESP_C01.png'
  const saga = id.slice(0, 3)
  if (id.includes('_H')) return `/art/heroes/${saga}/${id}.png`
  if (id.includes('_C')) return `/art/cards/${saga}/${id}.png`
  if (id.startsWith('SPL_')) return `/art/spells/${id}.png`
  if (id.startsWith('REL_')) return `/art/relics/${id}.png`
  if (id.includes('_B')) return `/art/bosses/${saga}/${id}.png`
  return '/art/ui/LOGO_01.png'
}

export function fieldPath(saga: string): string {
  return `/art/fields/${saga}_F1.png`
}
