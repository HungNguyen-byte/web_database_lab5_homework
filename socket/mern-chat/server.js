import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import jwt from 'jsonwebtoken';
import { Message } from './models/Message.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'));

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// middleware xác thực socket
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) return next(new Error("Authentication error"));

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return next(new Error("Authentication error"));
    socket.user = user;
    next();
  });
});

io.on('connection', (socket) => {
  console.log(`${socket.user.username} connected`);

  socket.on('joinRoom', (room) => {
    socket.join(room);
    socket.to(room).emit('userJoined', { user: socket.user.username });
  });

  socket.on('sendMessage', async ({ room, content }) => {
    const msg = await Message.create({ content, sender: socket.user._id, room });
    io.to(room).emit('newMessage', { ...msg.toObject(), senderName: socket.user.username });
  });

  socket.on('typing', (room) => {
    socket.to(room).emit('userTyping', { user: socket.user.username });
  });

  socket.on('disconnect', () => {
    console.log(`${socket.user.username} disconnected`);
  });
});

server.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
