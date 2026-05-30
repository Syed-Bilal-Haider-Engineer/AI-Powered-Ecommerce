import bcrypt from 'bcrypt';
import { CACHE_KEYS } from './../constants/cache.keys';
import { hashPassword,comparePassword } from './../utils/secure-password';
import {
  createUserQuery,
  findUserByEmailQuery,
  fetchCurrentUserById
} from '../models/user.model.ts';

export const createUserService = async (
  name: string,
  email: string,
  password: string,
  role: 'user' | 'admin',
) => {

  const existingUser = await findUserByEmailQuery(email);

  if (existingUser) {
    throw new Error('User already exists');
  }

  const hashedPassword = await hashPassword(password);

  return createUserQuery(
    name,
    email,
    hashedPassword,
    role,
  );
};

export const authenticateUser = async (
  email: string,
  password: string,
) => {

  const user = await findUserByEmailQuery(email);
  if (!user) {
    return null;
  }

  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    return null;
  }

  return user;
};

export const fetchAllUsersService = async () => {

  const cacheKey = CACHE_KEYS.USER_PROFILE(userId);
  const cachedUser = await cacheService.get(cacheKey);

  if(cachedUser){
    return cachedUser;
  }

  return await fetechAllUsersQuery();
};

export const fetchCurrentUserService = async(id) => {
  return await fetchCurrentUserById(id)
}