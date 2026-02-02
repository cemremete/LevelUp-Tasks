const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

let io = null;

function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  // auth middleware for socket connections
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      // allow anonymous connections for public leaderboard
      socket.userId = null;
      return next();
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.userId;
      socket.username = decoded.username;
      next();
    } catch (err) {
      // console.log('Socket auth failed:', err.message);
      socket.userId = null;
      next();
    }
  });

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id} (user: ${socket.userId || 'anonymous'})`);

    // join personal room if authenticated
    if (socket.userId) {
      socket.join(`user:${socket.userId}`);
    }

    // join leaderboard room
    socket.on('join_leaderboard', () => {
      socket.join('leaderboard');
      // console.log(`${socket.id} joined leaderboard room`);
    });

    socket.on('leave_leaderboard', () => {
      socket.leave('leaderboard');
    });

    // handle task completion from client
    socket.on('task_completed', (data) => {
      // this is mostly handled via REST api but we can broadcast here too
      if (socket.userId) {
        io.to('leaderboard').emit('leaderboard_updated');
      }
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
}

function getIO() {
  return io;
}

// helper to emit to specific user
function emitToUser(userId, event, data) {
  if (io) {
    io.to(`user:${userId}`).emit(event, data);
  }
}

// helper to broadcast to all
function broadcast(event, data) {
  if (io) {
    io.emit(event, data);
  }
}

module.exports = {
  initSocket,
  getIO,
  emitToUser,
  broadcast
};
