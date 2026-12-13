import { prismaClient } from '../infrastructure/database/prisma/PrismaClient';
import { PrismaUserRepository } from '../infrastructure/database/repositories/PrismaUserRepository';
import { BcryptPasswordHasher } from '../infrastructure/security/BcryptPasswordHasher';
import { Jwt } from '../infrastructure/security/Jwt';

import { UserController } from '../presentation/controllers/UserController';
import { CreateUser } from '../application/use-cases/user/CreateUser';
import { LoginUser } from '../application/use-cases/user/LoginUser';
import { GetMyProfile } from '../application/use-cases/user/GetMyProfile';
import { UpdateUser } from '../application/use-cases/user/UpdateUser';
import { ChangePassword } from '../application/use-cases/user/ChangePassword';
import { RefreshToken } from '../application/use-cases/user/RefreshToken';
import { RedisService } from '../infrastructure/cache/RedisService';
import { Logout } from '../application/use-cases/user/Logout';

const prisma = prismaClient;

const userRepository = new PrismaUserRepository(prisma);
const bcrypt = new BcryptPasswordHasher();
const jwt = new Jwt();
const redis = new RedisService();

const createUser = new CreateUser(userRepository, bcrypt);
const loginUser = new LoginUser(userRepository, bcrypt, jwt, redis);
const getMyProfile = new GetMyProfile(userRepository);
const updateUser = new UpdateUser(userRepository);
const updatePassword = new ChangePassword(userRepository, bcrypt);
const refreshToken = new RefreshToken(jwt, redis);
const logout = new Logout(redis, jwt);

export const userController = new UserController(
  createUser,
  loginUser,
  getMyProfile,
  updateUser,
  updatePassword,
  refreshToken,
  logout,
);
