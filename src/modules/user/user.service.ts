import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

const createUser = async (
  name: string,
  email: string,
  password: string,
  age: number,
  phone: string
) => {
  const hashedPass = await bcrypt.hash(password as string, 10);
  const result = await pool.query(
    `
        INSERT INTO  users(name, email, password, age, phone) VALUES ($1, $2, $3, $4, $5)RETURNING *`,
    [name, email, hashedPass, age, phone]
  );
  return result;
};

const getUsers = async () => {
  const result = await pool.query(`
       SELECT * FROM users 
        `);
  return result;
};

const getAUser = async (id: string) => {
  const result = await pool.query(
    `
       SELECT * FROM users WHERE id = $1
        `,
    [id]
  );
  return result;
};

const updateAUser = async (
  name: string,
  email: string,
  phone: string,
  id: string
) => {
  const result = await pool.query(
    `
      UPDATE users SET name = $1, email = $2 , phone = $3 WHERE id = $4 RETURNING *
        `,
    [name, email, phone, id]
  );
  return result;
};

const deleteAUser = async (id: string) => {
  const result = await pool.query(
    `
           DELETE FROM users WHERE id = $1 
            `,
    [id]
  );
  return result;
};

export const userServices = {
  createUser,
  getUsers,
  getAUser,
  updateAUser,
  deleteAUser,
};
