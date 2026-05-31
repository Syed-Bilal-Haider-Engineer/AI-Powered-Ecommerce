import jwt, { SignOptions } from 'jsonwebtoken';

export interface JwtPayload {
  userId: string;
  role: string;
}

export const signJwtToken = (
  payload: JwtPayload,
  options?: SignOptions,
) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  return {
    token: jwt.sign(payload, secret, options),
  };
};