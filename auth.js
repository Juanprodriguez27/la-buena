alert("JS conectado");
//  REGISTRO
document.addEventListener('DOMContentLoaded', () => {

    // ===== REGISTRO =====
    const formRegistro = document.querySelector('#form-registro-saana');

    if (formRegistro) {
        formRegistro.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nombre = document.querySelector('#reg-nombre').value;
            const apellido = document.querySelector('#reg-apellido').value;
            const correo = document.querySelector('#reg-email').value;
            const password = document.querySelector('#reg-password').value;
            const confirmPassword = document.querySelector('#reg-confirm-password').value;

            if (password !== confirmPassword) {
                alert('Las contraseñas no coinciden');
                return;
            }

            const res = await fetch('http://localhost:3000/register', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    nombre: nombre + ' ' + apellido,
                    correo,
                    password
                })
            });

            const data = await res.text();
            alert(data);
        });
    }

    // ===== LOGIN =====
    const formLogin = document.querySelector('#form-login-saana');

    if (formLogin) {
        formLogin.addEventListener('submit', async (e) => {
            e.preventDefault();

            alert("CLICK detectado"); // 👈 prueba clave

            const correo = document.querySelector('#login-email').value;
            const password = document.querySelector('#login-password').value;

            const res = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ correo, password })
            });

            const data = await res.text();
            alert(data);
        });
    }

});