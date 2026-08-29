import { HTTPSTATUS } from '../config/http.config.js';
export const authorizeRole = (roles) => {
    const normalizedRoles = roles.map((role) => role.toLowerCase());
    return (req, res, next) => {
        const userRole = req.user?.role?.toLowerCase();
        if (!userRole) {
            res.status(HTTPSTATUS.UNAUTHORIZED).json({
                message: 'Unauthorized',
            });
            return;
        }
        if (!normalizedRoles.includes(userRole)) {
            res.status(HTTPSTATUS.FORBIDDEN).json({
                message: 'Access denied',
            });
            return;
        }
        next();
    };
};
//# sourceMappingURL=role.middlleware.js.map