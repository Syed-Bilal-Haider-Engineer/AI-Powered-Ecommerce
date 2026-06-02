import jwt from "jsonwebtoken";

export interface JwtPayload {
  userId: string;
  role: string;
}

export const signJwtToken = (payload: JwtPayload): { token: string } => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  const expiresInString = process.env.JWT_EXPIRES_IN || "1d";

  const options: jwt.SignOptions = {
    expiresIn: expiresInString as jwt.SignOptions["expiresIn"] & {}
  };

  const token = jwt.sign(payload, secret, options);

  // 2. Wrap the token in an object
  return { token }; 
};