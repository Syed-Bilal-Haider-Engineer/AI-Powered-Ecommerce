import jwt from 'jsonwebtoken';
export const signJwtToken = (payload) => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not defined');
    }
    const expiresIn = process.env.JWT_EXPIRES_IN ?? '1d';
    return { token: jwt.sign(payload, secret, { expiresIn: expiresIn }) };
};
//# sourceMappingURL=jwt.js.map