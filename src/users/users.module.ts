import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema,  } from './entities/user.entity';
import { ConnectionRegistryModule } from 'src/connection/connection.module';
import { Device, DeviceSchema } from 'src/devices/entities/device.entity';

@Module({
  imports: [
    ConnectionRegistryModule,
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
    ]),
    MongooseModule.forFeature([
      { name: Device.name, schema: DeviceSchema },
    ]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
