import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({
    type: String,
    // required: true,÷
    trim: true,
  })
  name: string | undefined;

  // @Prop({
  //     type: Types.ObjectId,
  //     ref: 'Device',
  //     required: true,
  //     index: true,
  //   })
  //   deviceId: Types.ObjectId | undefined;

  @Prop({
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  email: string | undefined;

  @Prop({
    required: true,
    type: String,
    select: true,
  })
  password: string | undefined;

  @Prop({
    required: true,
    type: Object,
    select: true,
  })
  recoveryKey: Object | undefined;

   @Prop({
    required: true,
    type: String,
    select: true,
  })
  publicKey: String | undefined;


  @Prop({
    type: String,
    default: null,
  })
  avatar: string | undefined;
}

export const UserSchema = SchemaFactory.createForClass(User);