import crypto from 'crypto';
import { UnauthorizedError } from '../../errors/DomainErrors';
import { CacheService } from '../../ports/CacheService';
import { JsonWebToken } from '../../ports/JsonWebToken';
import { LoginResponseUserDTO, RefreshTokenDTO } from './UserDTO';

export class RefreshToken {
  constructor(
    private readonly jwt: JsonWebToken,
    private readonly redis: CacheService,
  ) {}

  async execute(request: RefreshTokenDTO): Promise<LoginResponseUserDTO> {
    let validateRefreshToken: any;
    try {
      validateRefreshToken = this.jwt.verifyRefreshToken(request.token);
    } catch (e) {
      throw new UnauthorizedError('Unauthorized');
    }

    //   Check if refresh token valid
    if (!validateRefreshToken?.id || !validateRefreshToken.jti) {
      throw new UnauthorizedError('Invalid refresh token validateRefreshToken');
    }

    //   Create pattern old token for checking
    const oldKey = `refresh_token:${validateRefreshToken.id}:${validateRefreshToken.jti}`;

    //   Get the old token
    const storedToken = await this.redis.get(oldKey);

    //   Check if token exists
    if (!storedToken || storedToken !== request.token) {
      throw new UnauthorizedError('Refresh token revoked or not found');
    }

    await this.redis.del(oldKey);

    const newJti = crypto.randomUUID();

    const accessToken = this.jwt.signAccessToken({
      id: validateRefreshToken.id,
      role: validateRefreshToken.role,
    });

    const refreshToken = this.jwt.signRefreshToken({
      id: validateRefreshToken.id,
      role: validateRefreshToken.role,
      jti: newJti,
    });

    await this.redis.set(
      `refresh_token:${validateRefreshToken.id}:${newJti}`,
      refreshToken,
      7 * 24 * 60 * 60,
    );

    return { accessToken, refreshToken };
  }
}
