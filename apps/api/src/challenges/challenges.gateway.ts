import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";

@WebSocketGateway({ cors: { origin: true, credentials: true } })
export class ChallengesGateway implements OnGatewayConnection {
  @WebSocketServer()
  server!: Server;

  handleConnection(client: Socket) {
    const userId = String(client.handshake.query.userId || "guest");
    client.join(`user:${userId}`);
  }

  @SubscribeMessage("challenge.send")
  sendChallenge(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { toUserId: string; challengerTeamId: string; opponentTeamId: string },
  ) {
    this.server.to(`user:${payload.toUserId}`).emit("challenge.received", {
      fromSocketId: client.id,
      challengerTeamId: payload.challengerTeamId,
      opponentTeamId: payload.opponentTeamId,
    });
    return { ok: true };
  }
}
