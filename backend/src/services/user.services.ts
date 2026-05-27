import bcrypt from "bcrypt";
import { hashPassword,comparePassword } from './../utils/secure-password';
import {
  createUserQuery,
  findUserByEmailQuery,
} from "../models/user.model.ts";

export const createUserService = async (
  name: string,
  email: string,
  password: string
) => {

  const existingUser = await findUserByEmailQuery(email);

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);

  return createUserQuery(
    name,
    email,
    hashedPassword
  );
};

export const authenticateUser = async (
  email: string,
  password: string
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