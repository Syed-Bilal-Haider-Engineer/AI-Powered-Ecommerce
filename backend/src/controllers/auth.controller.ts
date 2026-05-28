import { Request, Response, NextFunction } from 'express';
import { HTTPSTATUS } from '../config/http.config';
import {
  userSignUpValidator,
  userLoginValidator,
} from './../validators/user.validator';
import { createUserService, authenticateUser } from '../services/user.services';
import { findUserByEmailQuery } from '../models/user.model';
import { signJwtToken } from '../utils/jwt';
import { asyncHandler } from './../middlewares/asyncControllerType.middleware';

export const signupController = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const body = userSignUpValidator.safeParse(req.body);
    if (!body.success) {
      return res
        .status(HTTPSTATUS.BAD_REQUEST)
        .json({ errors: body.error.issues.map((issue) => issue.message) });
    }

    const existingUser = await findUserByEmailQuery(body.data.email);
    if (existingUser) {
      return res
        .status(HTTPSTATUS.CONFLICT)
        .json({ message: 'Email already in use!' });
    }

    const newUser = await createUserService(
      body.data.name,
      body.data.email,
      body.data.password,
      body.data.role,
    );
    res
      .status(HTTPSTATUS.CREATED)
      .json({ message: 'User created successfully', user: newUser });
  },
);

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const body = userLoginValidator.safeParse(req.body);

  if (!body.success) {
    return res
      .status(HTTPSTATUS.BAD_REQUEST)
      .json({ errors: body.error.errors });
  }

  const user = await authenticateUser(body.data.email, body.data.password);
  if (!user) {
    return res
      .status(HTTPSTATUS.UNAUTHORIZED)
      .json({ message: 'Invalid email or password' });
  }

 const { token } = signJwtToken(
  {
    userId: user.id,
    role: user.role,
  },
  {
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
);

  res.cookie('token', token, {
    httpOnly: true,                 
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',                
    maxAge: 24 * 60 * 60 * 1000,   
  });

  res.status(HTTPSTATUS.OK).json({
     message: 'Login successful',
     user: { id: user.id, name: user.name, email: user.email } });
};

export const logoutController = (req: Request, res: Response) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });
  res.status(HTTPSTATUS.OK).json({ message: 'Logout successful' });
};