import db from '../config/db.js';

export const getAll = async () => {
  const [rows] = await db.query('SELECT * FROM students');
  return rows;
};

export const create = async (data) => {
  // Extraemos los campos esperados
  const {
    id,
    student_code,
    first_name,
    last_name,
    document_type,
    document_number,
    birth_date,
    grade,
    school_year,
    status,
    created_at,
    updated_at
  } = data;

  // Verificación rápida de campos obligatorios (opcional, pero ayuda a debuggear)
  if (!id || !first_name || !grade) {
    throw new Error('Faltan campos obligatorios: id, first_name, grade');
  }

  // Asignación de valores por defecto para campos que podrían venir undefined
  const finalStudentCode = student_code || `STU-${Date.now()}`;
  const finalLastName = last_name || '';
  const finalDocumentType = document_type || null;
  const finalDocumentNumber = document_number || null;
  const finalBirthDate = birth_date || null;
  const finalSchoolYear = school_year || new Date().getFullYear();
  const finalStatus = status || 'active';
  const finalCreatedAt = created_at || new Date();
  const finalUpdatedAt = updated_at || new Date();

  try {
    const [result] = await db.query(
      `INSERT INTO students (id, student_code, first_name, last_name, document_type, document_number, birth_date, grade, school_year, status, created_at, updated_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        id,
        finalStudentCode,
        first_name,
        finalLastName,
        finalDocumentType,
        finalDocumentNumber,
        finalBirthDate,
        grade,
        finalSchoolYear,
        finalStatus,
        finalCreatedAt,
        finalUpdatedAt
      ]
    );
    // Solo log en desarrollo, eliminar en producción o usar logger
    if (process.env.NODE_ENV !== 'production') {
      console.log('Estudiante creado:', id);
    }
    return result;
  } catch (error) {
    // Registrar el error internamente (con un logger real sería mejor)
    console.error('Error en create student:', error.message);
    throw error; // Para que el controlador lo maneje
  }
};