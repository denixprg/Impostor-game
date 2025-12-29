const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Servir estáticos
app.use(express.static(path.join(__dirname, 'public')));

// ===== LISTAS DE PALABRAS SIN PISTA (CLÁSICO / OCULTO) POR DIFICULTAD =====
// FÁCIL: palabras muy relacionadas
const classicEasySets = [
  { citizen: 'playa', citizen2: 'playa', impostor: 'piscina' },
  { citizen: 'coche', citizen2: 'coche', impostor: 'moto' },
  { citizen: 'pizza', citizen2: 'pizza', impostor: 'hamburguesa' },
  { citizen: 'perro', citizen2: 'perro', impostor: 'gato' },
  { citizen: 'fútbol', citizen2: 'fútbol', impostor: 'baloncesto' },
  { citizen: 'café', citizen2: 'café', impostor: 'té' },
  { citizen: 'montaña', citizen2: 'montaña', impostor: 'colina' },
  { citizen: 'cine', citizen2: 'cine', impostor: 'teatro' },
  { citizen: 'avión', citizen2: 'avión', impostor: 'tren' },
  { citizen: 'camisa', citizen2: 'camisa', impostor: 'sudadera' },
  { citizen: 'supermercado', citizen2: 'supermercado', impostor: 'mercado' },
  { citizen: 'helado', citizen2: 'helado', impostor: 'tarta' },
  { citizen: 'sol', citizen2: 'sol', impostor: 'luna' },
  { citizen: 'Madrid', citizen2: 'Madrid', impostor: 'Barcelona' },
  { citizen: 'manzana', citizen2: 'manzana', impostor: 'pera' },
  { citizen: 'botella', citizen2: 'botella', impostor: 'vaso' },
  { citizen: 'jardín', citizen2: 'jardín', impostor: 'parque' },
  { citizen: 'chocolate', citizen2: 'chocolate', impostor: 'vainilla' },
  { citizen: 'arroz', citizen2: 'arroz', impostor: 'pasta' },
  { citizen: 'playa', citizen2: 'playa', impostor: 'chiringuito' },
  { citizen: 'móvil', citizen2: 'móvil', impostor: 'tablet' },
  { citizen: 'zapato', citizen2: 'zapato', impostor: 'bota' },
  { citizen: 'pan', citizen2: 'pan', impostor: 'bollería' },
  { citizen: 'playa', citizen2: 'playa', impostor: 'sombrilla' },
  { citizen: 'perro', citizen2: 'perro', impostor: 'cachorro' },
  { citizen: 'playa', citizen2: 'playa', impostor: 'arena' },
  { citizen: 'bolso', citizen2: 'bolso', impostor: 'mochila' },
  { citizen: 'policía', citizen2: 'policía', impostor: 'guardia civil' },
  { citizen: 'cama', citizen2: 'cama', impostor: 'colchón' },
  { citizen: 'escalera', citizen2: 'escalera', impostor: 'ascensor' }
];

// MEDIA: pool de palabras
const userMediumWords = [
  "factotum",
  "monegros",
  "jamón",
  "impostor",
  "mesa de cristal",
  "rapi",
  "calimocho",
  "fary",
  "tetas",
  "jarrón",
  "rabo",
  "droga",
  "papa noel",
  "gabete",
  "balón",
  "ludópata",
  "cemento",
  "cuarto",
  "falete",
  "huerto",
  "gallinas",
  "la que se avecina",
  "erika",
  "rumana",
  "pajas locas",
  "covid",
  "pinos",
  "rayao",
  "cabezo",
  "spinner",
  "petardo",
  "madrid",
  "desubique",
  "navidad",
  "tik tok",
  "cerda",
  "piscina",
  "desinfectante",
  "pototo",
  "ciclismo",
  "tiroteo",
  "gitano"
];

const normalMediumWords = [
  "árbol","coche","montaña","río","ventana","ordenador","libro","silla","mesa","puerta",
  "lluvia","sol","nube","mar","playa","camino","puente","edificio","ciudad","pueblo",
  "bosque","jardín","parque","escuela","universidad","avión","tren","barco","bicicleta","moto",
  "reloj","calendario","mochila","maleta","cámara","foto","vídeo","radio","televisión","pantalla",
  "teclado","ratón","altavoz","auriculares","teléfono","móvil","tablet","wifi","internet","correo",
  "café","té","leche","agua","pan","queso","arroz","pasta","pizza","ensalada",
  "helado","tarta","galleta","chocolate","vainilla","fresa","limón","naranja","manzana","pera",
  "plátano","sandía","melón","uva","tomate","lechuga","zanahoria","cebolla","patata","pimiento",
  "aceite","sal","azúcar","miel","vinagre","mostaza","ketchup","mayonesa","salsa"
];

