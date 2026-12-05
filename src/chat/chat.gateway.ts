
import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

import { ConnectionRegistry } from '../connection/connection.registry';
import { Types } from 'mongoose';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
  },
  pingInterval: 25000,
  pingTimeout: 20000,
})
export class ChatGateway
  implements OnGatewayConnection, OnGatewayDisconnect {

  @WebSocketServer()
  server: Server | undefined;

  private readonly logger = new Logger(ChatGateway.name);

  constructor(
    private readonly connectionRegistry: ConnectionRegistry,
  ) { }

  async handleConnection(client: Socket) {
    const userId = client.handshake.auth.userId;

    if (!userId) {
      client.disconnect(true);
      return;
    }

    client.data.userId = userId;

    // 1. Register socket in ConnectionRegistry
    this.connectionRegistry.add(userId, client.id);

    // 2. Join user-specific Socket.IO room
    const room = `user:${userId}`;
    await client.join(room);

    this.logger.log(
      `User ${userId} connected with socket ${client.id}`,
    );

    this.logger.log(
      `Socket ${client.id} joined room ${room}`,
    );

    // 3. Notify connected clients
    this.server?.emit('user:online', { userId });
  }

  handleDisconnect(client: Socket) {
    const userId = client.data.userId;

    if (!userId) return;

    // Remove socket from registry
    this.connectionRegistry.remove(userId, client.id);

    // Only broadcast offline when last socket disconnects
    if (!this.connectionRegistry.isOnline(userId)) {
      this.server?.emit('user:offline', { userId });
    }

    this.logger.log(
      `User ${userId} disconnected from socket ${client.id}`,
    );
  }

  notifyReceiver(receiver: string | undefined, sender: string, content: string | undefined, messageId: Types.ObjectId | undefined) {
    const room = `user:${receiver}`;

    this.logger.log(
      `Notifying receiver ${receiver} through room ${room}`,
    );

    this.server?.to(room).emit('message:new', { sender, receiver, content, messageId });
  }
}
