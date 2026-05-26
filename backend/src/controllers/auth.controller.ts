
import { getUserService } from './../services/user.services';
import { HTTPSTATUS } from './../config/db/http.config';

export const signupController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return res.status(HTTPSTATUS.BAD_REQUEST).json({ message: "Email and password are required" });
    }
    // Check if user already exists
    const existingUser = await getUserService(email);
    if (existingUser) {
      return res.status(HTTPSTATUS.CONFLICT).json({ message: "Email already in use" });
    }           
    // Create new user
    const newUser = await createUserService(email, password);
    res.status(HTTPSTATUS.CREATED).json({ message: "User created successfully", user: newUser });
  }
    catch (error) {
    next(error);
  }
}

 export const loginController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(HTTPSTATUS.BAD_REQUEST).json({ message: "Email and password are required" });
        }
   
        const user = await authenticateUser(email, password);
        if (!user) {
            return res.status(HTTPSTATUS.UNAUTHORIZED).json({ message: "Invalid email or password" });
        }
  
        const {token} = signJwtToken({ userId: user.id }, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.status(HTTPSTATUS.OK).json({ message: "Login successful", token });
    } catch (error) {
        next(error);
    }
}


