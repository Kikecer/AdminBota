import { obtenerToken, cerrarSesion } from "./storage.js";

const API_URL = "http://localhost:3000/api";

export async function request(endpoint, options = {}) {
    const token = obtenerToken();
    const headers = {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` })
    };

    const response = await fetch(API_URL + endpoint, {
        ...options,
        headers
    });

    const data = await response.json();

    if (!response.ok) {
        // Si el token expiró o es inválido, redirigir al login
        if (response.status === 401) {
            cerrarSesion();
            window.location.href = "/src/pages/auth/index.html";
        }
        throw new Error(data.message || "Error del servidor");
    }

    return data;
}