
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type MessageDocument = HydratedDocument<Message>;

@Schema({ timestamps: true })
export class Message {
  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    required: true,
  })
  sender: Types.ObjectId | undefined;

  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    required: true,
  })
  receiver: Types.ObjectId | undefined;

  @Prop({
    type: String,
    required: true,
    trim: true,
  })
  content: string | undefined;
}

export const MessageSchema = SchemaFactory.createForClass(Message);
