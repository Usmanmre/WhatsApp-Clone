
import {
  Body,
  Controller,
  Headers,
  Post,
  BadRequestException,
  Get,
  Param,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/message-dto';
import { Types } from 'mongoose';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('messages')
  async sendMessage(
    @Headers('x-user-id') senderId: string,
    @Body() dto: SendMessageDto,
  ) {
    if (!senderId) {
      throw new BadRequestException('Missing x-user-id header');
    }

    return this.chatService.sendMessage(senderId, dto);
  }

 // Inside your ChatController:
@Get('messages/:receiverId')
async getMessage(
  @Headers('x-user-id') senderId: string,
  @Param('receiverId') receiverId: string,
) {
  if (!senderId) {
    throw new BadRequestException('Missing x-user-id header');
  }

  if (!receiverId) {
    throw new BadRequestException('Missing receiverId route parameter');
  }

  if (!Types.ObjectId.isValid(senderId) || !Types.ObjectId.isValid(receiverId)) {
    throw new BadRequestException('Invalid user ID format');
  }

  return this.chatService.getConversationMessages(senderId, receiverId);
}
}
