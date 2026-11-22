import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { ConnectionRegistryModule } from '../connection/connection.module';
import { MongooseModule } from '@nestjs/mongoose';
import {  MessageSchema } from './entities/message.entities';
import { UserSchema } from 'src/users/entities/user.entity';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';

@Module({
  imports: [ConnectionRegistryModule, MongooseModule.forFeature([{ name: 'Message', schema: MessageSchema }]), MongooseModule.forFeature([{ name: 'User', schema: UserSchema }])],
  providers: [ChatGateway, ChatService],
  controllers: [ChatController],
})
export class ChatModule {}