import { request } from "../../shared/js/api.js";
import { guardarUsuario } from "../../shared/js/storage.js";
import {
  validarCorreo,
  mostrarError,
  limpiarError
} from "../../shared/js/utils.js";

import Toastify from "toastify-js";

const form = document.querySelector(".login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  limpiarError(errorMessage);

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  // Validaciones
  if (!email || !password) {
    return mostrarError(errorMessage, "Datos incompletos");
  }

  if (!validarCorreo(email)) {
    return mostrarError(errorMessage, "Correo inválido");
  }

  try {
    const data = await request("/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        password
      })
    });

    if (data.ok) {
      //  Guardar usuario y token
      guardarUsuario(data.user, data.token);

      //  Toast de éxito
      Toastify({
        text: "¡Login exitoso!",
        duration: 4000,
        close: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        style: {
          background: "linear-gradient(to right, #00b09b, #96c93d)"
        },
        onClick: function () {}
      }).showToast();

      //  Redirección
      setTimeout(() => {
        window.location.href = "../dashboard/index.html";
      }, 2000);
    }

  } catch (error) {
    mostrarError(errorMessage, error.message);
  }
});