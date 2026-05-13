export function guardarUsuario(usuario, token) {
    localStorage.setItem("usuario", JSON.stringify(usuario));
    localStorage.setItem("token", token);
    localStorage.setItem("auth", "true");
}

export function obtenerUsuario() {
    return JSON.parse(localStorage.getItem("usuario"));
}

export function obtenerToken() {
    return localStorage.getItem("token");
}

export function cerrarSesion() {
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
    localStorage.removeItem("auth");
}