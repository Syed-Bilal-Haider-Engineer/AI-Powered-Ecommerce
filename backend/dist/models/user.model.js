import { pool } from '../db/database.js';
import cacheService from '../cache/cache.service.js';
export const createUserQuery = async (name, email, password, role) => {
    const query = `
    INSERT INTO users(name, email, password, role)
    VALUES($1, $2, $3, $4)
    RETURNING id, name, email, role
  `;
    const result = await pool.query(query, [
        name,
        email,
        password,
        role,
    ]);
    return result.rows[0];
};
export const findUserByEmailQuery = async (email) => {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
};
export const fetechAllUsersQuery = async () => {
    const result = await pool.query('SELECT id, name, email FROM users');
    await cacheService.set('all_users', result.rows, 300);
    return result.rows;
};
export const fetchCurrentUserById = async (id) => {
    const result = await pool.query('SELECT id, name, email, role FROM users WHERE id = $1', [id]);
    return result.rows[0];
};
//# sourceMappingURL=user.model.js.map