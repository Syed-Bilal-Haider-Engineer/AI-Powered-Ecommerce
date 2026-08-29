import { hashPassword, comparePassword } from './../utils/secure-password.js';
import { createUserQuery, findUserByEmailQuery, fetchCurrentUserById, fetechAllUsersQuery, } from '../models/user.model.js';
import cacheService from '../cache/cache.service.js';
export const createUserService = async (name, email, password, role) => {
    const existingUser = await findUserByEmailQuery(email);
    if (existingUser) {
        throw new Error('User already exists');
    }
    const hashedPassword = await hashPassword(password);
    return createUserQuery(name, email, hashedPassword, role);
};
export const authenticateUser = async (email, password) => {
    const user = await findUserByEmailQuery(email);
    if (!user) {
        return null;
    }
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
        return null;
    }
    return user;
};
export const fetchAllUsersService = async () => {
    const cachedUser = cacheService.get('all_users');
    if (cachedUser) {
        return cachedUser;
    }
    return await fetechAllUsersQuery();
};
export const fetchCurrentUserService = async (id) => {
    return await fetchCurrentUserById(id);
};
export const checkIsExistingUserService = async (email) => {
    const user = await findUserByEmailQuery(email);
    return !!user;
};
//# sourceMappingURL=user.services.js.map