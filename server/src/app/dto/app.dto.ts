import { IsString, IsNotEmpty } from "class-validator"

export class ChatJoinMessageData {
  @IsString()
  @IsNotEmpty()
  room: string

  @IsString()
  @IsNotEmpty()
  username: string
}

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
