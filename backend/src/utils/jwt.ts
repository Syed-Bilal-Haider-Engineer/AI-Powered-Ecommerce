import jwt from 'jsonwebtoken';

export interface JwtPayload {
  userId: number;
  role: string;
}

export const signJwtToken = (payload: JwtPayload): { token: string } => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  const options: jwt.SignOptions = {
    expiresIn: (process.env.JWT_EXPIRES_IN || '1d') as jwt.SignOptions['expiresIn'],
  };

  return { token: jwt.sign(payload, secret, options) };
};
