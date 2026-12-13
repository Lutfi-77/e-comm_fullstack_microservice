import { CookieOptions, Request, Response } from 'express';
import { CreateUser } from '../../application/use-cases/user/CreateUser';
import { LoginUser } from '../../application/use-cases/user/LoginUser';
import { GetMyProfile } from '../../application/use-cases/user/GetMyProfile';
import { UpdateUser } from '../../application/use-cases/user/UpdateUser';
import { ChangePassword } from '../../application/use-cases/user/ChangePassword';
import { RefreshToken } from '../../application/use-cases/user/RefreshToken';
import { UnauthorizedError } from '../../application/errors/DomainErrors';
import { Logout } from '../../application/use-cases/user/Logout';

export class UserController {
  private readonly refreshCookieOptions: CookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
  constructor(
    private readonly createUser: CreateUser,
    private readonly loginUser: LoginUser,
    private readonly getMyProfile: GetMyProfile,
    private readonly updateUser: UpdateUser,
    private readonly updatePassword: ChangePassword,
    private readonly refreshToken: RefreshToken,
    private readonly logoutUser: Logout,
  ) {}

  async create(req: Request, res: Response) {
    const user = await this.createUser.execute({
      fullName: req.body.fullName,
      email: req.body.email,
      password: req.body.password,
    });

    return res.status(201).json({
      success: true,
      message: 'Registered Successful',
      data: user,
    });
  }

  async login(req: Request, res: Response) {
    const { accessToken, refreshToken } = await this.loginUser.execute({
      email: req.body.email,
      password: req.body.password,
    });

    res.cookie('refreshToken', refreshToken, this.refreshCookieOptions);

    return res.status(200).send({
      success: true,
      message: 'Login Successful',
      data: { accessToken },
    });
  }

  async getMe(req: Request, res: Response) {
    const user = await this.getMyProfile.execute(req.user!);

    return res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully',
      data: user,
    });
  }

  async updateMe(req: Request, res: Response) {
    const user = await this.updateUser.execute(req.body, req.user!);

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user,
    });
  }

  async changePassword(req: Request, res: Response) {
    const user = await this.updatePassword.execute(req.body, req.user!);

    return res.status(200).json({
      success: true,
      message: 'Password updated successfully',
      data: user,
    });
  }

  async getRefreshToken(req: Request, res: Response) {
    const token = req.cookies?.refreshToken;
    if (!token) {
      throw new UnauthorizedError('Refresh token not found');
    }

    const { accessToken, refreshToken } = await this.refreshToken.execute({
      token,
    });

    res.cookie('refreshToken', refreshToken, this.refreshCookieOptions);

    return res.status(200).json({
      success: true,
      message: 'Token refreshed successfully',
      data: { accessToken },
    });
  }

  async logout(req: Request, res: Response) {
    const token = req.cookies?.refreshToken;
    if (!token) {
      throw new UnauthorizedError('Refresh token not found');
    }
    await this.logoutUser.execute(token);
    const { maxAge, ...clearOptions } = this.refreshCookieOptions;
    res.clearCookie('refreshToken', clearOptions);
    return res.status(200).json({
      success: true,
      message: 'Logout successfully',
      // data: { accessToken },
    });
  }
}
