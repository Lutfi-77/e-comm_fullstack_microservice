import jwt from 'jsonwebtoken';
import { JsonWebToken } from '../../application/ports/JsonWebToken';

export class Jwt implements JsonWebToken {
  private readonly secretAccessToken =
    process.env.JWT_SECRET_ACCESS || 'rahasia1';
  private readonly secretRefreshToken =
    process.env.JWT_SECRET_REFRESH || 'rahasia2';
  private readonly expiredAccessToken =
    process.env.JWT_ACCESS_EXPIRES_IN || '15m';
  private readonly expiredRefreshToken =
    process.env.JWT_REFRESH_EXPIRES_IN || '7d';

  // ACCESS TOKEN
  signAccessToken(payload: any): string {
    return jwt.sign(payload, this.secretAccessToken, {
      expiresIn: <any>this.expiredAccessToken,
    });
  }

  verifyAccessToken(token: string): any {
    return jwt.verify(token, this.secretAccessToken);
  }

  // REFRESH TOKEN
  signRefreshToken(payload: any): string {
    return jwt.sign(payload, this.secretRefreshToken, {
      expiresIn: <any>this.expiredRefreshToken,
    });
  }

  verifyRefreshToken(token: string): any {
    return jwt.verify(token, this.secretRefreshToken);
  }
}
