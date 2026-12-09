import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type DeviceDocument = HydratedDocument<Device>;

export type DeviceType = 'web' | 'android' | 'ios' | 'desktop';
export type DeviceStatus = 'ACTIVE' | 'REVOKED';

@Schema({ timestamps: true })
export class Device {
  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  })
  userId: Types.ObjectId | undefined;

  @Prop({
    type: String,
    required: true,
    trim: true,
  })
  deviceName: string | undefined;

  @Prop({
    type: String,
    required: true,
  })
  platform: string | undefined;

  @Prop({
    type: String,
    enum: ['web', 'android', 'ios', 'desktop'],
    default: 'web',
  })
  deviceType: DeviceType | undefined;

  // Device lifecycle
  @Prop({
    type: String,
    enum: ['ACTIVE', 'REVOKED'],
    default: 'ACTIVE',
  })
  status: DeviceStatus | undefined;

  @Prop({
    type: Date,
    default: Date.now,
  })
  lastSeenAt: Date | undefined;

  @Prop({
    type: Date,
    default: null,
  })
  revokedAt: Date | null | undefined;
}

export const DeviceSchema = SchemaFactory.createForClass(Device);

DeviceSchema.index({ userId: 1, status: 1 });