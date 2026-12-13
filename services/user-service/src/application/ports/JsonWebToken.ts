export interface JsonWebToken {
  signAccessToken(payload: any): string;
  verifyAccessToken(token: string): any;
  signRefreshToken(payload: any): string;
  verifyRefreshToken(token: string): any;
}
