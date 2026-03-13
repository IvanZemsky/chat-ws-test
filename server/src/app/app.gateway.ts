import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from "@nestjs/websockets"
import { AppService } from "./app.service"
import { Server, Socket } from "socket.io"
import { UsePipes, ValidationPipe } from "@nestjs/common"
import { ChatJoinMessageData, ChatMessageData } from "./dto/app.dto"



@UsePipes(new ValidationPipe())
@WebSocketGateway({ cors: { origin: "*" } })
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(private appService: AppService) {}

  @WebSocketServer() server!: Server

  handleConnection(client: Socket) {
    console.log(`Client ${client.id} connected`)
  }

  handleDisconnect(client: Socket) {
    console.log(`Client ${client.id} disconnected`)
  }

  @SubscribeMessage("events")
  handleEvent(@MessageBody() data: string) {
    return `You sent: ${data}`
  }

  @SubscribeMessage("joinRoom")
  async handleJoinRoom(
    @MessageBody() data: ChatJoinMessageData,
    @ConnectedSocket() client: Socket,
  ) {
    console.log(data)
    await client.join(data.room)

    console.log(`${data.username} joined room: ${data.room}`)

    client.to(data.room).emit("userJoined", `${data.username} joined the room`)
  }

  @SubscribeMessage("chatMessage")
  handleSendMessage(@MessageBody() data: ChatMessageData) {
    console.log(data)

    this.server
      .to(data.room)
      .emit("message", { ...data, time: new Date().toLocaleTimeString() })
  }
}
