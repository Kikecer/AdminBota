import { request } from "../../shared/js/api.js";
import { obtenerUsuario, obtenerToken } from "../../shared/js/storage.js";
import Toastify from 'toastify-js';

document.addEventListener("DOMContentLoaded", async () => {
    const usuario = obtenerUsuario();
    const token = obtenerToken();
    if (!usuario || !token) {
        window.location.href = "../auth/index.html";
        return;
    }

    const dateInput = document.getElementById("attendanceDate");
    if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }

    await loadStudents();
    document.getElementById("saveAttendance")?.addEventListener("click", saveAttendance);
});

let studentsList = [];

async function loadStudents() {
    try {
        const response = await request("/student");
        studentsList = Array.isArray(response) ? response : response.data || [];
        renderStudents(studentsList);
    } catch (error) {
        showToast("Error al cargar estudiantes", "error");
    }
}

function renderStudents(students) {
    const container = document.getElementById("attendanceGrid");
    if (!container) return;
    if (!students.length) {
        container.innerHTML = '<div class="card">No hay estudiantes</div>';
        return;
    }
    container.innerHTML = students.map(s => `
        <div class="card student-check" data-student-id="${s.id}">
            <span>${escapeHtml(s.first_name)} ${escapeHtml(s.last_name)} (${s.grade || '-'})</span>
            <div class="toggle-status" data-status="absent"></div>
        </div>
    `).join('');
    document.querySelectorAll('.toggle-status').forEach(t => {
        t.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            this.dataset.status = this.classList.contains('active') ? 'present' : 'absent';
        });
    });
}

async function saveAttendance() {
    const date = document.getElementById("attendanceDate").value;
    if (!date) return showToast("Seleccione fecha", "warning");
    const records = [];
    document.querySelectorAll('.student-check').forEach(div => {
        const status = div.querySelector('.toggle-status').dataset.status;
        records.push({
            student_id: div.dataset.studentId,
            attendance_date: date,
            status: status,
            check_in_time: status === 'present' ? new Date().toTimeString().slice(0,8) : null,
            check_out_time: null,
            observation: null
        });
    });
    if (!records.length) return;
    const btn = document.getElementById("saveAttendance");
    btn.disabled = true; btn.textContent = "Guardando...";
    try {
        for (const rec of records) {
            await request("/asistencia", { method: "POST", body: JSON.stringify(rec) });
        }
        showToast("Asistencia guardada", "success");
        await loadStudents();
    } catch (err) {
        showToast("Error: " + err.message, "error");
    } finally {
        btn.disabled = false; btn.textContent = "Guardar Registro";
    }
}

// ... funciones auxiliares escapeHtml y showToast igual que antes