        const canvas = document.getElementById('matrixCanvas');
        const ctx = canvas.getContext('2d');

        let width, height;
        let columns, drops;
        const fontSize = 16;
        let matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*()_+-=[]{}|;:<>?/\\あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";

        function initMatrix() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            columns = Math.floor(width / fontSize);
            drops = [];
            for (let i = 0; i < columns; i++) {
                drops[i] = Math.floor(Math.random() * -height / fontSize);
            }
        }

        function drawMatrix() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, width, height);
            ctx.fillStyle = '#0f0';
            ctx.font = fontSize + 'px "Courier New", Courier, monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;
                
                // Efecto de brillo en el primer carácter
                if (drops[i] * fontSize < height && Math.random() > 0.95) {
                    ctx.fillStyle = '#bfffbf';
                    ctx.shadowColor = '#0f0';
                    ctx.shadowBlur = 10;
                } else {
                    ctx.fillStyle = '#0f0';
                    ctx.shadowBlur = 5;
                }
                
                ctx.fillText(char, x, y);
                ctx.shadowBlur = 0;
                
                if (y > height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        // Redimensionar correctamente
        window.addEventListener('resize', () => {
            initMatrix();
        });

        initMatrix();
        setInterval(drawMatrix, 45);

        // ======================= LÓGICA DE LOGIN =======================
        import { guardarUsuario, obtenerUsuario } from './js/lib/storage.js';
        import { validarCorreo, mostrarError, limpiarError, validarPassword } from './js/lib/utils.js';

        const API_BASE_URL = 'http://localhost:3000/api';
        
        // Redirigir si ya hay sesión activa
        if (obtenerUsuario()) {
            // Si ya está logueado, podría ir a dashboard, por ahora solo un alert informativo
            console.log('Usuario ya autenticado, redirigiendo...');
            // window.location.href = '/dashboard.html'; // Descomentar cuando exista
        }

        const form = document.getElementById('loginForm');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const errorDiv = document.getElementById('errorContainer');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            
            // Validaciones frontend
            if (!validarCorreo(email)) {
                mostrarError(errorDiv, '>> ERROR: Formato de correo inválido');
                emailInput.focus();
                return;
            }
            
            if (!validarPassword(password)) {
                mostrarError(errorDiv, '>> ERROR: La contraseña debe tener al menos 6 caracteres');
                passwordInput.focus();
                return;
            }
            
            limpiarError(errorDiv);
            
            // Mostrar estado de carga
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'ACCEDIENDO...';
            submitBtn.disabled = true;
            
            try {
                console.log("Intentando login con:", email, password);
                console.log("Enviando petición a /login");
                const response = await fetch(`${API_BASE_URL}/login`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });
                
                const data = await response.json();
                
                if (data.ok) {
                    // Login exitoso
                    guardarUsuario({
                        id: data.user.id,
                        name: data.user.name || data.user.nombre,
                        email: data.user.email,
                        timestamp: new Date().toISOString()
                    });
                    
                    // Efecto visual de éxito
                    errorDiv.style.color = '#0f0';
                    errorDiv.style.textShadow = '0 0 10px #0f0';
                    mostrarError(errorDiv, '>> ACCESO CONCEDIDO. CARGANDO MATRIX...');
                    
                    // Redirigir después de un breve delay (dashboard o página principal)
                    setTimeout(() => {
                        // Aquí puedes redirigir a donde necesites
                        // window.location.href = '/dashboard.html';
                        alert('¡Bienvenido a la Matrix! Redirigiendo al panel...');
                        // Por ahora recargamos como demostración
                        // window.location.reload();
                    }, 1500);
                } else {
                    // Error de autenticación
                    errorDiv.style.color = '#ff3333';
                    errorDiv.style.textShadow = '0 0 10px #f00';
                    mostrarError(errorDiv, `>> ACCESO DENEGADO: ${data.message || 'Credenciales incorrectas'}`);
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            } catch (error) {
                console.error('Error de conexión:', error);
                errorDiv.style.color = '#ff3333';
                errorDiv.style.textShadow = '0 0 10px #f00';
                mostrarError(errorDiv, '>> ERROR DE CONEXIÓN: No se pudo contactar al sistema');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });

        // Pequeño efecto de glitch aleatorio en el título (opcional)
        setInterval(() => {
            const title = document.querySelector('.matrix-title');
            if (Math.random() > 0.7) {
                title.style.textShadow = '3px 0 #0f0, -3px 0 #0f0';
                setTimeout(() => title.style.textShadow = '0 0 10px #0f0, 0 0 20px #0f0, 0 0 40px #0f0', 100);
            }
        }, 3000);