import { IsEmail, IsNotEmpty, IsObject, IsString } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  @IsNotEmpty()
  email: string | undefined;

  @IsString()
  @IsNotEmpty()
  password: string | undefined;

  @IsString()
  @IsNotEmpty()
  publicKey: string | undefined;

  @IsObject()
  @IsNotEmpty()
  recoveryKey: Object | undefined;

  @IsString()
  deviceName: string | undefined;

  @IsString()
  platform: string | undefined;

  @IsString()
  deviceType: string | undefined;


  // @IsString()
  // name: string | undefined;

  // @IsString()
  // avatar: string | undefined;
}