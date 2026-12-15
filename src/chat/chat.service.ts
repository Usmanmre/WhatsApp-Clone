
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Message, MessageDocument } from './entities/message.entities';
import { User, UserDocument } from '../users/entities/user.entity';
import { SendMessageDto } from './dto/message-dto';
import { ChatGateway } from './chat.gateway';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(Message.name)
    private readonly messageModel: Model<MessageDocument>,
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    private readonly chatGateway: ChatGateway,

  ) {}

  async sendMessage(senderId: string, dto: SendMessageDto) {
    if (!Types.ObjectId.isValid(senderId)) {
      throw new BadRequestException('Invalid sender ID');
    }

    if (senderId === dto.receiverId) {
      throw new BadRequestException('You cannot message yourself');
    }

    const receiver = await this.userModel
      .findById(dto.receiverId)
      .select('_id')
      .lean();

    if (!receiver) {
      throw new NotFoundException('Receiver not found');
    }

    const message = await this.messageModel.create({
      sender: new Types.ObjectId(senderId),
      receiver: new Types.ObjectId(dto.receiverId),
      content: dto.content,
      senderDeviceId: dto.senderDeviceId,
    });


  // Notify receiver only after MongoDB successfully saves.
  this.chatGateway.notifyReceiver(
    dto.receiverId,
    senderId,
    dto.content,
    message?._id
  );

    return message;
  }


async getConversationMessages(
  currentUserId: string,
  otherUserId: string,
) {
  if (
    !Types.ObjectId.isValid(currentUserId) ||
    !Types.ObjectId.isValid(otherUserId)
  ) {
    throw new BadRequestException('Invalid user ID');
  }

  const messages = await this.messageModel
    .find({
      $or: [
        {
          sender: new Types.ObjectId(currentUserId),
          receiver: new Types.ObjectId(otherUserId),
        },
        {
          sender: new Types.ObjectId(otherUserId),
          receiver: new Types.ObjectId(currentUserId),
        },
      ],
    })
    .sort({ createdAt: 1, _id: 1 })
    .lean()
    .exec();

  return messages;
}


}
