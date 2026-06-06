document.getElementById('messageForm').addEventListener('submit', async function(event) {
    // Evita la recarga de la página
    event.preventDefault();

    const emisorInput = document.getElementById('emisor').value;
    const contenidoInput = document.getElementById('contenido').value;
    const statusDiv = document.getElementById('statusMensaje');

    // 1. Recuperar el Token guardado en la Serie I (CRÍTICO)
    const token = localStorage.getItem('bearerToken');

    // Validación de seguridad profesional:
    if (!token) {
        statusDiv.style.backgroundColor = '#f8d7da';
        statusDiv.style.color = '#721c24';
        statusDiv.textContent = 'Error: No estás autenticado. Debes iniciar sesión primero (Serie I).';
        return; // Detenemos la ejecución si no hay token
    }

    // 2. Construir el cuerpo de la petición en formato JSON (Punto 3)
    const payload = {
        "Cod_Sala": 0,
        "Login_Emisor": emisorInput,
        "Contenido": contenidoInput
    };

    // 3. URL de la API de Mensajes (Punto 2)
    const apiUrl = 'https://backcvbgtmdesa.azurewebsites.net/api/Mensajes';

    try {
        // 4. Realizar la petición POST con Token en Cabecera (Punto 4 - OBLIGATORIO)
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // Aquí es donde se envía el Token Bearer para autorizar la petición
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            // Manejo de éxito
            statusDiv.style.backgroundColor = '#d4edda';
            statusDiv.style.color = '#155724';
            statusDiv.textContent = '¡Mensaje enviado exitosamente!';
            
            // Opcional: Limpiar la caja de texto después de enviar
            document.getElementById('contenido').value = '';
            
            console.log('Mensaje enviado. Status:', response.status);
        } else {
            // Si la respuesta no es OK (ej. 401 Unauthorized, 403 Forbidden)
            statusDiv.style.backgroundColor = '#f8d7da';
            statusDiv.style.color = '#721c24';
            statusDiv.textContent = `Error al enviar: Status ${response.status}. Verifica que el token siga siendo válido.`;
        }
    } catch (error) {
        // Manejo de errores de red
        statusDiv.style.backgroundColor = '#f8d7da';
        statusDiv.style.color = '#721c24';
        statusDiv.textContent = 'Error crítico: No se pudo conectar con el servidor.';
        console.error('Detalles del error:', error);
    }
});