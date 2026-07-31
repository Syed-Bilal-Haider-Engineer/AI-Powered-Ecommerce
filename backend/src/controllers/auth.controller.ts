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

const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? ('none' as const) : ('lax' as const),
  path: '/',
});

const publicUser = (user: any) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const issueAuthResponse = (res: Response, user: any, status = HTTPSTATUS.OK) => {
  const { token } = signJwtToken({
    userId: Number(user.id),
    role: user.role,
  });

  res.cookie('token', token, {
    ...getCookieOptions(),
    maxAge: 24 * 60 * 60 * 1000,
  });

  return res.status(status).json({
    message: status === HTTPSTATUS.CREATED ? 'User created successfully' : 'Login successful',
    user: publicUser(user),
    accessToken: token,
  });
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
  return issueAuthResponse(res, newUser, HTTPSTATUS.CREATED);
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

  return issueAuthResponse(res, user);
};

export const logoutController = async (
  _req: AuthenticatedRequest,
  res: Response,
) => {
  res.clearCookie('token', getCookieOptions());
  return res.status(HTTPSTATUS.OK).json({
    message: 'Logout successful',
  });
};
