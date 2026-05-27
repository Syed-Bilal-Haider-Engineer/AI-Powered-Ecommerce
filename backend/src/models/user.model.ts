import { pool } from "../db/database";

export const createUserQuery = async (
  name: string,
  email: string,
  password: string
) => {

  const query = `
    INSERT INTO users(name, email, password)
    VALUES($1, $2, $3)
    RETURNING id, name, email
  `;

  const result = await pool.query(query, [
    name,
    email,
    password,
  ]);

  return result.rows[0];
};

export const findUserByEmailQuery = async (
  email: string
) => {

  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0];
};