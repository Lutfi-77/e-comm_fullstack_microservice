import crypto from 'crypto';
import { UserRepository } from '../../../domain/repositories/UserRepository';
import { UnauthorizedError } from '../../errors/DomainErrors';
import { CacheService } from '../../ports/CacheService';
import { JsonWebToken } from '../../ports/JsonWebToken';
import { PasswordHasher } from '../../ports/PasswordHasher';
import { LoginResponseUserDTO, LoginUserDTO } from './UserDTO';

export class LoginUser {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly jwt: JsonWebToken,
    private readonly redis: CacheService,
  ) {}

  async execute(request: LoginUserDTO): Promise<LoginResponseUserDTO> {
    // cek if user exist
    const existingUser = await this.userRepository.findByEmail(request.email);

    if (!existingUser) {
      throw new UnauthorizedError('Email or Password Invalid');
    }

    //Cek if password valid
    const isPasswordValid = await this.passwordHasher.compare(
      request.password,
      existingUser.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedError('Email or Password Invalid');
    }

    //Check if role is Seller
    if (existingUser.role !== 'BUYER') {
      throw new UnauthorizedError('Email or Password Invalid');
    }

    const jti = crypto.randomUUID();

    const accessToken = this.jwt.signAccessToken({
      id: existingUser.id,
      role: existingUser.role,
    });

    const refreshToken = this.jwt.signRefreshToken({
      id: existingUser.id,
      role: existingUser.role,
      jti,
    });

    await this.redis.set(
      `refresh_token:${existingUser.id}:${jti}`,
      refreshToken,
      7 * 24 * 60 * 60,
    );

    return { accessToken, refreshToken };
  }
}
