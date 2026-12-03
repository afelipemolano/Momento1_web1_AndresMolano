const USUARIO_PARQUEADERO = "Neil_Armstrong";
const CLAVE_PARQUEADERO = "Apollo11";
const MAX_INTENTOS = 3;
const calcularPuestosLibres = (totalPuestos, ocupados) => {
    return totalPuestos - ocupados;
};
const calcularCobroTurno = (horas, valorHora) => {
    return horas * valorHora;
};

if (autenticarUsuarioParqueadero()) {
    alert("Acceso verificado correctamente.");
    ejecutarTurnosParqueadero();
}

function autenticarUsuarioParqueadero() {
    let intentos = 0;
    let accesoConcedido = false;

    alert("Iniciando sistema de parqueadero...");
    alert(" BIENVENIDO AL SISTEMA DE CONTROL DE PARQUEADERO ");

    while (intentos < MAX_INTENTOS && !accesoConcedido) {
        const usuarioIngresado = prompt("Ingrese su usuario de parqueadero:");
        const claveIngresada = prompt("Ingrese su contraseña:");

        if (usuarioIngresado === USUARIO_PARQUEADERO && claveIngresada === CLAVE_PARQUEADERO) {
            alert(`Acceso concedido. Bienvenido, ${USUARIO_PARQUEADERO}.`);
            accesoConcedido = true;
            return true;
        } else {
            intentos++;
            const intentosRestantes = MAX_INTENTOS - intentos;

            if (intentosRestantes > 0) {
                alert(`Datos incorrectos. Le quedan ${intentosRestantes} intento(s).`);
            } else {
                alert("Acceso bloqueado. Ha superado el límite de 3 intentos permitidos.");
            }
        }
    }

    return false;
}

function ejecutarTurnosParqueadero() {
    const TOTAL_PUESTOS = 12;
    const TARIFA_HORA = 3500;
    let puestosOcupados = 0;
    let totalRecaudado = 0;
    let opcion = "";

    do {
        opcion = prompt(
            "PARQUEADERO MOLANO - CONTROL DE TURNO\n" +
            "1. Ingresar vehículo\n" +
            "2. Cobrar salida de vehículo\n" +
            "3. Consultar puestos libres\n" +
            "4. Cerrar turno"
        );

        switch (opcion) {
            case "1":
                if (puestosOcupados < TOTAL_PUESTOS) {
                    const placa = prompt("Digite la placa del vehículo:");
                    puestosOcupados++;
                    alert(`Ingreso registrado (${placa}). Puestos en uso: ${puestosOcupados}.`);
                } else {
                    alert("No hay puestos disponibles en este momento.");
                }
                break;

            case "2":
                if (puestosOcupados > 0) {
                    const horas = Number(prompt("Digite las horas de permanencia:"));
                    if (horas > 0) {
                        const pago = calcularCobroTurno(horas, TARIFA_HORA);
                        puestosOcupados--;
                        totalRecaudado += pago;
                        alert(`Salida cobrada. Total a pagar: $${pago}.`);
                    } else {
                        alert("Las horas deben ser mayores a cero.");
                    }
                } else {
                    alert("No hay vehículos dentro del parqueadero.");
                }
                break;

            case "3":
                const libres = calcularPuestosLibres(TOTAL_PUESTOS, puestosOcupados);
                alert(`Puestos disponibles: ${libres} de ${TOTAL_PUESTOS}.`);
                break;

            case "4":
                alert(`Turno finalizado por ${USUARIO_PARQUEADERO}. Recaudo total: $${totalRecaudado}.`);
                break;

            default:
                alert("Opción incorrecta. Elija entre 1 y 4.");
                break;
        }
    } while (opcion !== "4");
}