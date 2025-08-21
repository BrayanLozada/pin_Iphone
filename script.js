
// Referencias a elementos HTML
const puntos = document.querySelectorAll('.pin-dot');
const teclas = document.querySelectorAll('.key[data-numero]');
const teclaBorrar = document.getElementById('teclaBorrar');
const mensaje = document.getElementById('mensaje');
const pantallaBloqueo = document.getElementById('pantallaBloqueo');
const pantallaDesbloqueada = document.getElementById('pantallaDesbloqueada');

/**
 * Actualiza la hora en pantalla cada segundo
 */
function actualizarHora() {
    const ahora = new Date();
    const hora = ahora.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
    document.getElementById('horaActual').textContent = hora;
    document.getElementById('horaActual2').textContent = hora;
}

actualizarHora();
setInterval(actualizarHora, 500);

/**
 * Agrega un número al PIN ingresado
 */

//Si se requiere se cambia el numero de digitos acá
let numeroDeDigitos = 4
function agregarNumero(numero) {
    if (pinIngresado.length < numeroDeDigitos) {
        pinIngresado += numero;
        actualizarVisualizacionPIN();
        
        if (pinIngresado.length === numeroDeDigitos) {
            setTimeout(verificarPIN, 200);
        }
    }
}

/**
 * Elimina el último número del PIN
 */
function borrarNumero() {
    if (pinIngresado.length > 0) {
        pinIngresado = pinIngresado.slice(0, -1);
        actualizarVisualizacionPIN();
    }
}

/**
 * Actualiza los puntos de la pantalla según el PIN ingresado
 */
function actualizarVisualizacionPIN() {
    puntos.forEach((punto, indice) => {
        if (indice < pinIngresado.length) {
            punto.classList.add('filled');
        } else {
            punto.classList.remove('filled');
        }
    });
}

/**
 * Función principal, nos evalua si el pin ingresado es correcto o incorrecto
 */

// PIN correcto
const pinCorrecto = '1102';
// PIN actual ingresado
let pinIngresado = '';
function verificarPIN() {
    if (pinIngresado === pinCorrecto) {
        mostrarMensaje('¡Desbloqueado!', 'success');
        setTimeout(() => {
            pantallaBloqueo.style.display = 'none';
            pantallaDesbloqueada.classList.add('show');
        }, 500);
    } else {
        mostrarMensaje('PIN incorrecto, intenta nuevamente', 'error');
        vibrarPIN();
        setTimeout(() => {
            pinIngresado = '';
            actualizarVisualizacionPIN();
        }, 1500);
    }
}

/**
 * Muestra mensajes de éxito o error en pantalla
 */
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `message ${tipo} show`;
    
    setTimeout(() => {
        mensaje.classList.remove('show');
    }, 2000);
}

/**
 * Aplica animación de vibración cuando el PIN es incorrecto
 */
function vibrarPIN() {
    const displayPIN = document.querySelector('.pin-display');
    displayPIN.classList.add('shake');
    setTimeout(() => {
        displayPIN.classList.remove('shake');
    }, 500);
}

// --- Eventos ---

// Clic en teclas numéricas
teclas.forEach(tecla => {
    tecla.addEventListener('click', () => {
        const numero = tecla.dataset.numero;
        agregarNumero(numero);
    });
});

// Clic en tecla borrar
teclaBorrar.addEventListener('click', borrarNumero);

// Botón de bloquear (volver a pantalla de bloqueo)
document.getElementById('botonBloquear').addEventListener('click', () => {
    pinIngresado = '';
    actualizarVisualizacionPIN();
    
    pantallaDesbloqueada.classList.remove('show');
    pantallaBloqueo.style.display = 'flex';
    
    pantallaBloqueo.style.opacity = '0';
    setTimeout(() => {
        pantallaBloqueo.style.opacity = '1';
    }, 100);
});

// Soporte para teclado físico
document.addEventListener('keydown', (e) => {
    if (pantallaBloqueo.style.display !== 'none') {
        if (e.key >= '0' && e.key <= '9') {
            agregarNumero(e.key);
        } else if (e.key === 'Backspace') {
            borrarNumero();
        }
    }
});
