import { pool } from '../db/database';
import cacheService from '../cache/cache.service';

export const createUserQuery = async (
  name: string,
  email: string,
  password: string,
  role: 'user' | 'admin',
) => {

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

export const findUserByEmailQuery = async (
  email: string,
) => {

  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email],
  );

  return result.rows[0];
};


export const fetechAllUsersQuery = async () => {
  const userRecord = cacheService.get('all_users');

  if(userRecord){
    return userRecord;
  }
  const result = await pool.query(
    'SELECT id, name, email FROM users',
  );

  await cacheService.set('all_users', user, 300);
  return result.rows;
};

export const fetchCurrentUserById = async (id) =>{
    const result = await pool.query(
    'SELECT id, name, email FROM users WHERE id = $1',
    [id],
  );

  return result.rows[0];
}