const mediumWordPool = [
  ...userMediumWords,
  ...normalMediumWords
];

// DIFÍCIL: conexión lejana pero realista (Opción C)
const classicHardSets = [
  { citizen: 'playa', citizen2: 'playa', impostor: 'biblioteca' },
  { citizen: 'perro', citizen2: 'perro', impostor: 'aeropuerto' },
  { citizen: 'pizza', citizen2: 'pizza', impostor: 'volcán' },
  { citizen: 'coche', citizen2: 'coche', impostor: 'sandía' },
  { citizen: 'montaña', citizen2: 'montaña', impostor: 'sofá' },
  { citizen: 'lápiz', citizen2: 'lápiz', impostor: 'flecha' },
  { citizen: 'tren', citizen2: 'tren', impostor: 'serpiente' },
  { citizen: 'hospital', citizen2: 'hospital', impostor: 'fábrica' },
  { citizen: 'helado', citizen2: 'helado', impostor: 'nube' },
  { citizen: 'teléfono', citizen2: 'teléfono', impostor: 'océano' },
  { citizen: 'ratón', citizen2: 'ratón', impostor: 'avión' },
  { citizen: 'cámara', citizen2: 'cámara', impostor: 'pepino' },
  { citizen: 'planta', citizen2: 'planta', impostor: 'cargador' },
  { citizen: 'arco iris', citizen2: 'arco iris', impostor: 'teclado' },
  { citizen: 'excavadora', citizen2: 'excavadora', impostor: 'tostadora' },
  { citizen: 'circo', citizen2: 'circo', impostor: 'hospital' },
  { citizen: 'guitarra', citizen2: 'guitarra', impostor: 'gamba' },
  { citizen: 'taxi', citizen2: 'taxi', impostor: 'naranja' },
  { citizen: 'volcán', citizen2: 'volcán', impostor: 'estufa' },
  { citizen: 'chimenea', citizen2: 'chimenea', impostor: 'tren' },
  { citizen: 'radar', citizen2: 'radar', impostor: 'búho' },
  { citizen: 'diente', citizen2: 'diente', impostor: 'montaña' },
  { citizen: 'lluvia', citizen2: 'lluvia', impostor: 'ducha' },
  { citizen: 'dragón', citizen2: 'dragón', impostor: 'helicóptero' },
  { citizen: 'noria', citizen2: 'noria', impostor: 'moneda' },
  { citizen: 'castillo', citizen2: 'castillo', impostor: 'tarjeta SIM' },
  { citizen: 'frigorífico', citizen2: 'frigorífico', impostor: 'invierno' },
  { citizen: 'globo', citizen2: 'globo', impostor: 'luna' },
  { citizen: 'martillo', citizen2: 'martillo', impostor: 'trueno' },
  { citizen: 'desierto', citizen2: 'desierto', impostor: 'horno' }
];

// TUS PALABRAS PERSONALIZADAS (se añaden SIEMPRE a cualquier dificultad)
const classicUserSets = [
  { citizen: 'Fary', citizen2: 'Fary', impostor: 'Gitano' },
  { citizen: 'Lokero', citizen2: 'Lokero', impostor: 'Merro' },
  { citizen: 'Cuatri', citizen2: 'Cuatri', impostor: 'Moto' },
  { citizen: 'Paco cabras', citizen2: 'Paco cabras', impostor: 'Granja' },
  { citizen: 'Okupacion', citizen2: 'Okupacion', impostor: 'Moro' },
  { citizen: 'Ospiciono', citizen2: 'Ospiciono', impostor: 'Cipotegato' },
  { citizen: 'Jhon pye', citizen2: 'Jhon pye', impostor: 'Bala negra' },
  { citizen: 'Gallos', citizen2: 'Gallos', impostor: 'Granja' }
];

function getClassicSetForDifficulty(diff) {
  if (diff === 'medium') {
    const word = getRandomItem(mediumWordPool);
    return { citizen: word, citizen2: word, impostor: word };
  }

  let base;
  switch (diff) {
    case 'easy':
      base = classicEasySets;
      break;
    case 'hard':
      base = classicHardSets;
      break;
    default:
      base = classicEasySets;
  }
  const combined = base.concat(classicUserSets);
  return getRandomItem(combined);
}

