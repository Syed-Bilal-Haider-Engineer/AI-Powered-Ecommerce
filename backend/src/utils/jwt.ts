import jwt from 'jsonwebtoken';

export const signJwtToken = (
  payload: object,
  options?: jwt.SignOptions,
) => {
  const secret = process.env.JWT_SECRET as string;
  
  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  const token = jwt.sign(payload, secret, options);
  return { token };
};
