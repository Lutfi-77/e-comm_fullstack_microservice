import { UnauthorizedError } from '../../errors/DomainErrors';
import { CacheService } from '../../ports/CacheService';
import { JsonWebToken } from '../../ports/JsonWebToken';

export class Logout {
  constructor(
    private readonly redis: CacheService,
    private readonly jwt: JsonWebToken,
  ) {}

  async execute(refreshToken: string) {
    try {
      const verifRefreshToken = this.jwt.verifyRefreshToken(refreshToken);
      await this.redis.del(
        `refresh_token:${verifRefreshToken.id}:${verifRefreshToken.jti}`,
      );
    } catch (e) {
      throw new UnauthorizedError('Refresh Token Not Found');
    }
  }
}
