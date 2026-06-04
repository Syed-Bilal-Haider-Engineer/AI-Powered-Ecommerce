import { Request, Response } from 'express';
import { HTTPSTATUS } from '../config/http.config.js';

import {
  userSignUpValidator,
  userLoginValidator,
} from '../validators/user.validator.js';
import {
  createUserService,
  authenticateUser,
  checkIsExistingUserService,
} from '../services/user.services.js';
import { signJwtToken } from '../utils/jwt.js';
import { AuthenticatedRequest } from '../types/type.js';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' as const : 'lax' as const,
};

export const signupController = async (req: Request, res: Response) => {
  const validationResult = userSignUpValidator.safeParse(req.body);

  if (!validationResult.success) {
    return res.status(HTTPSTATUS.BAD_REQUEST).json({
      errors: validationResult.error.issues.map((issue) => issue.message),
    });
  }

  const { name, email, password, role } = validationResult.data;

  const existingUser = await checkIsExistingUserService(email);

  if (existingUser) {
    return res.status(HTTPSTATUS.CONFLICT).json({
      message: 'Email already in use',
    });
  }

  const newUser = await createUserService(name, email, password, role);

  return res.status(HTTPSTATUS.CREATED).json({
    message: 'User created successfully',
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    },
  });
};

export const loginController = async (req: Request, res: Response) => {
  const validationResult = userLoginValidator.safeParse(req.body);

  if (!validationResult.success) {
    return res.status(HTTPSTATUS.BAD_REQUEST).json({
      errors: validationResult.error.issues.map((issue) => issue.message),
    });
  }

  const user = await authenticateUser(req.body.email, req.body.password);

  if (!user) {
    return res.status(HTTPSTATUS.UNAUTHORIZED).json({
      message: 'Invalid email or password',
    });
  }

  const { token } = signJwtToken({
    userId: user.id,
    role: user.role,
  });

  res.cookie('token', token, {
    ...COOKIE_OPTIONS,
    maxAge: 24 * 60 * 60 * 1000,
  });

  return res.status(HTTPSTATUS.OK).json({
    message: 'Login successful',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

export const logoutController = async (
  _req: AuthenticatedRequest,
  res: Response
) => {
     
    res.clearCookie("token", COOKIE_OPTIONS);
    return res.status(HTTPSTATUS.OK).json({
      message: "Logout successful",
    });

};
