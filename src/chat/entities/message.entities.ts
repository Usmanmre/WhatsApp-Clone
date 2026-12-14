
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

  // Encrypted message content (ciphertext)
  @Prop({
    type: String,
    required: true,
    trim: true,
  })
  content: string | undefined;

  // Device from which the message was sent
  @Prop({
    type: Types.ObjectId,
    ref: 'Device',
    required: true,
  })
  senderDeviceId: Types.ObjectId | undefined;

  // Recipient device-specific encrypted envelopes
  @Prop({
    type: [
      {
        recipientDeviceId: {
          type: Types.ObjectId,
          ref: 'Device',
          required: true,
        },
        ciphertext: {
          type: String,
          required: true,
        },
      },
    ],
    default: [],
  })
  encryptedEnvelopes: {
    recipientDeviceId: Types.ObjectId;
    ciphertext: string | undefined;
  }[] | undefined;

  @Prop({
    type: String,
    default: 'crypto_box_seal',
  })
  algorithm: string | undefined;

  @Prop({
    type: Number,
    default: 1,
  })
  encryptionVersion: number | undefined;
}

export const MessageSchema = SchemaFactory.createForClass(Message);
