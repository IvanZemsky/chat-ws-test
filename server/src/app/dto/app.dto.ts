import { IsString, IsNotEmpty } from "class-validator"

export class ChatMessageData {
  @IsString()
  @IsNotEmpty()
  room: string

  @IsString()
  @IsNotEmpty()
  username: string

  @IsString()
  @IsNotEmpty()
  message: string
}
