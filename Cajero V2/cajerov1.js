// Simulador CAJERO AUTOMÁTICO 

let db_user = {
    username: "carlos25",
    password: "1dos3",
    saldo: 10000
}

const textoMenu = `
Seleccione una opción para operar:

1- Consulta de saldo
2- Deposito
3- Extracción
4- Salir
`

function login() {
    let username = prompt("Ingrese su usuario:")
    let password = prompt("Ingrese su contraseña:")

    if (username === db_user.username && password === db_user.password) {
        alert("Login exitoso")
        return db_user
    } else {
        alert("Usuario o contraseña incorrectos")
        return undefined
    }
}

function consultarSaldo() {
    alert(`Su saldo disponible es: $${db_user.saldo}`)
}

function deposito(monto) {
    monto = Number(monto)
    if (isNaN(monto) || monto <= 0) {
        alert("Monto inválido para depósito")
        return
    }
    db_user.saldo += monto
    alert(`Depósito exitoso. Nuevo saldo: $${db_user.saldo}`)
}

function extraccion(monto) {
    monto = Number(monto)
    if (isNaN(monto) || monto <= 0) {
        alert("Monto inválido para extracción")
        return
    }
    if (monto > db_user.saldo) {
        alert("Saldo insuficiente para la extracción")
        return
    }
    db_user.saldo -= monto
    alert(`Extracción de $${monto} realizada. Saldo restante: $${db_user.saldo}`)
}

// Ejecución
let usuarioLogueado = login()

if (usuarioLogueado) {
    
    let continuarOperando = true
    while (continuarOperando) {

        let opcionSeleccionada = parseInt(prompt(textoMenu))
        switch (opcionSeleccionada) {
            case 1:
                consultarSaldo()
                break;
            case 2:
                let montoDeposito = prompt("Ingrese el monto a depositar:")
                deposito(montoDeposito)
                break;
            case 3:
                let montoExtraccion = prompt("Ingrese el monto a extraer:")
                extraccion(montoExtraccion)
                break;
            case 4:
                continuarOperando = false
                alert("Gracias por usar el cajero automático. ¡Hasta luego!")
                break;
            default:
                alert("Opción inválida, intente nuevamente")
        }
    }
}
