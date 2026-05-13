import db from "../config/db.js"

export const getDashboardData = async ()=>{
    const [students] = await db.query(
        "SELECT COUNT(*) AS total FROM students"
    );

    const [pendingPayments] = await db.query(`SELECT COUNT(*) AS total
         FROM accounts_receivable
          WHERE status = 'pending' `
        );

    const [absencesToday] = await db.query(
        `SELECT COUNT(*) AS total
        FROM attendance
        WHERE attendance_date = DATE(CONVERT_TZ(NOW(), '+00:00', '-05:00')) 
        AND status = 'absent'`
    );

    return {
        totalStudents:students[0].total,
        pendingPayments: pendingPayments[0].total,
        absencesToday: absencesToday[0].total
    }
}