// ===== MODOS CON PISTA Y GRUPOS =====
const hintSets = [
  { citizen: 'playa', impostor: 'piscina', hint: 'verano' },
  { citizen: 'cine', impostor: 'teatro', hint: 'pantalla' },
  { citizen: 'café', impostor: 'té', hint: 'taza' },
  { citizen: 'pizza', impostor: 'hamburguesa', hint: 'fast food' },
  { citizen: 'perro', impostor: 'gato', hint: 'mascota' },
  { citizen: 'avión', impostor: 'tren', hint: 'viaje' },
  { citizen: 'biblioteca', impostor: 'librería', hint: 'libros' },
  { citizen: 'supermercado', impostor: 'mercado', hint: 'compras' },
  { citizen: 'fútbol', impostor: 'baloncesto', hint: 'deporte' },
  { citizen: 'camisa', impostor: 'sudadera', hint: 'ropa' }
];

const groups3Sets = [
  { words: ['playa', 'montaña', 'ciudad'] },
  { words: ['café', 'té', 'zumo'] },
  { words: ['perro', 'gato', 'pájaro'] },
  { words: ['pizza', 'hamburguesa', 'tacos'] },
  { words: ['Netflix', 'HBO', 'Disney+'] },
  { words: ['Madrid', 'Barcelona', 'Valencia'] },
  { words: ['avión', 'tren', 'barco'] },
  { words: ['camisa', 'sudadera', 'chaqueta'] },
  { words: ['coche', 'moto', 'bicicleta'] },
  { words: ['helado', 'tarta', 'galleta'] },
  { words: ['dafne', 'Guarrilla', 'Reyes'] }
];

// ===== ESTADO DE LA PARTIDA (única sala) =====
let hostId = null;
let players = []; // { id, name, isImpostor }
let currentRound = 0;
let lastImpostors = []; // para modo multiImpostors
let lastMode = null;

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

