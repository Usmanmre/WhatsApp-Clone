
import {
  IsMongoId,
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';

export class SendMessageDto {
  @IsMongoId()
  receiverId: string | undefined;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  content: string | undefined;


  @IsString()
  @IsNotEmpty()
  senderDeviceId: string | undefined;

}
