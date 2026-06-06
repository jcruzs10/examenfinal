document.getElementById('loginForm').addEventListener('submit', async function(event) {
    // Evita que la página se recargue al enviar el formulario
    event.preventDefault();

    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    const mensajeDiv = document.getElementById('mensaje');

    // Preparar el cuerpo de la petición (JSON)
    const payload = {
        "Username": usernameInput,
        "Password": passwordInput
    };

    // URL de la API
    const apiUrl = 'https://backcvbgtmdesa.azurewebsites.net/api/login/authenticate';

    try {
        // Realizar la petición POST
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            // Si la autenticación es exitosa, procesamos el response
            const data = await response.json();
            
            // Extraer el token. Se ajusta por si viene como propiedad 'token', 'Token' o directo.
            const token = data.token || data.Token || data; 

            // Guardar el Token de forma segura en localStorage
            localStorage.setItem('bearerToken', token);

            // Mostrar mensaje de éxito en consola
            console.log('Token Bearer guardado en localStorage:', token);
            
            // 🚀 INTERCONEXIÓN CRÍTICA: Redirección automática a la pantalla de mensajes
            mensajeDiv.style.color = 'green';
            mensajeDiv.textContent = '¡Autenticación exitosa! Redirigiendo...';
            
            setTimeout(() => {
                window.location.href = 'mensajes.html'; // Te manda a la otra página automáticamente
            }, 1000); // Espera 1 segundo para que el usuario logre ver el mensaje de éxito
            
        } else {
            // Manejar errores de credenciales
            mensajeDiv.style.color = 'red';
            mensajeDiv.textContent = 'Error de autenticación. Verifica tus datos.';
        }
    } catch (error) {
        // Manejar errores de red o servidor
        mensajeDiv.style.color = 'red';
        mensajeDiv.textContent = 'Error de conexión con el servidor.';
        console.error('Detalles del error:', error);
    }
});