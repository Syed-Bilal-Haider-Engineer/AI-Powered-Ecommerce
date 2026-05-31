import { Request, Response } from 'express';
import { HTTPSTATUS } from '../config/http.config.js';
import {
  userSignUpValidator,
  userLoginValidator,
} from '../validators/user.validator.js';
import {
  createUserService,
  authenticateUser,
} from '../services/user.services.js';
import { findUserByEmailQuery } from '../models/user.model.js';
import { signJwtToken } from '../utils/jwt.js';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
};

export const signupController = async (
  req: Request,
  res: Response,
) => {
  const validationResult = userSignUpValidator.safeParse(req.body);

  if (!validationResult.success) {
    return res.status(HTTPSTATUS.BAD_REQUEST).json({
      errors: validationResult.error.issues.map(
        (issue) => issue.message,
      ),
    });
  }

  const { name, email, password, role } = validationResult.data;

  const existingUser = await findUserByEmailQuery(email);

  if (existingUser) {
    return res.status(HTTPSTATUS.CONFLICT).json({
      message: 'Email already in use',
    });
  }

  const newUser = await createUserService(
    name,
    email,
    password,
    role,
  );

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

export const loginController = async (
  req: Request,
  res: Response,
) => {
  const validationResult = userLoginValidator.safeParse(req.body);

  if (!validationResult.success) {
    return res.status(HTTPSTATUS.BAD_REQUEST).json({
      errors: validationResult.error.issues.map(
        (issue) => issue.message,
      ),
    });
  }

  const { email, password } = validationResult.data;

  const user = await authenticateUser(email, password);

  if (!user) {
    return res.status(HTTPSTATUS.UNAUTHORIZED).json({
      message: 'Invalid email or password',
    });
  }

  const { token } = signJwtToken(
    {
      userId: user.id,
      role: user.role,
    },
    {
      expiresIn:Number(process.env.JWT_EXPIRES_IN!),
    },
  );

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

export const logoutController = async(
  req: Request,
  res: Response,
) => {
  res.clearCookie('token', COOKIE_OPTIONS);

  return res.status(HTTPSTATUS.OK).json({
    message: 'Logout successful',
  });
};