io.on('connection', (socket) => {
  console.log('Cliente conectado:', socket.id);

  // Registrar host (solo uno)
  socket.on('registerHost', () => {
    hostId = socket.id;
    players = [];
    currentRound = 0;
    lastImpostors = [];
    lastMode = null;
    console.log('Host registrado:', hostId);
    socket.emit('hostRegistered');
  });

  // Unirse como jugador
  socket.on('joinAsPlayer', ({ playerName }) => {
    if (!playerName || typeof playerName !== 'string') {
      socket.emit('errorMessage', { message: 'Nombre no válido.' });
      return;
    }

    const already = players.find(p => p.id === socket.id);
    if (already) {
      socket.emit('errorMessage', { message: 'Ya estás unido a la partida.' });
      return;
    }

    const newPlayer = {
      id: socket.id,
      name: playerName.trim(),
      isImpostor: false
    };
    players.push(newPlayer);

    socket.emit('joinedAsPlayer');

    if (hostId) {
      io.to(hostId).emit('playerListUpdate', { players });
    }
  });

  // El jugador abandona voluntariamente
  socket.on('leaveGame', () => {
    players = players.filter(p => p.id !== socket.id);
    if (hostId) {
      io.to(hostId).emit('playerListUpdate', { players });
    }
  });

  // Empezar ronda
  socket.on('startGame', ({ mode, difficulty }) => {
    if (socket.id !== hostId) {
      socket.emit('errorMessage', { message: 'Solo el host puede iniciar la ronda.' });
      return;
    }

    if (players.length < 2) {
      socket.emit('errorMessage', { message: 'Necesitas al menos 2 jugadores.' });
      return;
    }

    const diff = difficulty || 'medium';
    currentRound += 1;
    lastImpostors = [];
    lastMode = mode || null;

    // Elegir set seg?n modo
    let set;
    if (mode === 'hint') {
      set = getRandomItem(hintSets);
    } else if (mode === 'groups3') {
      // IMPORTANTE: grupos3 usa su propia lista
      set = getRandomItem(groups3Sets);
    } else {
      // classic, hidden, multiImpostors, etc ? usan las listas cl?sicas por dificultad
      set = getClassicSetForDifficulty(diff);
    }

    // Orden de turnos
    const shuffledForTurns = [...players].sort(() => Math.random() - 0.5);
    const turnOrder = shuffledForTurns.map(p => p.name);
    io.emit('turnOrder', { order: turnOrder });

    // Mapa id -> posici?n (1, 2, 3...)
    const turnPositionById = new Map();
    shuffledForTurns.forEach((p, idx) => {
      turnPositionById.set(p.id, idx + 1);
    });

    io.emit('roundStarted', { roundNumber: currentRound });

    // Decidir impostores
    let singleImpostorIndex = null;
    const impostorIds = new Set();

    if (mode === 'classic' || mode === 'hidden' || mode === 'hint') {
      singleImpostorIndex = Math.floor(Math.random() * players.length);
    }

    if (mode === 'multiImpostors') {
      // n?mero aleatorio de impostores entre 1 y la mitad del grupo (como m?nimo 1)
      const maxImpostors = Math.max(1, Math.floor(players.length / 2));
      const count = Math.floor(Math.random() * maxImpostors) + 1; // 1..maxImpostors
      const shuffled = [...players].sort(() => Math.random() - 0.5);
      for (let i = 0; i < count; i++) {
        impostorIds.add(shuffled[i].id);
      }
      lastImpostors = shuffled.slice(0, count);
      lastMode = 'multiImpostors';
    }

    players.forEach((player, index) => {
      let isImpostor = false;
      let word;
      let showRole;

      if (mode === 'classic') {
        // 1 impostor, lo sabe, sin palabra
        isImpostor = index === singleImpostorIndex;
        if (isImpostor) {
          word = '';
          showRole = true;
        } else {
          word = set.citizen;
          showRole = false;
        }
      } else if (mode === 'hidden') {
        // 1 impostor, NO lo sabe, s? tiene palabra distinta
        isImpostor = index === singleImpostorIndex;
        word = isImpostor ? set.impostor : set.citizen2;
        showRole = false;
      } else if (mode === 'hint') {
        // 1 impostor, lo sabe, recibe la pista
        isImpostor = index === singleImpostorIndex;
        if (isImpostor) {
          word = set.hint;
          showRole = true;
        } else {
          word = set.citizen;
          showRole = false;
        }
      } else if (mode === 'multiImpostors') {
        // Varios impostores, sin palabra, nadie sabe cu?ntos hay
        isImpostor = impostorIds.has(player.id);
        if (isImpostor) {
          word = '';
          showRole = false; // ni siquiera ve que es impostor
        } else {
          word = set.citizen;
          showRole = false;
        }
      } else if (mode === 'groups3') {
        // 3 grupos, no hay impostor, cada uno recibe una de las 3 palabras
        const groupIndex = index % 3;
        const wordsArray = set.words;
        const safeIndex = groupIndex % wordsArray.length;
        word = wordsArray[safeIndex];
        isImpostor = false;
        showRole = false;
      } else {
        // Fallback al cl?sico
        isImpostor = index === singleImpostorIndex;
        if (isImpostor) {
          word = set.impostor;
          showRole = true;
        } else {
          word = set.citizen;
          showRole = false;
        }
      }

      // Enviar a cada jugador su posici?n en el turno
      const position = turnPositionById.get(player.id);
      if (position != null) {
        io.to(player.id).emit('turnPosition', {
          position,
          total: players.length
        });
      }

      io.to(player.id).emit('secretInfo', {
        word,
        showRole,
        isImpostor
      });
    });
  });

  // Finalizar partida
  socket.on('endGame', () => {
    if (socket.id !== hostId) {
      socket.emit('errorMessage', { message: 'Solo el host puede finalizar la partida.' });
      return;
    }

    // Si el último modo fue multiImpostors, enviar resumen al host
    if (lastMode === 'multiImpostors' && hostId && lastImpostors.length > 0) {
      const names = lastImpostors.map(p => p.name);
      io.to(hostId).emit('impostorSummary', {
        count: names.length,
        names
      });
    }

    hostId = null;
    players = [];
    currentRound = 0;
    lastImpostors = [];
    lastMode = null;
    io.emit('gameEnded');
  });

  // Desconexiones físicas
  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);

    if (socket.id === hostId) {
      hostId = null;
      players = [];
      currentRound = 0;
      lastImpostors = [];
      lastMode = null;
      io.emit('gameEnded');
    } else {
      players = players.filter(p => p.id !== socket.id);
      if (hostId) {
        io.to(hostId).emit('playerListUpdate', { players });
      }
    }
  });
});

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
