
import { getUserService } from './../services/user.services';
import { HTTPSTATUS } from './../config/db/http.config';
import { userSignUpValidator } from './../validators/user.validator';

export const signupController = async (req: Request, res: Response, next: NextFunction) => {
  try {

    const body = userSignUpValidator.safeParse(req.body);
    
    // Check if user already exists
    const existingUser = await getUserService(body.email);
    if (existingUser) {
      return res.status(HTTPSTATUS.CONFLICT).json({ message: "Email already in use!" });
    }           
    // Create new user
    const newUser = await createUserService(body.email, body.password);
    res.status(HTTPSTATUS.CREATED).json({ message: "User created successfully", user: newUser });
  }
    catch (error) {
    next(error);
  }
}

 export const loginController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const body = userLoginValidator.safeParse(req.body);
   
        const user = await authenticateUser(body.email, body.password);
        if (!user) {
            return res.status(HTTPSTATUS.UNAUTHORIZED).json({ message: "Invalid email or password" });
        }
  
        const {token} = signJwtToken({ userId: user.id }, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.status(HTTPSTATUS.OK).json({ message: "Login successful", token });
    } catch (error) {
        next(error);
    }
}


