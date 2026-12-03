// WYRMSAGA — Directo: mini-service socket.io (puerto 3003, doc 08 "Directo condicional")
// Salas por código: host crea, invitado se une; combate determinista en ambos clientes
// con la seed del servidor; timer de tienda 35 s.
import { Server } from 'socket.io'

type Player = {
  socketId: string
  nick: string
  ready: boolean
  boardLocked: boolean
}

type Room = {
  code: string
  host: Player
  guest: Player | null
  combatSeed: string
  round: number
  timer: ReturnType<typeof setInterval> | null
  timerValue: number
}

const rooms = new Map<string, Room>()

function code(): string {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let c = ''
  for (let i = 0; i < 5; i++) c += abc[Math.floor(Math.random() * abc.length)]
  return c
}

const io = new Server(3003, { cors: { origin: '*' }, transports: ['websocket', 'polling'] })

function startTimer(room: Room) {
  if (room.timer) clearInterval(room.timer)
  room.timerValue = 35
  io.to(room.code).emit('shop-timer', { s: room.timerValue })
  room.timer = setInterval(() => {
    room.timerValue--
    io.to(room.code).emit('shop-timer', { s: room.timerValue })
    if (room.timerValue <= 0) {
      if (room.timer) clearInterval(room.timer)
      room.timer = null
      // fin de fase de tienda: pedir tableros
      io.to(room.code).emit('lock-boards')
    }
  }, 1000)
}

io.on('connection', (socket) => {
  socket.on('host', () => {
    let c = code()
    while (rooms.has(c)) c = code()
    const room: Room = {
      code: c,
      host: { socketId: socket.id, nick: 'Anfitrión', ready: false, boardLocked: false },
      guest: null,
      combatSeed: 'directo-' + Math.random().toString(36).slice(2, 12),
      round: 1,
      timer: null,
      timerValue: 35,
    }
    rooms.set(c, room)
    socket.join(c)
    socket.emit('room-created', { code: c, combatSeed: room.combatSeed })
  })

  socket.on('join', ({ code: roomCode, nick }: { code: string; nick?: string }) => {
    const room = rooms.get((roomCode || '').toUpperCase())
    if (!room || room.guest) {
      socket.emit('error', { msg: 'invalid' })
      return
    }
    room.guest = { socketId: socket.id, nick: nick || 'Reto', ready: false, boardLocked: false }
    socket.join(room.code)
    io.to(room.code).emit('opponent-joined')
    socket.emit('joined', { code: room.code, combatSeed: room.combatSeed })
    startTimer(room)
  })

  socket.on('board-ready', ({ code: roomCode, snapshot }: { code: string; snapshot: unknown }) => {
    const room = rooms.get((roomCode || '').toUpperCase())
    if (!room) return
    const isHost = room.host.socketId === socket.id
    if (isHost) room.host.boardLocked = true
    else if (room.guest) room.guest.boardLocked = true
    socket.to(room.code).emit('opponent-board', { snapshot, fromHost: isHost })
    if (room.host.boardLocked && room.guest?.boardLocked) {
      io.to(room.code).emit('battle-start', { combatSeed: room.combatSeed, round: room.round })
      room.round++
      room.host.boardLocked = false
      if (room.guest) room.guest.boardLocked = false
    }
  })

  socket.on('next-round', ({ code: roomCode }: { code: string }) => {
    const room = rooms.get((roomCode || '').toUpperCase())
    if (!room) return
    if (room.round > 3) {
      io.to(room.code).emit('match-end')
      return
    }
    startTimer(room)
  })

  socket.on('leave-room', ({ code: roomCode }: { code: string }) => {
    leaveRoom(socket.id, roomCode)
  })

  socket.on('disconnect', () => {
    for (const [c, room] of rooms) {
      if (room.host.socketId === socket.id || room.guest?.socketId === socket.id) {
        io.to(c).emit('opponent-left')
        if (room.timer) clearInterval(room.timer)
        rooms.delete(c)
      }
    }
  })
})

function leaveRoom(socketId: string, roomCode?: string) {
  const c = (roomCode || '').toUpperCase()
  const room = rooms.get(c)
  if (!room) return
  if (room.host.socketId === socketId || room.guest?.socketId === socketId) {
    io.to(c).emit('opponent-left')
    if (room.timer) clearInterval(room.timer)
    rooms.delete(c)
  }
}

console.log('WYRMSAGA Directo · mini-service socket.io en :3003')
