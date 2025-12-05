import { pool } from "../../config/db";

const createTodo = async (id: string, title: string, description: string) => {
  const result = await pool.query(
    `
           INSERT INTO todos(user_id, title, description) VALUES($1, $2, $3) RETURNING * 
            `,
    [id, title, description]
  );
  return result
};

export const todoServices = {
  createTodo,
};
