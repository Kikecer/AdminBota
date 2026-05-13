import db from '../config/db.js';

export const getAll = async () => {
  const [rows] = await db.query('SELECT * FROM guardians');
  return rows;
};

export const create = async (data) => {
  const {
    id,
    first_name,
    last_name,
    phone,
    email,
    address,
    whatsapp_active,
    created_at,
    updated_at,
    recorded_by_user_id
  } = data;

  const [result] = await db.query(
    `INSERT INTO guardians (id, first_name, last_name, phone, email, address, whatsapp_active, created_at, updated_at, recorded_by_user_id)
     VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [id, first_name, last_name, phone, email, address, whatsapp_active, created_at, updated_at, recorded_by_user_id]
  );
};