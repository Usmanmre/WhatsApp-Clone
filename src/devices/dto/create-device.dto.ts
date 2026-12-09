import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateDeviceDto {
  @IsString()
  deviceName: string | undefined;

  @IsString()
  platform: string | undefined;

  @IsString()
  deviceType: string | undefined;


}