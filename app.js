const USUARIO_PARQUEADERO = "Neil_Armstrong";
const CLAVE_PARQUEADERO = "Apollo11";
const MAX_INTENTOS = 3;

function autenticarUsuarioParqueadero() {
    let intentos = 0;
    let accesoConcedido = false;

    console.log("Iniciando sistema de parqueadero...");
    console.log(" BIENVENIDO AL SISTEMA DE CONTROL DE PARQUEADERO ");

    while (intentos < MAX_INTENTOS && !accesoConcedido) {
        const usuarioIngresado = prompt("Ingrese su usuario de operario del parqueadero:");
        const claveIngresada = prompt("Ingrese su contraseña de acceso:");

        if (usuarioIngresado === USUARIO_PARQUEADERO && claveIngresada === CLAVE_PARQUEADERO) {
            console.log(`Acceso concedido. Bienvenido, ${USUARIO_PARQUEADERO}.`);
            accesoConcedido = true;
            return true;
        } else {
            intentos++;
            const intentosRestantes = MAX_INTENTOS - intentos;

            if (intentosRestantes > 0) {
                console.warn(`Datos incorrectos. Le quedan ${intentosRestantes} intento(s).`);
            } else {
                console.error("Acceso bloqueado. Ha superado el límite de 3 intentos permitidos.");
            }
        }
    }

    return false;
}

if (autenticarUsuarioParqueadero()) {
    console.log("Acceso verificado correctamente.");
}