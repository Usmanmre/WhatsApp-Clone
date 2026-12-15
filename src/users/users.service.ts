import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';
import { Model } from 'mongoose';
import { User } from './entities/user.entity';
import { Device } from '../devices/entities/device.entity';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/login-user.dto';
import { ConnectionRegistry } from 'src/connection/connection.registry';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    @InjectModel(Device.name)
    private readonly deviceModel: Model<Device>,
    private readonly connectionRegistry: ConnectionRegistry,
  ) { }


  async create(createUserDto: CreateUserDto) {
    const {
      email,
      password,
      publicKey,
      recoveryKey,
      deviceName,
      platform,
      deviceType,
    } = createUserDto;

    // Validate required fields
    if (!email) {
      throw new BadRequestException('Email is required');
    }

    if (!password) {
      throw new BadRequestException('Password is required');
    }

    if (!recoveryKey) {
      throw new BadRequestException('Recovery key is required');
    }

    // Check if user already exists
    const existingUser = await this.userModel.findOne({ email }).exec();

    if (existingUser) {
      throw new BadRequestException(`User with email ${email} already exists`);
    }

    // Hash passwords
    const hashedPassword = await bcrypt.hash(password, 10);

    // Extract name from email
    const name = email.split('@')[0];

    // Create user
    const user = await this.userModel.create({
      name,
      email,
      password: hashedPassword,
      recoveryKey: recoveryKey,
      publicKey: publicKey,
    });

    // Register initial device
    await this.deviceModel.create({
      userId: user._id,
      deviceName: deviceName || 'Unknown Device',
      platform: platform || 'Unknown Platform',
      deviceType: deviceType || 'web',
    });

    return user;
  }




  async login(loginUserDto: LoginUserDto) {
    const {
      email,
      password,
      deviceName,
      platform,
      deviceType,
    } = loginUserDto;

    if (!email || !password) {
      throw new BadRequestException('Email and password are required');
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await this.userModel
      .findOne({ email: normalizedEmail })
      .select(' -recoveryKey')
      .exec();

    if (!existingUser || !existingUser.password) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Verify password first
    const isMatch = await bcrypt.compare(
      password,
      existingUser.password,
    );

    // if (!isMatch) {
    //   throw new UnauthorizedException('Invalid email or password');
    // }


    const availableDevices = await this.deviceModel
      .find({ userId: existingUser._id })
      .exec();

    let devices;

    if (availableDevices.length > 0) {
      devices = availableDevices.find(
        (device) =>
          device.deviceName === (deviceName || 'Unknown Device') &&
          device.platform === (platform || 'Unknown Platform') &&
          device.deviceType === (deviceType || 'web'),
      );
    }

    if (!devices) {
      devices = await this.deviceModel.create({
        userId: existingUser._id,
        deviceName: deviceName || 'Unknown Device',
        platform: platform || 'Unknown Platform',
        deviceType: deviceType || 'web',
      });
    }

    console.log('existingUser:', existingUser);

    return {
      user: { devices, ...existingUser.toObject() },
    };
  }




  async findAll() {
    const users = await this.userModel
      .find()
      .select('-password -recoveryPassword -recoveryKey')
      .lean()
      .exec();

    const allUsers = users.map((user) => ({
      ...user,
      online: this.connectionRegistry.isOnline(user._id.toString()),
    }));

    return allUsers;
  }

  async findOne(email: string) {

    const existingUser = await this.userModel.findOne({ email }).exec();
    if (!existingUser) {
      throw new BadRequestException(`User with email ${email} not found`);
    }
    return existingUser;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
